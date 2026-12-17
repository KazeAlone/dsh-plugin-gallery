import React from "react";
import { useGalleryText } from "./i18n.jsx";

export function WorkflowMetricSettings({ loop, body, tasks, onChange }) {
  const l = useGalleryText();
  const rule = loop.metric;
  const candidates = tasks.filter(
    (task) =>
      body.includes(task.id) &&
      !loop.rejectTaskIds?.includes(task.id) &&
      !task.checkpoint &&
      task.kind !== "archive",
  );
  const source = candidates.find((task) => task.id === rule?.sourceId);
  const fields = source?.handoff?.outputFields;
  const field = rule?.field.trim();
  const type = source?.handoff?.outputSchema?.properties?.[field]?.type;
  const incompatible =
    (fields?.length && !fields.includes(field)) ||
    (type && !["number", "integer"].includes(type));
  const patch = (changes) => onChange({ ...rule, ...changes });
  return (
    <>
      <label className="gal-flow-check">
        <input
          type="checkbox"
          checked={!!rule}
          disabled={!rule && !candidates.length}
          onChange={(event) =>
            onChange(
              event.target.checked
                ? {
                    sourceId: candidates[0].id,
                    field: "",
                    op: "gte",
                    target: undefined,
                  }
                : undefined,
            )
          }
        />
        {l("按指标自动判断（TeamFlow dev）")}
      </label>
      {rule && (
        <>
          <p>
            {l(
              "达标自动通过，未达标自动返工。数据缺失、检查失败或连续未改善达到上限时，转为所选审核方式。",
            )}
          </p>
          <label>
            {l("指标来源")}
            <select
              value={source?.id || ""}
              onChange={(event) => patch({ sourceId: event.target.value })}
            >
              {!source && <option value="">{l("请选择首轮执行节点")}</option>}
              {candidates.map((task) => (
                <option key={task.id} value={task.id}>
                  {task.subject} ({task.id})
                </option>
              ))}
            </select>
          </label>
          <label>
            {l("顶层 JSON 数值字段")}
            <input
              maxLength={128}
              value={rule.field}
              onChange={(event) => patch({ field: event.target.value })}
            />
          </label>
          {!!field && !!incompatible && (
            <p className="gal-flow-input-warning" role="status">
              {l("该字段与来源节点的 JSON 输出声明不符，TeamFlow 将转入审核。")}
            </p>
          )}
          <label>
            {l("比较条件")}
            <select
              value={rule.op}
              onChange={(event) => patch({ op: event.target.value })}
            >
              <option value="lt">&lt;</option>
              <option value="lte">≤</option>
              <option value="gt">&gt;</option>
              <option value="gte">≥</option>
            </select>
          </label>
          <label>
            {l("目标值")}
            <input
              type="number"
              step="any"
              value={rule.target ?? ""}
              onChange={(event) =>
                patch({
                  target:
                    event.target.value === ""
                      ? undefined
                      : event.target.valueAsNumber,
                })
              }
            />
          </label>
          <label>
            {l("连续未改善轮数（可选，1–19）")}
            <input
              type="number"
              min={1}
              max={19}
              value={rule.patience ?? ""}
              onChange={(event) =>
                patch({
                  patience:
                    event.target.value === ""
                      ? undefined
                      : event.target.valueAsNumber,
                })
              }
            />
          </label>
        </>
      )}
    </>
  );
}
