import React, { useState } from "react";
import { useGalleryText } from "./i18n.jsx";
const lines = (value) => value.split("\n");
export function WorkflowHandoffSettings({ task, tasks, onChange }) {
  const l = useGalleryText(),
    handoff = task.handoff || {};
  const output = handoff.outputFields !== undefined;
  const ordinary = !task.checkpoint && task.kind !== "archive";
  const [schemaText, setSchemaText] = useState(() =>
    handoff.outputSchema ? JSON.stringify(handoff.outputSchema, null, 2) : "",
  );
  const [schemaError, setSchemaError] = useState("");
  const patch = (value) => onChange({ handoff: { ...handoff, ...value } });
  const sources = tasks.filter(
    (row) =>
      task.dependencies.includes(row.id) &&
      row.handoff?.outputFields !== undefined,
  );
  const setInput = (source, fields) =>
    patch({
      inputs: [
        ...(handoff.inputs || []).filter((input) => input.source !== source),
        { source, fields },
      ],
    });
  return (
    <section
      className="gal-flow-loop-settings"
      aria-label={l("资料与 JSON 交接")}
    >
      <h4>{l("资料与 JSON 交接")}</h4>
      <label>
        {l("节点参考资料（每行一条）")}
        <textarea
          aria-label={l("节点参考资料（每行一条）")}
          rows={3}
          value={(handoff.references || []).join("\n")}
          onBlur={() =>
            patch({
              references: (handoff.references || [])
                .map((value) => value.trim())
                .filter(Boolean),
            })
          }
          onChange={(event) => patch({ references: lines(event.target.value) })}
        />
      </label>
      {ordinary && (
        <>
          <label className="gal-flow-check">
            <input
              type="checkbox"
              checked={handoff.directOnly === true}
              onChange={(event) => patch({ directOnly: event.target.checked || undefined })}
            />
            {l("派工时仅传直接上游结果（TeamFlow dev）")}
          </label>
          <label className="gal-flow-check">
            <input
              type="checkbox"
              aria-label={l("要求 JSON 输出")}
              checked={output}
              onChange={(event) => {
                patch({
                  outputFields: event.target.checked ? [] : undefined,
                  outputSchema: undefined,
                });
                setSchemaText("");
                setSchemaError("");
              }}
            />
            {l("要求 JSON 输出")}
          </label>
          {output && (
            <>
              <label>
                {l("输出字段（每行一个）")}
                <textarea
                  aria-label={l("输出字段（每行一个）")}
                  rows={3}
                  value={handoff.outputFields.join("\n")}
                  onBlur={() => {
                    const fields = handoff.outputFields
                      .map((value) => value.trim())
                      .filter(Boolean);
                    const schema = handoff.outputSchema;
                    const next =
                      schema && typeof schema === "object"
                        ? {
                            ...schema,
                            properties: Object.fromEntries(
                              Object.entries(schema.properties || {}).filter(
                                ([name]) => fields.includes(name),
                              ),
                            ),
                            required: fields,
                          }
                        : schema;
                    patch({ outputFields: fields, outputSchema: next });
                    if (next && typeof next === "object")
                      setSchemaText(JSON.stringify(next, null, 2));
                  }}
                  onChange={(event) => {
                    const fields = lines(event.target.value);
                    const schema = handoff.outputSchema;
                    patch({
                      outputFields: fields,
                      ...(schema && typeof schema === "object"
                        ? {
                            outputSchema: {
                              ...schema,
                              properties: Object.fromEntries(
                                Object.entries(schema.properties || {}).filter(
                                  ([name]) => fields.includes(name),
                                ),
                              ),
                              required: fields,
                            },
                          }
                        : {}),
                    });
                    if (schema && typeof schema === "object")
                      setSchemaText(
                        JSON.stringify(
                          {
                            ...schema,
                            properties: Object.fromEntries(
                              Object.entries(schema.properties || {}).filter(
                                ([name]) => fields.includes(name),
                              ),
                            ),
                            required: fields,
                          },
                          null,
                          2,
                        ),
                      );
                  }}
                />
              </label>
              <p>
                {l(
                  "留空表示提交 JSON 对象，不限定字段；字段名可用于下游交接。",
                )}
              </p>
              <label>
                {l("输出类型配置（JSON Schema，可选）")}
                <textarea
                  aria-label={l("输出类型配置（JSON Schema，可选）")}
                  rows={5}
                  value={schemaText}
                  onChange={(event) => {
                    const text = event.target.value;
                    setSchemaText(text);
                    try {
                      const schema = text.trim() ? JSON.parse(text) : undefined;
                      patch({ outputSchema: schema });
                      setSchemaError("");
                    } catch {
                      patch({ outputSchema: text });
                      setSchemaError(l("请输入有效的 JSON 类型配置"));
                    }
                  }}
                  placeholder={
                    '{"type":"object","properties":{"summary":{"type":"string"}}}'
                  }
                />
              </label>
              <p>
                {l(
                  "支持字符串、数字、整数、布尔、null、对象和数组，可嵌套配置 properties、required 和 items。",
                )}
              </p>
              {schemaError && (
                <p role="status" className="gal-error">
                  {schemaError}
                </p>
              )}
            </>
          )}
        </>
      )}
      {sources.length > 0 && <h4>{l("接收上游 JSON 字段")}</h4>}
      {sources.map((source) => {
        const selected = handoff.inputs?.find(
          (input) => input.source === source.id,
        );
        return (
          <fieldset key={source.id} className="gal-flow-route-outcome">
            <legend>{source.subject}</legend>
            <label className="gal-flow-check">
              <input
                type="checkbox"
                aria-label={l("接收 · {0}", source.subject)}
                checked={Boolean(selected)}
                onChange={(event) =>
                  event.target.checked
                    ? setInput(source.id, [])
                    : patch({
                        inputs: (handoff.inputs || []).filter(
                          (input) => input.source !== source.id,
                        ),
                      })
                }
              />
              {l("接收此来源")}
            </label>
            {selected && (
              <>
                <p>{l("不勾选具体字段表示接收完整 JSON 对象。")}</p>
                {source.handoff.outputFields.map((field) => (
                  <label className="gal-flow-check" key={field}>
                    <input
                      type="checkbox"
                      aria-label={l(
                        "接收字段 · {0} · {1}",
                        source.subject,
                        field,
                      )}
                      checked={selected.fields.includes(field)}
                      onChange={(event) =>
                        setInput(
                          source.id,
                          event.target.checked
                            ? [...selected.fields, field]
                            : selected.fields.filter((name) => name !== field),
                        )
                      }
                    />
                    {field}
                  </label>
                ))}
              </>
            )}
          </fieldset>
        );
      })}
      {!!handoff.inputs?.length && (
        <button type="button" onClick={() => patch({ inputs: [] })}>
          {l("清除输入映射")}
        </button>
      )}
    </section>
  );
}
