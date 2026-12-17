// Portable TeamFlow 0.2.16 handoff configuration; no runtime outputs or revisions.
const check = (ok, message) => {
  if (!ok)
    throw Object.assign(new Error(message), {
      status: 400,
      code: "INVALID_WORKFLOW",
    });
};
const object = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);
export const MAX_WORKFLOW_AGENTS_MD = 32768;
export function workflowReferences(value) {
  check(
    Array.isArray(value) &&
      value.length <= 100 &&
      value.every(
        (item) =>
          typeof item === "string" && item.trim() && item.length <= 2048,
      ),
    "参考资料或字段列表格式无效",
  );
  return [...new Set(value.map((item) => item.trim()))];
}
const fieldPath = (path, name) =>
  /^[A-Za-z_$][\w$]*$/.test(name)
    ? path + "." + name
    : path + "[" + JSON.stringify(name) + "]";
export function parseWorkflowFieldSchema(raw, path = "$") {
  check(object(raw), path + " 需要 JSON Schema 对象");
  const type = raw.type;
  check(
    type === undefined ||
      [
        "string",
        "number",
        "integer",
        "boolean",
        "null",
        "object",
        "array",
      ].includes(type),
    path + " 字段类型无效",
  );
  const keys = [
    "type",
    ...(type === "object" ? ["properties", "required"] : []),
    ...(type === "array" ? ["items"] : []),
  ];
  for (const key of Object.keys(raw))
    check(keys.includes(key), fieldPath(path, key) + " 不是支持的类型配置");
  const result = type === undefined ? {} : { type };
  if (raw.properties !== undefined) {
    check(object(raw.properties), path + ".properties 需要对象");
    result.properties = Object.fromEntries(
      Object.entries(raw.properties).map(([name, child]) => [
        name,
        parseWorkflowFieldSchema(child, fieldPath(path, name)),
      ]),
    );
  }
  if (raw.required !== undefined) {
    check(
      Array.isArray(raw.required) &&
        raw.required.every((name) => typeof name === "string") &&
        new Set(raw.required).size === raw.required.length,
      path + ".required 需要互不重复的字段名",
    );
    result.required = [...raw.required];
  }
  if (raw.items !== undefined)
    result.items = parseWorkflowFieldSchema(raw.items, path + "[]");
  return result;
}
export function parseWorkflowHandoff(raw) {
  check(object(raw), "交接配置必须是对象");
  const config = {};
  if (raw.directOnly === true) config.directOnly = true;
  if (raw.outputFields !== undefined)
    config.outputFields = workflowReferences(raw.outputFields);
  if (raw.outputSchema !== undefined) {
    const schema = parseWorkflowFieldSchema(raw.outputSchema);
    check(schema.type === "object", "JSON 输出的顶层类型必须是 object");
    const fields =
      config.outputFields ??
      workflowReferences(
        schema.required ?? Object.keys(schema.properties ?? {}),
      );
    check(
      !Object.keys(schema.properties ?? {}).some(
        (name) => !fields.includes(name),
      ) && !schema.required?.some((name) => !fields.includes(name)),
      "顶层类型配置中包含未声明的输出字段",
    );
    config.outputFields = fields;
    const typed = fields.filter(
      (name) =>
        Object.hasOwn(schema.properties ?? {}, name) &&
        schema.properties[name].type !== undefined,
    );
    if (typed.length)
      config.outputSchema = {
        type: "object",
        properties: Object.fromEntries(
          typed.map((name) => [name, schema.properties[name]]),
        ),
        required: [...fields],
      };
  }
  if (raw.references !== undefined)
    config.references = workflowReferences(raw.references);
  if (raw.inputs !== undefined) {
    check(
      Array.isArray(raw.inputs) && raw.inputs.length <= 1000,
      "输入配置无效",
    );
    config.inputs = raw.inputs.map((entry) => {
      check(
        object(entry) && typeof entry.source === "string" && "fields" in entry,
        "交接来源或字段无效",
      );
      return { source: entry.source, fields: workflowReferences(entry.fields) };
    });
    check(
      new Set(config.inputs.map((input) => input.source)).size ===
        config.inputs.length,
      "交接来源重复",
    );
  }
  return config;
}
export function validateWorkflowHandoffs(tasks) {
  const byId = new Map(tasks.map((task) => [task.id, task]));
  for (const task of tasks) {
    check(
      !task.handoff?.outputFields ||
        (!task.checkpoint && task.kind !== "archive"),
      "只有执行任务可以要求 JSON 输出",
    );
    for (const input of task.handoff?.inputs ?? []) {
      const fields = byId.get(input.source)?.handoff?.outputFields;
      check(
        task.dependencies.includes(input.source) &&
          fields &&
          input.fields.every((field) => fields.includes(field)),
        "请为 JSON 交接选择已连接的来源和已声明字段",
      );
    }
  }
}
