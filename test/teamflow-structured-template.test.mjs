import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";
import {
  resourceExample,
  GalleryResourceAuthoring,
} from "../src/resource-authoring.mjs";
import {
  validateWorkflowTemplate,
  workflowFromResource,
} from "../src/workflow-template.mjs";
import {
  reconcileWorkflowRouting,
  disconnectWorkflowRoute,
} from "../src/workflow-routing.mjs";
import { StorageManager } from "../src/storage-manager.mjs";
import { uploadWorkflowTemplate } from "../src/workflow-sharing.mjs";
import { publishToTeamflow } from "../src/teamflow-publish.mjs";
import { importResourceFiles } from "../src/client/resource-import.mjs";
function fresh() {
  const value = JSON.parse(resourceExample("workflow").files[0].content);
  value.agentsMd = "# Workflow rules\nUse evidence.\n";
  value.references = ["reports/spec.md", "https://example.invalid/reference"];
  const producer = value.tasks[0];
  producer.handoff = {
    outputFields: ["summary", "records", "free"],
    outputSchema: {
      type: "object",
      properties: {
        summary: { type: "string" },
        records: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "integer" },
              score: { type: "number" },
              flags: { type: "array", items: { type: "boolean" } },
              metadata: {},
              nothing: { type: "null" },
            },
            required: ["id"],
          },
        },
      },
      required: ["summary", "records", "free"],
    },
    references: ["input.json"],
  };
  producer.dynamicRoute = {
    mode: "agent",
    multiple: true,
    outcomes: [
      {
        id: "yes",
        label: "Review",
        condition: "Requires review",
        targets: ["review"],
      },
      {
        id: "save",
        label: "Save",
        condition: "Archive evidence",
        targets: ["copy"],
      },
    ],
  };
  value.tasks.push(
    {
      ...structuredClone(producer),
      id: "review",
      subject: "Review",
      dependencies: [producer.id],
      dynamicRoute: undefined,
      handoff: {
        inputs: [{ source: producer.id, fields: ["summary", "records"] }],
        references: ["criteria.md"],
      },
    },
    {
      ...structuredClone(producer),
      id: "copy",
      subject: "Copy",
      dependencies: [producer.id],
      dynamicRoute: undefined,
      handoff: { inputs: [{ source: producer.id, fields: [] }] },
    },
  );
  value.positions = Object.fromEntries(
    value.tasks.map((task, index) => [
      `task:${task.id}`,
      { x: 380 + index * 270, y: 80 },
    ]),
  );
  return value;
}
const native = async () =>
  process.env.TEAMFLOW_SOURCE
    ? import(
        pathToFileURL(join(process.env.TEAMFLOW_SOURCE, "lib/templates.js"))
      )
    : undefined;
const resource = (value) => ({
  ...resourceExample("workflow"),
  name: value.name,
  description: value.description,
  tags: value.tags,
  files: [
    { path: "workflow.json", encoding: "utf8", content: JSON.stringify(value) },
  ],
});
const temporary = (t) => {
  const root = mkdtempSync(join(tmpdir(), "gallery-structured-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return root;
};

test("TeamFlow structured templates preserve instructions, references, nested JSON handoffs and multiple outcomes", async () => {
  const parser = await native(),
    value = fresh();
  const normalized = validateWorkflowTemplate(value);
  assert.deepEqual(normalized.agentsMd, value.agentsMd);
  assert.deepEqual(normalized.references, value.references);
  assert.deepEqual(normalized.tasks[0].handoff, value.tasks[0].handoff);
  assert.equal(normalized.tasks[0].dynamicRoute.multiple, true);
  assert.deepEqual(validateWorkflowTemplate(normalized), normalized);
  if (parser)
    assert.deepEqual(
      parser.parseTemplate(normalized),
      parser.parseTemplate(value),
    );
  const inferred = fresh();
  delete inferred.tasks[0].handoff.outputFields;
  inferred.tasks[0].handoff.outputSchema.required = [
    "summary",
    "records",
    "free",
  ];
  const optional = fresh();
  optional.tasks[0].handoff.outputSchema = {
    type: "object",
    properties: { summary: {}, records: { type: "array" }, free: {} },
    required: ["summary"],
  };
  for (const input of [inferred, optional])
    if (parser)
      assert.deepEqual(
        parser.parseTemplate(validateWorkflowTemplate(input)),
        parser.parseTemplate(input),
      );
  const legacy = fresh();
  legacy.tasks[0].dynamicRoute.multiple = false;
  assert.equal(
    validateWorkflowTemplate(legacy).tasks[0].dynamicRoute.multiple,
    undefined,
  );
  const runtime = fresh();
  Object.assign(runtime, {
    agentsMdHistory: ["old"],
    outputs: { private: true },
  });
  Object.assign(runtime.tasks[0], {
    handoffOutput: { secret: true },
    agentsMdAttempts: { attempt: 3 },
    routeDecision: { source: "captain", outcomeIds: ["yes"] },
  });
  assert.deepEqual(validateWorkflowTemplate(runtime), normalized);
});

test("structured template validation agrees with native rejections for unsafe or stale contracts", async () => {
  const parser = await native();
  for (const mutate of [
    (v) => {
      v.agentsMd = "x".repeat(32769);
    },
    (v) => {
      v.agentsMd = [];
    },
    (v) => {
      v.references = [""];
    },
    (v) => {
      v.references = Array(101).fill("ref");
    },
    (v) => {
      v.tasks[0].dynamicRoute.multiple = "yes";
    },
    (v) => {
      v.tasks[0].handoff = [];
    },
    (v) => {
      v.tasks[0].handoff.outputSchema.type = "array";
    },
    (v) => {
      v.tasks[0].handoff.outputSchema.additionalProperties = false;
    },
    (v) => {
      v.tasks[0].handoff.outputSchema.properties.summary.type = "date";
    },
    (v) => {
      v.tasks[0].handoff.outputSchema.properties.records.items.required = [
        "id",
        "id",
      ];
    },
    (v) => {
      v.tasks[0].handoff.outputSchema.properties.missing = { type: "string" };
    },
    (v) => {
      v.tasks[1].handoff.inputs[0].fields = ["missing"];
    },
    (v) => {
      v.tasks[1].handoff.inputs[0].source = "missing";
    },
    (v) => {
      v.tasks[1].handoff.inputs.push({ ...v.tasks[1].handoff.inputs[0] });
    },
    (v) => {
      v.tasks[1].handoff.inputs = [
        { source: v.tasks[0].id, fields: "summary" },
      ];
    },
    (v) => {
      v.tasks[1].checkpoint = true;
      v.tasks[1].assignee = "";
      v.tasks[1].handoff.outputFields = [];
    },
  ]) {
    const value = fresh();
    mutate(value);
    assert.throws(
      () => validateWorkflowTemplate(value),
      (error) => error.code === "INVALID_WORKFLOW",
    );
    if (parser) assert.throws(() => parser.parseTemplate(value));
  }
  const boundary = fresh();
  boundary.agentsMd = "x".repeat(32768);
  assert.equal(validateWorkflowTemplate(boundary).agentsMd.length, 32768);
});

test("removed wires and nodes discard only their JSON input mappings", () => {
  const value = fresh(),
    producer = value.tasks[0].id;
  const tasks = disconnectWorkflowRoute(value.tasks, producer, "review", "yes");
  assert.deepEqual(tasks[1].handoff.inputs, []);
  assert.equal(tasks[1].handoff.references[0], "criteria.md");
  assert.equal(tasks[0].handoff.outputFields[0], "summary");
  assert.deepEqual(tasks[2].handoff.inputs, value.tasks[2].handoff.inputs);
  const deleted = reconcileWorkflowRouting(
    value.tasks
      .filter((task) => task.id !== producer)
      .map((task) => ({
        ...task,
        dependencies: task.dependencies.filter((id) => id !== producer),
      })),
  );
  assert(deleted.every((task) => task.handoff.inputs.length === 0));
});

function metricTemplate() {
  const value = JSON.parse(
    readFileSync(new URL("./fixtures/workflow-gated.json", import.meta.url)),
  );
  value.tasks[1].handoff = {
    directOnly: true,
    outputFields: ["score"],
    outputSchema: { type: "object", properties: { score: { type: "number" } } },
  };
  value.loops[0].metric = {
    sourceId: "verify",
    field: "score",
    op: "gte",
    target: 85,
    patience: 2,
  };
  return value;
}

for (const makeTemplate of [fresh, metricTemplate]) {
  test(`${makeTemplate.name} upload, import, model create/update and registration have no portable field loss`, async (t) => {
    const root = temporary(t),
      store = new StorageManager(join(root, "gallery"));
    store.configure();
    const value = makeTemplate(),
      parser = await native();
    const uploaded = await uploadWorkflowTemplate(store, value, {
      id: "structured",
      version: 1,
    });
    const row = store.getResource(uploaded.id);
    const expected = validateWorkflowTemplate(value);
    assert.deepEqual(expected.loops?.[0].metric, value.loops?.[0].metric);
    assert.equal(
      expected.tasks[1].handoff.directOnly,
      value.tasks[1].handoff.directOnly,
    );
    assert.deepEqual(workflowFromResource(row), expected);
    const imported = importResourceFiles("workflow", [
      {
        path: "structured.gallery.json",
        encoding: "utf8",
        content: JSON.stringify({
          format: "dsh-gallery-resource",
          schemaVersion: 2,
          resource: row,
        }),
      },
    ]).resource;
    const author = new GalleryResourceAuthoring({ store }),
      exec = { agent: { id: "owner" } };
    const created = await author.create(
      { resource: imported, libraryId: "local" },
      exec,
    );
    await author.update(
      {
        id: created.id,
        resource: imported,
        libraryId: "local",
        expectedRevision: created.revision,
      },
      exec,
    );
    const saved = store.getResource(created.id);
    assert.deepEqual(workflowFromResource(saved), expected);
    const library = join(root, "templates"),
      registration = await publishToTeamflow(saved, library);
    await publishToTeamflow(saved, library);
    const versions = JSON.parse(
      readFileSync(join(library, `${registration.id}.json`)),
    ).versions;
    for (const version of versions) {
      assert.deepEqual(validateWorkflowTemplate(version), expected);
      if (parser)
        assert.deepEqual(
          parser.parseTemplate(version),
          parser.parseTemplate(value),
        );
    }
    if (process.env.TEAMFLOW_DEV_SOURCE) {
      const dev = await import(
        pathToFileURL(join(process.env.TEAMFLOW_DEV_SOURCE, "lib/templates.js"))
      );
      for (const version of versions)
        assert.deepEqual(dev.parseTemplate(version), expected);
    }
    if (process.env.TEAMFLOW_SOURCE) {
      const { listTemplates } = await import(
        pathToFileURL(
          join(process.env.TEAMFLOW_SOURCE, "lib/template-store.js"),
        )
      );
      assert.deepEqual((await listTemplates(library)).warnings, []);
    }
  });
}

test(
  "PostgreSQL preserves structured shared templates with no schema migration",
  { skip: !process.env.GALLERY_TEST_DATABASE_URL },
  async (t) => {
    const { default: pg } = await import("pg"),
      { randomBytes } = await import("node:crypto"),
      { PostgresGalleryStore } = await import("../src/postgres-store.mjs");
    const database = process.env.GALLERY_TEST_DATABASE_URL,
      schema = "gallery_handoff_" + randomBytes(8).toString("hex"),
      admin = new pg.Pool({ connectionString: database });
    await admin.query(`CREATE SCHEMA ${schema}`);
    const pool = new pg.Pool({
      connectionString: database,
      options: `-c search_path=${schema}`,
    });
    t.after(async () => {
      await pool.end();
      await admin.query(`DROP SCHEMA ${schema} CASCADE`);
      await admin.end();
    });
    const store = new PostgresGalleryStore(pool, "a".repeat(64));
    await store.initialize();
    const { user } = await store.enroll("Structured author");
    const metric = await store.createResource(resource(metricTemplate()), user);
    assert.deepEqual(
      workflowFromResource(await store.getResource(metric.id, user)),
      validateWorkflowTemplate(metricTemplate()),
    );
    const input = resource(fresh()),
      saved = await store.createResource(input, user);
    assert.deepEqual(
      workflowFromResource(await store.getResource(saved.id, user)),
      validateWorkflowTemplate(fresh()),
    );
    const invalid = fresh();
    invalid.tasks[1].handoff.inputs[0].fields = ["unknown"];
    await assert.rejects(
      async () =>
        store.updateResource(saved.id, resource(invalid), saved.revision, user),
      /JSON 交接/,
    );
  },
);
