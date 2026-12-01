import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";
import {
  validateWorkflowTemplate,
  workflowFromResource,
} from "../src/workflow-template.mjs";
import { uploadWorkflowTemplate } from "../src/workflow-sharing.mjs";
import { publishToTeamflow } from "../src/teamflow-publish.mjs";
import { StorageManager } from "../src/storage-manager.mjs";
import { GalleryResourceAuthoring } from "../src/resource-authoring.mjs";
import { importResourceFiles } from "../src/client/resource-import.mjs";
const plain = (id, dependencies = []) => ({
  id,
  subject: id,
  assignee: "writer",
  checkpoint: false,
  dependencies,
  general: {
    requirements: "Execute and record evidence",
    deliverables: "",
    acceptance: "",
  },
});
function definition(target = "write") {
  const value = JSON.parse(
    readFileSync(new URL("./fixtures/workflow-gated.json", import.meta.url)),
  );
  value.tasks.find((task) => task.id === target).dependencies.push("choose");
  value.tasks.unshift({
    ...plain("choose"),
    dynamicRoute: {
      mode: "agent",
      outcomes: [
        {
          id: "run",
          label: "Run",
          condition: "Review is needed",
          targets: [target],
        },
        {
          id: "skip",
          label: "Skip",
          condition: "No review is needed",
          targets: ["bypass"],
        },
      ],
    },
  });
  value.tasks.push(plain("bypass", ["choose"]));
  value.positions["task:choose"] = { x: -250, y: 300 };
  value.positions["task:bypass"] = { x: 40, y: 600 };
  return value;
}
const native = async () =>
  process.env.TEAMFLOW_SOURCE
    ? import(
        pathToFileURL(join(process.env.TEAMFLOW_SOURCE, "lib/templates.js"))
      )
    : undefined;

test("external routes enter either the REJECT return target or another first-round task, directly or through ordinary tasks", async () => {
  const parser = await native();
  const cases = [definition("write"), definition("verify")];
  const indirect = definition("verify");
  indirect.tasks[0].dynamicRoute.outcomes[0].targets = ["relay"];
  indirect.tasks.find((task) => task.id === "verify").dependencies = [
    "write",
    "relay",
  ];
  indirect.tasks.push(plain("relay", ["choose"]));
  cases.push(indirect);
  const merged = definition("verify");
  merged.tasks[0].dynamicRoute.outcomes[0].targets = ["left"];
  merged.tasks[0].dynamicRoute.outcomes[1].targets = ["right"];
  merged.tasks.push(plain("left", ["choose"]), plain("right", ["choose"]));
  merged.tasks.find((task) => task.id === "bypass").dependencies = [];
  const verify = merged.tasks.find((task) => task.id === "verify");
  verify.dependencies = ["write", "left", "right"];
  verify.routeJoin = ["left", "right"];
  cases.push(merged);
  for (const value of cases) {
    assert.deepEqual(validateWorkflowTemplate(value), value);
    assert.deepEqual(validateWorkflowTemplate(value, { draft: true }), value);
    if (parser)
      assert.deepEqual(
        parser.parseTemplate(validateWorkflowTemplate(value)),
        parser.parseTemplate(value),
      );
  }
});

test("routing decisions remain outside loops and external routed input cannot enter REJECT-only tasks", async () => {
  const parser = await native();
  const inside = definition();
  inside.tasks.find((task) => task.id === "write").dynamicRoute = {
    mode: "agent",
    outcomes: [
      { id: "yes", label: "Continue", condition: "Ready", targets: ["verify"] },
      { id: "no", label: "End", condition: "Not needed", targets: [] },
    ],
  };
  const direct = definition();
  direct.tasks[0].dynamicRoute.outcomes[0].targets.push("rework");
  direct.tasks.push(plain("rework", ["choose"]));
  direct.loops[0].rejectTaskIds = ["rework"];
  direct.loops[0].rejectDag = true;
  const indirect = definition();
  indirect.tasks.push(plain("relay", ["choose"]), plain("rework", ["relay"]));
  indirect.tasks[0].dynamicRoute.outcomes[0].targets.push("relay");
  indirect.loops[0].rejectTaskIds = ["rework"];
  for (const [value, message] of [
    [inside, /动态路由请放在循环外/],
    [direct, /动态路由路径须接入循环的首轮执行路径/],
    [indirect, /退回任务|首轮执行路径/],
  ]) {
    assert.throws(() => validateWorkflowTemplate(value), message);
    assert.throws(
      () => validateWorkflowTemplate(value, { draft: true }),
      message,
    );
    if (parser) assert.throws(() => parser.parseTemplate(value));
  }
});

test("route-to-loop templates survive upload, model editing, bundle import and repeated native registration", async (t) => {
  const root = mkdtempSync(join(tmpdir(), "gallery-loop-routing-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const store = new StorageManager(join(root, "gallery"));
  store.configure();
  const value = definition("verify"),
    source = { id: "route-to-loop", version: 1 };
  const uploaded = await uploadWorkflowTemplate(store, value, source);
  const row = store.getResource(uploaded.id);
  assert.deepEqual(workflowFromResource(row), value);
  const imported = importResourceFiles("workflow", [
    {
      path: "loop.gallery.json",
      encoding: "utf8",
      content: JSON.stringify({
        format: "dsh-gallery-resource",
        schemaVersion: 2,
        resource: row,
      }),
    },
  ]).resource;
  assert.deepEqual(workflowFromResource(imported), value);
  const author = new GalleryResourceAuthoring({ store }),
    exec = { agent: { id: "owner" } };
  const created = await author.create(
    { libraryId: "local", resource: imported },
    exec,
  );
  await author.update(
    {
      libraryId: "local",
      id: created.id,
      expectedRevision: created.revision,
      resource: imported,
    },
    exec,
  );
  const saved = store.getResource(created.id),
    library = join(root, "templates");
  const first = await publishToTeamflow(saved, library),
    second = await publishToTeamflow(saved, library);
  assert.equal(first.id, second.id);
  assert.equal(second.version, 2);
  const record = JSON.parse(readFileSync(join(library, `${first.id}.json`)));
  const parser = await native();
  for (const version of record.versions) {
    assert.deepEqual(validateWorkflowTemplate(version), value);
    if (parser)
      assert.deepEqual(
        parser.parseTemplate(version),
        parser.parseTemplate(value),
      );
  }
  if (process.env.TEAMFLOW_SOURCE) {
    const { listTemplates } = await import(
      pathToFileURL(join(process.env.TEAMFLOW_SOURCE, "lib/template-store.js"))
    );
    assert.deepEqual((await listTemplates(library)).warnings, []);
  }
});

test(
  "center PostgreSQL accepts external routes into loop middle tasks and rejects routed REJECT-only input",
  { skip: !process.env.GALLERY_TEST_DATABASE_URL },
  async (t) => {
    const { default: pg } = await import("pg");
    const { randomBytes } = await import("node:crypto");
    const { PostgresGalleryStore } = await import("../src/postgres-store.mjs");
    const database = process.env.GALLERY_TEST_DATABASE_URL,
      schema = "gallery_loop_inputs_" + randomBytes(8).toString("hex");
    const admin = new pg.Pool({ connectionString: database });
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
    const { user } = await store.enroll("Loop author");
    const value = definition("verify");
    const input = {
      type: "workflow",
      name: value.name,
      description: value.description,
      tags: value.tags,
      files: [
        {
          path: "workflow.json",
          encoding: "utf8",
          content: JSON.stringify(value),
        },
      ],
    };
    const saved = await store.createResource(input, user);
    assert.deepEqual(
      workflowFromResource(await store.getResource(saved.id, user)),
      value,
    );
    value.tasks[0].dynamicRoute.outcomes[0].targets.push("rework");
    value.tasks.push(plain("rework", ["choose"]));
    value.loops[0].rejectTaskIds = ["rework"];
    await assert.rejects(
      store.createResource(
        {
          ...input,
          files: [
            {
              path: "workflow.json",
              encoding: "utf8",
              content: JSON.stringify(value),
            },
          ],
        },
        user,
      ),
      /首轮执行路径/,
    );
  },
);
