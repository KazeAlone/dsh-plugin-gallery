window.__ModuleLoader__.load({id:"dsh-plugin-gallery",factory:(require)=>{var module={exports:{}};var exports=module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.jsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/draft-changes.mjs
var import_react = require("react");
function draftFingerprint(value) {
  return JSON.stringify(
    value,
    (_key, item) => item && typeof item === "object" && !Array.isArray(item) ? Object.fromEntries(
      Object.keys(item).sort().map((key) => [key, item[key]])
    ) : item
  );
}
function useDraftChanges(value, pendingImport = false) {
  const current = (0, import_react.useMemo)(() => draftFingerprint(value), Object.values(value));
  const baseline = (0, import_react.useRef)(current);
  return pendingImport || current !== baseline.current;
}

// src/client/teamflow-registration.mjs
async function verifyTeamflowRegistration(result, fetcher = fetch) {
  const directory = result.directory || "~/.dsh-teamflow/templates";
  const prefix = `\u6A21\u677F\u6587\u4EF6\u5DF2\u5199\u5165 ${directory}\uFF0C`;
  let response, body;
  try {
    response = await fetcher("/plugins/dsh-agent-teams/workflow", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "template_list" }),
      signal: AbortSignal.timeout(15e3)
    });
    body = await response.json();
  } catch {
    throw new Error(
      prefix + "\u4F46\u65E0\u6CD5\u786E\u8BA4 TeamFlow \u662F\u5426\u5DF2\u8F7D\u5165\uFF0C\u8BF7\u68C0\u67E5\u63D2\u4EF6\u72B6\u6001\u540E\u91CD\u65B0\u6253\u5F00\u6A21\u677F\u5E93\uFF1B\u4E0D\u8981\u8FDE\u7EED\u91CD\u590D\u6CE8\u518C\u3002"
    );
  }
  if (!response.ok || !Array.isArray(body?.templates))
    throw new Error(
      prefix + "\u4F46 TeamFlow \u6A21\u677F\u63A5\u53E3\u4E0D\u53EF\u7528\uFF1A" + (typeof body?.error === "string" ? body.error : `HTTP ${response.status}`)
    );
  const template = body.templates.find(
    (item) => item?.id === result.id && Number.isSafeInteger(item.version) && item.version >= result.version
  );
  if (template) return { ...result, verified: true };
  const rejected = (Array.isArray(body.warnings) ? body.warnings : []).find(
    (w) => typeof w === "string" && w.includes(`${result.id}.json`)
  );
  if (rejected)
    throw new Error(prefix + "\u4F46 TeamFlow \u62D2\u7EDD\u8BFB\u53D6\u6B64\u6A21\u677F\uFF1A" + rejected);
  throw new Error(
    prefix + "\u4F46\u5F53\u524D TeamFlow \u6A21\u677F\u5E93\u4E2D\u672A\u627E\u5230\u5B83\u3002\u8BF7\u786E\u8BA4\u4E24\u4E2A\u63D2\u4EF6\u8FD0\u884C\u5728\u540C\u4E00 DSH \u5B9E\u4F8B\uFF0C\u5E76\u68C0\u67E5 TeamFlow \u6A21\u677F\u76EE\u5F55\u3002"
  );
}

// src/client/messages-en.mjs
var english = {
  "\u6D3E\u5DE5\u65F6\u4EC5\u4F20\u76F4\u63A5\u4E0A\u6E38\u7ED3\u679C\uFF08TeamFlow dev\uFF09": "Include only direct inputs in the assignment prompt (TeamFlow dev)",
  "\u6309\u6307\u6807\u81EA\u52A8\u5224\u65AD\uFF08TeamFlow dev\uFF09": "Automate decisions using a metric (TeamFlow dev)",
  "\u8FBE\u6807\u81EA\u52A8\u901A\u8FC7\uFF0C\u672A\u8FBE\u6807\u81EA\u52A8\u8FD4\u5DE5\u3002\u6570\u636E\u7F3A\u5931\u3001\u68C0\u67E5\u5931\u8D25\u6216\u8FDE\u7EED\u672A\u6539\u5584\u8FBE\u5230\u4E0A\u9650\u65F6\uFF0C\u8F6C\u4E3A\u6240\u9009\u5BA1\u6838\u65B9\u5F0F\u3002": "Meeting the target passes the gate automatically. Otherwise, the task returns for rework. Missing data, failed checks or reaching the stagnation limit trigger the selected review mode.",
  "\u6307\u6807\u6765\u6E90": "Metric source",
  "\u8BF7\u9009\u62E9\u9996\u8F6E\u6267\u884C\u8282\u70B9": "Select a first-round task",
  "\u9876\u5C42 JSON \u6570\u503C\u5B57\u6BB5": "Top-level numeric JSON field",
  "\u8BE5\u5B57\u6BB5\u4E0E\u6765\u6E90\u8282\u70B9\u7684 JSON \u8F93\u51FA\u58F0\u660E\u4E0D\u7B26\uFF0CTeamFlow \u5C06\u8F6C\u5165\u5BA1\u6838\u3002": "This field conflicts with the source output definition. TeamFlow will request a review.",
  "\u6BD4\u8F83\u6761\u4EF6": "Comparison",
  "\u76EE\u6807\u503C": "Target value",
  "\u8FDE\u7EED\u672A\u6539\u5584\u8F6E\u6570\uFF08\u53EF\u9009\uFF0C1\u201319\uFF09": "Rounds without improvement (optional, 1\u201319)",
  "\u8BF7\u6307\u5B9A\u6307\u6807\u6765\u6E90\u3001JSON \u5B57\u6BB5\u3001\u6BD4\u8F83\u6761\u4EF6\u548C\u6709\u6548\u6570\u503C\uFF0C\u8FDE\u7EED\u672A\u6539\u5584\u8F6E\u6570\u4E3A 1\u201319": "Choose a metric source, JSON field, comparison and finite target. The optional stagnation limit must be 1\u201319 rounds.",
  "\u6307\u6807\u6765\u6E90\u5FC5\u987B\u662F\u5FAA\u73AF\u9996\u8F6E\u7684\u6267\u884C\u8282\u70B9": "The metric source must be a first-round task in the loop.",
  "\u5355\u4E2A\u5FAA\u73AF\u6700\u591A 32 \u4E2A\u6267\u884C\u8282\u70B9\uFF0C\u8BF7\u62C6\u5206\u6D41\u7A0B": "Split the workflow into loops of at most 32 execution tasks each.",
  "\u6B64\u6A21\u677F\u542B\u6307\u6807\u5224\u65AD\u6216\u4EC5\u4F20\u76F4\u63A5\u4E0A\u6E38\u7ED3\u679C\u7684\u914D\u7F6E\u3002TeamFlow 0.2.16 \u7A33\u5B9A\u7248\u4F1A\u5FFD\u7565\u8FD9\u4E9B\u8BBE\u7F6E\uFF0C\u8BF7\u4F7F\u7528\u652F\u6301\u5B83\u4EEC\u7684\u5F00\u53D1\u7248\u6267\u884C\u3002": "This template uses metric decisions or direct inputs only. TeamFlow 0.2.16 stable ignores these settings. Run it with a development build that supports them.",
  "\u5DE5\u4F5C\u6D41\u6307\u5F15\uFF08AGENTS.md\uFF09": "Workflow instructions (AGENTS.md)",
  "\u4EC5\u9002\u7528\u4E8E\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF0C\u586B\u5199\u5171\u4EAB\u89C4\u5219\u548C\u5404\u89D2\u8272\u7EA6\u675F\uFF1B\u4E0D\u4FDD\u5B58\u6267\u884C\u5386\u53F2\u3002": "Rules for this workflow only, including shared instructions and role constraints. Execution history is not saved.",
  "\u5DE5\u4F5C\u6D41\u53C2\u8003\u8D44\u6599\uFF08\u6BCF\u884C\u4E00\u6761\uFF09": "Workflow references (one per line)",
  "\u8D44\u6599\u4E0E JSON \u4EA4\u63A5": "References and JSON handoffs",
  "\u8282\u70B9\u53C2\u8003\u8D44\u6599\uFF08\u6BCF\u884C\u4E00\u6761\uFF09": "Node references (one per line)",
  "\u8981\u6C42 JSON \u8F93\u51FA": "Require JSON output",
  "\u8F93\u51FA\u5B57\u6BB5\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09": "Output fields (one per line)",
  "\u7559\u7A7A\u8868\u793A\u63D0\u4EA4 JSON \u5BF9\u8C61\uFF0C\u4E0D\u9650\u5B9A\u5B57\u6BB5\uFF1B\u5B57\u6BB5\u540D\u53EF\u7528\u4E8E\u4E0B\u6E38\u4EA4\u63A5\u3002": "Leave empty to require a JSON object without specific fields. Declared fields can be passed downstream.",
  "\u8F93\u51FA\u7C7B\u578B\u914D\u7F6E\uFF08JSON Schema\uFF0C\u53EF\u9009\uFF09": "Output types (JSON Schema, optional)",
  "\u652F\u6301\u5B57\u7B26\u4E32\u3001\u6570\u5B57\u3001\u6574\u6570\u3001\u5E03\u5C14\u3001null\u3001\u5BF9\u8C61\u548C\u6570\u7EC4\uFF0C\u53EF\u5D4C\u5957\u914D\u7F6E properties\u3001required \u548C items\u3002": "Supports string, number, integer, boolean, null, object and array, with nested properties, required and items.",
  "\u8BF7\u8F93\u5165\u6709\u6548\u7684 JSON \u7C7B\u578B\u914D\u7F6E": "Enter valid JSON for the output type configuration",
  "\u63A5\u6536\u4E0A\u6E38 JSON \u5B57\u6BB5": "Receive upstream JSON fields",
  "\u63A5\u6536 \xB7 {0}": "Receive \xB7 {0}",
  "\u63A5\u6536\u6B64\u6765\u6E90": "Receive from this source",
  "\u4E0D\u52FE\u9009\u5177\u4F53\u5B57\u6BB5\u8868\u793A\u63A5\u6536\u5B8C\u6574 JSON \u5BF9\u8C61\u3002": "Select no specific fields to receive the full JSON object.",
  "\u63A5\u6536\u5B57\u6BB5 \xB7 {0} \xB7 {1}": "Receive field \xB7 {0} \xB7 {1}",
  "\u6E05\u9664\u8F93\u5165\u6620\u5C04": "Clear input mappings",
  "\u5B8C\u6210\u4EFB\u52A1\u540E\u6309\u6761\u4EF6\u9009\u62E9\u72B6\u6001\uFF1B\u9ED8\u8BA4\u5355\u9009\uFF0C\u5F00\u542F\u591A\u9009\u540E\u53EF\u540C\u65F6\u6267\u884C\u591A\u4E2A\u7B26\u5408\u6761\u4EF6\u7684\u5206\u652F\u3002": "Choose outcomes when the task completes. Single selection is the default; multiple selection runs all matching branches.",
  "\u5141\u8BB8\u9009\u62E9\u591A\u4E2A\u72B6\u6001": "Allow multiple outcomes",
  "\u6240\u6709\u6761\u4EF6\u5747\u4E0D\u5339\u914D\u65F6\uFF0C\u7531 TeamFlow \u7B49\u5F85\u4EBA\u5DE5\u6216 Captain \u8865\u5145\u9009\u62E9\u3002": "If no conditions match, TeamFlow waits for a human or Captain to select outcomes.",
  "\u53C2\u8003\u8D44\u6599\u6216\u5B57\u6BB5\u5217\u8868\u683C\u5F0F\u65E0\u6548": "Invalid references or field list",
  "\u4EA4\u63A5\u914D\u7F6E\u5FC5\u987B\u662F\u5BF9\u8C61": "Handoff configuration must be an object",
  "JSON \u8F93\u51FA\u7684\u9876\u5C42\u7C7B\u578B\u5FC5\u987B\u662F object": "The top-level JSON output type must be object",
  "\u9876\u5C42\u7C7B\u578B\u914D\u7F6E\u4E2D\u5305\u542B\u672A\u58F0\u660E\u7684\u8F93\u51FA\u5B57\u6BB5": "Top-level output types contain undeclared fields",
  "\u8F93\u5165\u914D\u7F6E\u65E0\u6548": "Invalid input configuration",
  "\u4EA4\u63A5\u6765\u6E90\u6216\u5B57\u6BB5\u65E0\u6548": "Invalid handoff source or fields",
  "\u4EA4\u63A5\u6765\u6E90\u91CD\u590D": "Duplicate handoff source",
  "\u53EA\u6709\u6267\u884C\u4EFB\u52A1\u53EF\u4EE5\u8981\u6C42 JSON \u8F93\u51FA": "Only work tasks can require JSON output",
  "\u8BF7\u4E3A JSON \u4EA4\u63A5\u9009\u62E9\u5DF2\u8FDE\u63A5\u7684\u6765\u6E90\u548C\u5DF2\u58F0\u660E\u5B57\u6BB5": "Select connected sources and declared fields for JSON handoffs",
  "AGENTS.md \u5FC5\u987B\u662F 32768 \u5B57\u7B26\u4EE5\u5185\u7684 Markdown": "AGENTS.md must be Markdown of at most 32768 characters",
  "\u52A8\u6001\u8DEF\u7531\u8BF7\u653E\u5728\u5FAA\u73AF\u5916": "Place dynamic routing decisions outside the loop",
  "\u52A8\u6001\u8DEF\u7531\u8DEF\u5F84\u987B\u63A5\u5165\u5FAA\u73AF\u7684\u9996\u8F6E\u6267\u884C\u8DEF\u5F84": "Connect dynamic routing paths to first-round loop tasks",
  "\u7A0D\u540E\u9009\u62E9\u8FD4\u56DE\u4EFB\u52A1": "Choose the return task later",
  "REJECT \u8FD4\u56DE\u5165\u53E3\u662F\u9000\u56DE\u540E\u91CD\u8DD1\u7684\u8D77\u70B9\uFF0C\u4E0D\u662F\u9996\u8F6E\u5916\u90E8\u8F93\u5165\u7684\u63A5\u5165\u70B9\u3002\u73AF\u5916\u4EFB\u52A1\u53EF\u8FDE\u63A5\u9996\u8F6E\u4EFB\u4E00\u6267\u884C\u4EFB\u52A1\uFF1B\u5206\u652F\u51B3\u7B56\u987B\u653E\u5728\u5FAA\u73AF\u5916\uFF0C\u4E0D\u80FD\u76F4\u63A5\u63A5\u5165\u4EC5\u9000\u56DE\u65F6\u6267\u884C\u7684\u4EFB\u52A1\u3002": "The REJECT return target is where rework restarts, separate from first-round external inputs. Outside tasks may connect to any first-round work task. Keep routing decisions outside the loop and do not route directly into REJECT-only tasks.",
  "\u4EC5\u5728\u9000\u56DE\u65F6\u6267\u884C\uFF0C\u5B8C\u6210\u540E\u8FD4\u56DE REJECT \u8FD4\u56DE\u5165\u53E3\u3002\u9996\u8F6E\u5916\u90E8\u8F93\u5165\u5E94\u63A5\u5230\u6B63\u5E38\u6267\u884C\u8DEF\u5F84\u3002\u53EF\u4ECE REJECT \u70B9\u62D6\u7EBF\u5230\u4EFB\u52A1\uFF0C\u518D\u8FDE\u63A5\u5206\u652F\u5185\u4EFB\u52A1\u3002": "Run only on rejection, then return to the REJECT return target. Connect first-round external inputs to the normal execution path. Drag from REJECT to a rework task, then connect tasks within that branch.",
  "\u52A8\u6001\u8DEF\u7531\u9700\u8981 2\u201312 \u4E2A\u8F93\u51FA\u72B6\u6001\uFF0C\u6BCF\u9879\u987B\u586B\u5199\u540D\u79F0\u3001\u5224\u65AD\u6761\u4EF6\u548C\u6709\u6548\u53BB\u5411\uFF1B\u540C\u540D\u72B6\u6001\u7684\u5224\u65AD\u6761\u4EF6\u987B\u4E0D\u540C": "Dynamic routing requires 2\u201312 outcomes with names, conditions and valid targets. Outcomes with the same name must have different conditions.",
  "\u52A8\u6001\u5206\u652F": "Dynamic branching",
  "\u542F\u7528\u52A8\u6001\u5206\u652F": "Enable dynamic branching",
  "\u5B8C\u6210\u4EFB\u52A1\u540E\uFF0C\u6839\u636E\u7ED3\u679C\u53EA\u9009\u62E9\u4E00\u4E2A\u72B6\u6001\uFF0C\u6267\u884C\u8BE5\u72B6\u6001\u8FDE\u63A5\u7684\u540E\u7EED\u8282\u70B9\u3002": "After the task completes, select one outcome and run its connected downstream nodes.",
  "\u72B6\u6001\u9009\u62E9\u65B9\u5F0F": "Outcome selection",
  "Agent \u5224\u65AD": "Agent decision",
  "\u4EBA\u5DE5\u9009\u62E9": "Human decision",
  "\u72B6\u6001 {0}": "Outcome {0}",
  "\u72B6\u6001\u540D\u79F0": "Outcome name",
  "\u72B6\u6001 {0} \u540D\u79F0": "Outcome {0} name",
  "\u5224\u65AD\u6761\u4EF6": "Condition",
  "\u72B6\u6001 {0} \u5224\u65AD\u6761\u4EF6": "Outcome {0} condition",
  "\u540E\u7EED\u8282\u70B9": "Downstream nodes",
  "\u72B6\u6001 {0} \u2192 {1}": "Outcome {0} \u2192 {1}",
  "\u9009\u4E2D\u6B64\u72B6\u6001\u65F6\u7ED3\u675F\u8BE5\u8DEF\u5F84": "This outcome ends this path",
  "\u5220\u9664\u72B6\u6001": "Delete outcome",
  "\u6DFB\u52A0\u72B6\u6001": "Add outcome",
  "\u4ECE\u8282\u70B9\u53F3\u4FA7\u5BF9\u5E94\u72B6\u6001\u7684\u5706\u70B9\u62D6\u7EBF\uFF0C\u4E5F\u53EF\u4E3A\u5DF2\u6709\u8FDE\u7EBF\u52FE\u9009\u72B6\u6001\u3002\u6BCF\u6761\u540E\u7EED\u8FDE\u7EBF\u81F3\u5C11\u5C5E\u4E8E\u4E00\u4E2A\u72B6\u6001\u3002": "Drag from an outcome port on the right, or assign existing connections below. Every downstream edge must belong to at least one outcome.",
  "\u5206\u652F\u6C47\u5408": "Branch join",
  "\u52FE\u9009\u53C2\u4E0E\u6C47\u5408\u7684\u4E0A\u6E38\u3002\u82E5\u540C\u4E00\u4E2A\u52A8\u6001\u8DEF\u7531\u65E2\u76F4\u8FBE\u6B64\u8282\u70B9\uFF0C\u4E5F\u7ECF\u7531\u5DF2\u52FE\u9009\u7684\u8282\u70B9\u62B5\u8FBE\uFF0C\u5219\u4E24\u6761\u8DEF\u5F84\u4E00\u8D77\u6C47\u5408\uFF0C\u53EA\u7B49\u5F85\u5B9E\u9645\u542F\u7528\u7684\u8DEF\u5F84\u3002": "Select the upstream nodes to join. If the same router reaches this node directly and through a selected node, both paths join and only active paths are awaited.",
  "\u6C47\u5408 \xB7 {0}": "Join \xB7 {0}",
  "\u8FDE\u51FA \xB7 {0}": "Output \xB7 {0}",
  "\u52A8\u6001\u8DEF\u7531\u9700\u8981 2\u201312 \u4E2A\u4E0D\u540C\u7684\u8F93\u51FA\u72B6\u6001\uFF0C\u6BCF\u9879\u987B\u586B\u5199\u540D\u79F0\u3001\u5224\u65AD\u6761\u4EF6\u548C\u6709\u6548\u53BB\u5411": "Dynamic routing requires 2\u201312 unique outcomes with names, conditions and valid targets",
  "\u5206\u652F\u6C47\u5408\u53EA\u80FD\u9009\u62E9\u5F53\u524D\u8282\u70B9\u7684\u666E\u901A\u4E0A\u6E38\u8FDE\u7EBF": "Branch joins can only use ordinary upstream connections of this node",
  "\u53EA\u6709\u666E\u901A\u6267\u884C\u4EFB\u52A1\u53EF\u4EE5\u8BBE\u7F6E\u52A8\u6001\u8DEF\u7531": "Only ordinary work tasks support dynamic routing",
  "\u8BF7\u5728\u52A8\u6001\u8DEF\u7531\u8BBE\u7F6E\u4E2D\u4E3A\u6BCF\u6761\u540E\u7EED\u8FDE\u7EBF\u6307\u5B9A\u8F93\u51FA\u72B6\u6001": "Assign every downstream connection to an outcome in the dynamic routing settings",
  "\u6B64\u7248\u672C\u7684\u52A8\u6001\u8DEF\u7531\u8DEF\u5F84\u4E0D\u80FD\u8FDB\u5165\u95E8\u63A7\u5FAA\u73AF": "Dynamic routing paths cannot enter gated loops in this version",
  "\u6700\u591A\u6DFB\u52A0 {0} \u4E2A Agent": "Up to {0} Agents",
  "\u6700\u591A\u6DFB\u52A0 {0} \u4E2A\u6D41\u7A0B\u8282\u70B9": "Up to {0} flow nodes",
  "\u6700\u591A\u914D\u7F6E 256 \u4E2A\u5FAA\u73AF": "Up to 256 loops",
  "\u9700\u8981 1\u2013512 \u4E2A\u4E0D\u540C\u7684\u8282\u70B9": "1\u2013512 distinct nodes are required",
  "\u5206\u652F\u6C47\u5408 \u683C\u5F0F\u65E0\u6548\u6216\u8FC7\u957F": "Invalid branch join list or too many entries",
  "\u6C47\u5408\u4E0A\u6E38 ID": "Join upstream ID",
  "\u8FDE\u63A5\u9009\u9879": "Connection options",
  "\u4F7F\u7528\u5BBF\u4E3B\u4EE3\u7406\u8FDE\u63A5\u4E2D\u5FC3\u670D\u52A1": "Use the host proxy to connect to the center",
  "\u9ED8\u8BA4\u76F4\u8FDE\u4E2D\u5FC3\u5730\u5740\uFF1B\u4EC5\u5728\u5FC5\u987B\u7ECF\u8FC7\u4EE3\u7406\u624D\u80FD\u8BBF\u95EE\u65F6\u5F00\u542F\u3002\u4E0E MCP \u670D\u52A1\u7684\u4EE3\u7406\u8BBE\u7F6E\u65E0\u5173\u3002": "Connect directly by default. Enable only when a proxy is required to reach the center. This does not change MCP proxy settings.",
  "\u5BBF\u4E3B\u4EE3\u7406\u9009\u9879\u5FC5\u987B\u4E3A\u5E03\u5C14\u503C": "Host proxy option must be a boolean",
  "\u5BBF\u4E3B\u4EE3\u7406\u6A21\u5F0F\u4E0D\u652F\u6301\u8FDE\u63A5\u4E13\u7528 CA\uFF0C\u8BF7\u4F7F\u7528\u7CFB\u7EDF\u4FE1\u4EFB\u7684\u8BC1\u4E66\u6216\u5173\u95ED\u5BBF\u4E3B\u4EE3\u7406": "Host proxy mode does not support a connection-specific CA. Use system-trusted certificates or disable the host proxy.",
  "\u4E2D\u5FC3\u670D\u52A1\u672A\u8FD4\u56DE JSON\uFF08HTTP {0}\uFF0C\u7C7B\u578B {1}\uFF0C\u63A5\u53E3 {2}\uFF0C\u8FDE\u63A5 {3}\uFF09\uFF0C\u8BF7\u68C0\u67E5\u4E2D\u5FC3\u5730\u5740\u53CA\u4EE3\u7406\u6216\u7F51\u5173": "Center returned non-JSON (HTTP {0}, type {1}, endpoint {2}, connection {3}). Check the center address, proxy or gateway.",
  "\u5DF2\u6CE8\u518C\u5E76\u786E\u8BA4 TeamFlow \u53EF\u8BFB\u53D6\uFF1A{0} v{1}\u3002\u8BF7\u91CD\u65B0\u6253\u5F00\u6A21\u677F\u5E93\u5237\u65B0\u3002": "Registered and verified in TeamFlow: {0} v{1}. Reopen the template library to refresh.",
  "\u6A21\u677F\u6587\u4EF6\u5DF2\u5199\u5165 {0}\uFF0C\u4F46\u65E0\u6CD5\u786E\u8BA4 TeamFlow \u662F\u5426\u5DF2\u8F7D\u5165\uFF0C\u8BF7\u68C0\u67E5\u63D2\u4EF6\u72B6\u6001\u540E\u91CD\u65B0\u6253\u5F00\u6A21\u677F\u5E93\uFF1B\u4E0D\u8981\u8FDE\u7EED\u91CD\u590D\u6CE8\u518C\u3002": "Template saved to {0}, but TeamFlow loading could not be verified. Check plugin status and reopen its library; do not repeatedly register.",
  "\u6A21\u677F\u6587\u4EF6\u5DF2\u5199\u5165 {0}\uFF0C\u4F46 TeamFlow \u6A21\u677F\u63A5\u53E3\u4E0D\u53EF\u7528\uFF1A{1}": "Template saved to {0}, but the TeamFlow template API is unavailable: {1}",
  "\u6A21\u677F\u6587\u4EF6\u5DF2\u5199\u5165 {0}\uFF0C\u4F46 TeamFlow \u62D2\u7EDD\u8BFB\u53D6\u6B64\u6A21\u677F\uFF1A{1}": "Template saved to {0}, but TeamFlow rejected this record: {1}",
  "\u6A21\u677F\u6587\u4EF6\u5DF2\u5199\u5165 {0}\uFF0C\u4F46\u5F53\u524D TeamFlow \u6A21\u677F\u5E93\u4E2D\u672A\u627E\u5230\u5B83\u3002\u8BF7\u786E\u8BA4\u4E24\u4E2A\u63D2\u4EF6\u8FD0\u884C\u5728\u540C\u4E00 DSH \u5B9E\u4F8B\uFF0C\u5E76\u68C0\u67E5 TeamFlow \u6A21\u677F\u76EE\u5F55\u3002": "Template saved to {0}, but it was not found in the current TeamFlow library. Check that both plugins run in the same DSH instance and check its template directory.",
  "TeamFlow \u5C1A\u672A\u542F\u52A8\u6210\u529F\uFF0C\u8BF7\u5148\u68C0\u67E5\u8BE5\u63D2\u4EF6\u72B6\u6001": "TeamFlow is not active. Check its plugin status first.",
  "\u68C0\u6D4B\u5230\u591A\u4E2A\u4E0D\u540C\u7684 TeamFlow \u6A21\u677F\u76EE\u5F55\uFF0C\u65E0\u6CD5\u786E\u5B9A\u76EE\u6807\uFF0C\u8BF7\u68C0\u67E5\u5F53\u524D\u5BBF\u4E3B\u914D\u7F6E": "Multiple TeamFlow template directories were found. Check the host configuration before registering.",
  "TeamFlow \u6A21\u677F\u76EE\u5F55\u914D\u7F6E\u65E0\u6548": "Invalid TeamFlow template directory configuration",
  \u804C\u8D23\u6982\u8FF0: "Responsibility summary",
  \u89D2\u8272\u804C\u8D23: "Role responsibilities",
  "\u901A\u7528\u6267\u884C\u6307\u4EE4 / PE": "General execution instructions / PE",
  \u6A21\u677F\u540D\u79F0: "Template name",
  \u9002\u7528\u8BF4\u660E: "When to use",
  \u5E94\u7528\u524D\u9700\u8981\u63D0\u4F9B\u7684\u4FE1\u606F: "Information needed before use",
  "REJECT\uFF1A\u62D6\u5230\u5FAA\u73AF\u5165\u53E3\u6216\u9000\u56DE\u5206\u652F\u4EFB\u52A1\u7684\u8F93\u5165\u70B9": "REJECT: drag to the loop entry or a return-branch task input",
  "\u914D\u7F6E REJECT \u5206\u652F": "Configure REJECT branch",
  "REJECT \u540E\u6267\u884C\u7684\u4EFB\u52A1": "Tasks to run after REJECT",
  "\u4EC5\u5728\u9000\u56DE\u65F6\u6267\u884C\uFF0C\u5B8C\u6210\u540E\u8FD4\u56DE\u5FAA\u73AF\u5165\u53E3\u3002\u53EF\u4ECE REJECT \u70B9\u62D6\u7EBF\u5230\u4EFB\u52A1\uFF0C\u518D\u8FDE\u63A5\u5206\u652F\u5185\u4EFB\u52A1\u3002": "Run only after rejection, then return to the loop entry. Drag from REJECT to a task and connect branch tasks.",
  "\u53EF\u4FDD\u5B58\u8349\u7A3F \xB7 \u8865\u5168\u540E\u6CE8\u518C\u5230 TeamFlow": "Save drafts \xB7 Complete before registering with TeamFlow",
  \u7A0D\u540E\u8FDE\u63A5\u5FAA\u73AF\u5165\u53E3: "Connect the loop entry later",
  \u7F3A\u5C11\u73AF\u5916\u8F93\u5165: "No external input",
  "\u542F\u52A8\u5FAA\u73AF\u524D\uFF0C\u8BF7\u4ECE\u73AF\u5916\u4EFB\u52A1\u8FDE\u5230\u9996\u8F6E\u6267\u884C\u8282\u70B9\u3002": "Before starting the loop, connect a task outside the loop to a first-round task.",
  "\u4EE5\u4E0B\u95E8\u63A7\u7F3A\u5C11\u73AF\u5916\u8F93\u5165\uFF1A{0}\u3002\u542F\u52A8\u524D\u8BF7\u4ECE\u73AF\u5916\u4EFB\u52A1\u8FDE\u5230\u5BF9\u5E94\u5FAA\u73AF\u7684\u9996\u8F6E\u6267\u884C\u8282\u70B9\u3002": "These gates lack an external input: {0}. Before starting, connect an outside task to a first-round task in each loop.",
  \u4EC5\u9000\u56DE\u65F6\u6267\u884C: "REJECT only",
  "REJECT \u53EA\u80FD\u8FDE\u63A5\u666E\u901A\u4EFB\u52A1": "REJECT can only connect to regular tasks",
  \u8BF7\u9009\u62E9\u4E24\u4E2A\u4E0D\u540C\u7684\u4EFB\u52A1\u8282\u70B9: "Choose two different task nodes",
  \u9000\u56DE\u8DEF\u5F84\u4E2D\u7684\u4EFB\u52A1\u65E0\u6548\u6216\u91CD\u590D: "Return tasks are invalid or duplicated",
  \u9000\u56DE\u4EFB\u52A1\u4E0D\u80FD\u540C\u65F6\u4F4D\u4E8E\u9996\u8F6E\u8DEF\u5F84: "Return tasks cannot also be on the first-pass path",
  \u9000\u56DE\u8DEF\u5F84\u4E2D\u7684\u4EFB\u52A1\u4E0D\u5B58\u5728: "A return task does not exist",
  \u8BF7\u9009\u62E9\u6709\u6548\u7684\u5FAA\u73AF\u5165\u53E3\u4EFB\u52A1: "Choose a valid loop entry task",
  \u5FAA\u73AF\u4E0E\u9000\u56DE\u8DEF\u5F84\u5FC5\u987B\u7531\u666E\u901A\u6267\u884C\u4EFB\u52A1\u7EC4\u6210: "Loops and return paths must contain regular execution tasks",
  "\u9000\u56DE\u4EFB\u52A1\u53EA\u80FD\u4F9D\u8D56\u9996\u8F6E\u5916\u90E8\u8F93\u5165\u6216\u540C\u4E00\u8DEF\u5F84\u4E2D\u7684\u4EFB\u52A1\uFF0C\u8F93\u51FA\u4E0D\u80FD\u7ED5\u8FC7\u95E8\u63A7": "Return tasks may depend only on external first-pass inputs or tasks in the same return path; outputs must pass the gate",
  "\u5220\u9664 {0} \u4E2A\u8282\u70B9": "Delete {0} nodes",
  " \u4E2A\u8282\u70B9": " nodes",
  " \u6B21": " calls",
  "AI \u5BA1\u6838": "AI review",
  "{0} \u5FC5\u987B\u662F\u5E03\u5C14\u503C": "{0} must be a boolean",
  \u4E0D\u652F\u6301\u5D4C\u5957\u6216\u5171\u4EAB\u8282\u70B9\u7684\u5FAA\u73AF: "Loops cannot be nested or share tasks.",
  \u4EA4\u4ED8\u7269: "Deliverables",
  \u4EBA\u5DE5\u5BA1\u6838: "Human review",
  \u4ECE\u96F6\u521B\u5EFA: "Create from scratch",
  \u4EFB\u52A1: "Task",
  \u4EFB\u52A1\u8282\u70B9: "Task node",
  \u4EFB\u52A1\u8981\u6C42: "Task requirements",
  "\u4FDD\u5B58\u4E2D\u2026": "Saving\u2026",
  \u5173\u95ED: "Close",
  \u5220\u9664: "Delete",
  \u5220\u9664\u8282\u70B9: "Delete node",
  \u5220\u9664\u8FDE\u7EBF: "Delete connection",
  \u53D6\u6D88: "Cancel",
  \u540D\u79F0: "Name",
  "\u5904\u7406\u4E2D\u2026": "Working\u2026",
  \u5FAA\u73AF\u5165\u53E3\u5FC5\u987B\u4F4D\u4E8E\u95E8\u63A7\u4E0A\u6E38: "Choose a return target upstream of the gate.",
  \u5FAA\u73AF\u5185\u7684\u8F93\u51FA\u5FC5\u987B\u7ECF\u8FC7\u95E8\u63A7\u624D\u80FD\u8FDE\u63A5\u73AF\u5916: "Route all outgoing loop dependencies through the gate.",
  \u6210\u5458: "Member",
  \u6210\u5458\u540D\u79F0: "Member name",
  \u6210\u679C\u5F52\u6863: "Archive results",
  "\u6267\u884C\u8D85\u65F6\u5FC5\u987B\u4E3A 1\u20131440 \u5206\u949F": "Set a timeout from 1 to 1440 minutes.",
  \u65B0\u4EFB\u52A1: "New task",
  \u672A\u8BB0\u5F55: "Not recorded",
  "\u67E5\u770B {0}": "View {0}",
  \u67E5\u770B\u6D41\u7A0B: "View workflow",
  \u6807\u7B7E\u7B5B\u9009: "Filter by tag",
  \u6A21\u677F\u5BA1\u6838\u8282\u70B9\u7C7B\u578B\u65E0\u6548: "Invalid template review node kind.",
  \u6D41\u7A0B\u540D\u79F0: "Workflow name",
  \u6DFB\u52A0: "Add ",
  \u6E05\u9664\u7B5B\u9009: "Clear filters",
  \u7531\u7A7A\u95F2\u6210\u5458\u9886\u53D6: "Claimed by an available member",
  \u7F16\u8F91: "Edit ",
  \u89D2\u8272: "Role",
  \u8BF7\u5148\u4E3A\u5FAA\u73AF\u5185\u4EFB\u52A1\u6307\u5B9A\u6709\u6548\u8D1F\u8D23\u4EBA: "Assign an active owner to each task in the loop.",
  "\u8BF7\u9009\u62E9\u6709\u6548\u7684 AI \u5BA1\u6838\u6210\u5458": "Choose an active AI reviewer.",
  \u8D1F\u8D23\u4EBA: "Assignee",
  "\u8F6E\u6B21\u4E0A\u9650\u5FC5\u987B\u4E3A 1\u201320\uFF0C\u5305\u542B\u9996\u6B21\u6267\u884C": "Set a round limit from 1 to 20, including the first execution.",
  \u8FD4\u56DE: "Back",
  \u9000\u51FA\u5168\u5C4F: "Exit full screen",
  \u901A\u7528\u4EA4\u4ED8\u7269: "General deliverables",
  \u901A\u7528\u4EFB\u52A1\u8981\u6C42: "General task requirements",
  \u901A\u7528\u8282\u70B9\u540D\u79F0: "General node name",
  \u901A\u7528\u9A8C\u6536\u8981\u6C42: "General acceptance criteria",
  \u9A8C\u6536: "Acceptance",
  \u9A8C\u6536\u8282\u70B9: "Acceptance node",
  " / \u8D44\u6E90\u8BE6\u60C5": " / Resource details",
  " Workflow \u753B\u5E03": " Workflow canvas",
  " {0} \u4E2A": " {0} items",
  " \xB7 {0} \u4E2A\u5DE5\u5177": " \xB7 {0} tools",
  " \u4E2A\u6587\u4EF6 \xB7 \u6574\u4F53\u4FDD\u5B58": " files \xB7 Saved as a bundle",
  " \u4E2A\u8D44\u6E90": " resources",
  " \u4E2A\u8D44\u6E90 \u2192": " resources \u2192",
  " \u4E2A\u9644\u4EF6": " attachments",
  " \u4E3B\u6587\u4EF6\u4F1A\u81EA\u52A8\u8BC6\u522B\uFF1B": " The main file is detected automatically; ",
  " \u672C\u5730\u8FDB\u7A0B": " Local process",
  " \u6B21\u8C03\u7528": " calls",
  " \u7684 Markdown \u6587\u4EF6\u3001\u5B8C\u6574\u8D44\u6E90\u6587\u4EF6\u5939\uFF0C\u6216 Gallery \u5BFC\u51FA\u7684 JSON \u8D44\u6E90\u5305\u3002": " Markdown file, complete resource folder, or Gallery JSON export.",
  " \u7D2F\u8BA1\u8C03\u7528\u6B21\u6570": " Total calls",
  " \u8FDC\u7A0B HTTP": " Remote HTTP",
  "AGENT.md \u5FC5\u987B\u662F UTF-8 \u6587\u672C\u3002": "AGENT.md must be UTF-8 text.",
  "AGENT.md \u6216\u552F\u4E00\u7684 Markdown": "AGENT.md or a single Markdown file",
  "AGENT.md \u6587\u4EF6\u5934\u65E0\u6CD5\u89E3\u6790\uFF1A{0}": "Cannot parse the AGENT.md frontmatter: {0}",
  "AI \u5BA1\u6838\u6210\u5458\u4E0D\u80FD\u8D1F\u8D23\u5FAA\u73AF\u5185\u4EFB\u52A1\uFF0C\u8BF7\u9009\u62E9\u72EC\u7ACB\u5BA1\u6838\u6210\u5458": "The AI reviewer must not execute tasks inside the loop. Choose an independent reviewer.",
  "Agent \u5DF2\u4FDD\u5B58\u3002": "Agent saved.",
  "Agent \u6210\u5458": "Agent members",
  "Agent \u6210\u5458\u5217\u8868": "Agent member list",
  "Agent \u6307\u5F15\u8FC7\u957F\uFF0C\u8BF7\u7CBE\u7B80\u5230 60000 \u5B57\u7B26\u4EE5\u5185\u518D\u63D0\u53D6": "Agent instructions exceed 60,000 characters. Shorten them before extracting fields.",
  "Captain\uFF08\u4E3B\u4F1A\u8BDD\uFF09": "Captain (main conversation)",
  "DSH Skill \u670D\u52A1\u672A\u542F\u7528\uFF0C\u8BF7\u4F7F\u7528\u652F\u6301 Skill \u7684\u9884\u8BBE\u3002": "DSH Skills is unavailable. Use a preset with Skill support.",
  "DSH spawn \u5B50 Agent \u670D\u52A1\u672A\u542F\u7528": "DSH spawn subagents are unavailable",
  "DSH \u5185\u90E8\u5B58\u50A8": "DSH internal storage",
  "Gallery Agent {0} \u5DF2\u542F\u52A8\uFF0C\u5B50\u4F1A\u8BDD {1}\u3002\u7ED3\u679C\u4F1A\u8FD4\u56DE\u5F53\u524D\u4F1A\u8BDD\u3002": "Gallery Agent {0} started in child conversation {1}. Results will return here.",
  "Gallery Agent \u4E0D\u5B58\u5728\u6216\u914D\u7F6E\u65E0\u6548": "Gallery Agent is missing or invalid",
  "Gallery \u4E2D\u6CA1\u6709\u53EF\u7528 Agent\u3002": "No usable Gallery Agents.",
  "Gallery \u8BF7\u6C42\u5931\u8D25": "Gallery request failed",
  "HTTP \u8BA4\u8BC1\u65B9\u5F0F": "HTTP authentication",
  "IP \u5730\u5740\u90E8\u7F72\u65F6\uFF0C\u4E0A\u4F20\u7BA1\u7406\u5458\u63D0\u4F9B\u7684 gallery-center-ca.crt\uFF1B\u4F7F\u7528\u53D7\u4FE1\u4EFB\u7684\u516C\u53F8\u8BC1\u4E66\u65F6\u53EF\u7559\u7A7A\u3002": "For an IP address deployment, upload gallery-center-ca.crt from your administrator. Leave empty for a trusted company certificate.",
  "JSON \u683C\u5F0F\u65E0\u6548": "Invalid JSON",
  "MCP \u5730\u5740": "MCP URL",
  "MCP \u5DF2\u4FDD\u5B58\u3002": "MCP saved.",
  "MCP \u8D44\u6E90\u4E0D\u5B58\u5728": "MCP resource not found",
  "MCP \u901A\u8FC7\u5BBF\u4E3B\u6CE8\u518C\u4E3A mcp__<serverName>__<tool> \u5DE5\u5177\uFF1B\u8BA4\u8BC1\u4FE1\u606F\u5728\u7F16\u8F91\u5411\u5BFC\u4E2D\u76F4\u63A5\u586B\u5199\uFF0C\u65E0\u9700\u9884\u5148\u8BBE\u7F6E\u5BBF\u4E3B\u73AF\u5883\u53D8\u91CF\u3002": "MCP services register as mcp__<serverName>__<tool> tools. Enter credentials in the editor; no host environment variables are required.",
  "MCP \u914D\u7F6E\u65E0\u6548": "Invalid MCP configuration",
  "Markdown \u6B63\u6587\u4E0D\u80FD\u4E3A\u7A7A": "Markdown content must not be empty",
  "Markdown \u7684 YAML \u6587\u4EF6\u5934\u65E0\u6CD5\u89E3\u6790": "Cannot parse the Markdown YAML frontmatter",
  "Markdown \u7684 YAML \u6587\u4EF6\u5934\u672A\u6B63\u786E\u7ED3\u675F": "Markdown YAML frontmatter is not closed",
  "PASS \xB7 \u901A\u8FC7\u540E\u7EE7\u7EED": "PASS \xB7 Continue to",
  "PASS\uFF1A\u8FDE\u63A5\u901A\u8FC7\u540E\u6267\u884C\u7684\u8282\u70B9": "PASS: connect the next node after approval",
  "REJECT \xB7 \u8FD4\u56DE\u5165\u53E3": "REJECT \xB7 Return to",
  "REJECT \xB7 \u8FD4\u5DE5": "REJECT \xB7 Revise",
  "REJECT \u8FD4\u56DE": "REJECT return",
  "REJECT \u8FD4\u56DE\u5165\u53E3": "REJECT return entry",
  "REJECT \u9700\u8981\u8FD4\u56DE\u95E8\u63A7\u4E0A\u6E38\u7684\u6267\u884C\u4EFB\u52A1\uFF1B\u8BF7\u5148\u8FDE\u63A5\u4EFB\u52A1\u5230\u95E8\u63A7\u7684\u6B63\u5411\u8DEF\u5F84": "REJECT must return to an upstream execution task. Connect the forward path to the gate first.",
  "REJECT\uFF1A\u62D6\u5230\u4E0A\u6E38\u4EFB\u52A1\u7684\u8F93\u5165\u70B9": "REJECT: drag to an upstream task input",
  "SKILL.md \u5FC5\u987B\u662F UTF-8 \u6587\u672C\u3002": "SKILL.md must be UTF-8 text.",
  "SKILL.md \u6587\u4EF6\u5934\u65E0\u6CD5\u89E3\u6790\uFF1A{0}": "Cannot parse the SKILL.md frontmatter: {0}",
  "Skill \u548C MCP \u5F15\u7528\u4FDD\u7559\u5728 Gallery \u4E2D\uFF1BTeamFlow \u6309 Agent \u8282\u70B9\u5F00\u5173\u542F\u7528\u8D44\u6E90\u3002": "Skill and MCP references stay in Gallery. TeamFlow enables them using the Agent switches.",
  "Skill \u5DF2\u4FDD\u5B58\u3002": "Skill saved.",
  "Streamable HTTP \u5730\u5740": "Streamable HTTP URL",
  "TeamFlow \u6A21\u677F \xB7 \u4FDD\u5B58\u540E\u53EF\u6CE8\u518C\u4F7F\u7528": "TeamFlow template \xB7 Save, then register to use",
  "TeamFlow \u6A21\u677F\u5E93\u6B63\u88AB\u5176\u4ED6\u8FDB\u7A0B\u5199\u5165": "Another process is writing to the TeamFlow template library",
  "Workflow \u5DF2\u4FDD\u5B58\u3002": "Workflow saved.",
  "YAML \u6587\u4EF6\u5934\u5FC5\u987B\u662F\u5BF9\u8C61": "YAML frontmatter must be an object",
  "[\u5DF2\u9690\u85CF]": "[Hidden]",
  "config.json \u5FC5\u987B\u662F\u5B9E\u9645\u6587\u4EF6": "config.json must be a regular file",
  "config.json \u5FC5\u987B\u662F\u6709\u6548\u7684 JSON \u5BF9\u8C61": "config.json must be a valid JSON object",
  "copyFiles \u5FC5\u987B\u662F\u5E03\u5C14\u503C": "copyFiles must be a boolean",
  "metadata \u5FC5\u987B\u4E3A\u4E0D\u8D85\u8FC7 50 KB \u7684 JSON \u5BF9\u8C61": "metadata must be a JSON object of at most 50 KB",
  "references / assets \u53CA config.json": "references / assets and config.json",
  "workflow.json \u4E0D\u662F\u6709\u6548 JSON": "workflow.json is not valid JSON",
  "{0} Agent \xB7 {1} \u6D41\u7A0B\u8282\u70B9 \xB7 {2} \u5FAA\u73AF": "Agents: {0} \xB7 Nodes: {1} \xB7 Loops: {2}",
  "{0} \xB7 {1} \xB7 \u7D2F\u8BA1\u8C03\u7528 {2} \u6B21": "{0} \xB7 {1} \xB7 {2} total calls",
  "{0} \u4E0D\u80FD\u4E3A\u7A7A\u6216\u8D85\u8FC7 {1} \u5B57\u7B26": "{0} must be nonempty and at most {1} characters",
  "{0} \u5FC5\u987B\u4E3A 1\u2013{1} \u5B57\u7B26": "{0} must contain 1\u2013{1} characters",
  "{0} \u683C\u5F0F\u65E0\u6548": "Invalid {0}",
  "{0} \u683C\u5F0F\u65E0\u6548\u6216\u8FC7\u957F": "Invalid or oversized {0}",
  "{0} \u8C03\u7528\u699C": "{0} call rankings",
  "{0} \u8D44\u6E90": "{0} resources",
  "{0} \u9879": "{0} items",
  "\u2713 \u5DF2\u901A\u8FC7\u8FDE\u63A5\u6D4B\u8BD5": "\u2713 Connection test passed",
  "\u2713 \u683C\u5F0F\u68C0\u67E5\u901A\u8FC7\uFF0C\u53EF\u4EE5\u4FDD\u5B58": "\u2713 Format checks passed. Ready to save.",
  "\u2713 \u8FDE\u63A5\u6210\u529F": "\u2713 Connected",
  \u4E0A\u4E00\u6B65: "Back",
  \u4E0A\u4E00\u7EA7: "Up one level",
  \u4E0A\u4E00\u9875: "Previous page",
  "\u4E0A\u4F20{0}": "Upload {0}",
  \u4E0A\u4F20\u6216\u62D6\u5165: "Upload or drag files",
  \u4E0A\u4F20\u6587\u4EF6: "Upload files",
  \u4E0A\u4F20\u6587\u4EF6\u5939: "Upload folder",
  "\u4E0A\u4F20\u6587\u4EF6\u603B\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 5 MiB\u3002": "Uploads must not exceed 5 MiB in total.",
  \u4E0A\u4F20\u8D44\u6E90\u6587\u4EF6: "Upload resource file",
  \u4E0A\u4F20\u8D44\u6E90\u6587\u4EF6\u5939: "Upload resource folder",
  \u4E0B\u4E00\u6B65: "Next",
  "\u4E0B\u4E00\u6B65 ": "Next ",
  \u4E0B\u4E00\u9875: "Next page",
  \u4E0B\u8F7D\u8D44\u6E90: "Download resource",
  \u4E0D\u652F\u6301\u5BFC\u5165\u7279\u6B8A\u6587\u4EF6: "Special files cannot be imported",
  \u4E0D\u652F\u6301\u5BFC\u5165\u7B26\u53F7\u94FE\u63A5: "Symbolic links cannot be imported",
  \u4E2A\u6587\u4EF6: " files",
  "\u4E2A\u8282\u70B9\uFF0C\u62D6\u52A8\u4EFB\u4E00\u9009\u4E2D\u8282\u70B9\u53EF\u4E00\u8D77\u79FB\u52A8\u3002": " nodes. Drag any selected node to move them together.",
  \u4E2D\u5FC3\u670D\u52A1: "Center service",
  "\u4E2D\u5FC3\u670D\u52A1\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u670D\u52A1\u548C\u6570\u636E\u5E93\u72B6\u6001": "Center operation failed. Check the service and database status.",
  "\u4E2D\u5FC3\u670D\u52A1\u672A\u8FD4\u56DE JSON\uFF0C\u8BF7\u68C0\u67E5\u670D\u52A1\u5730\u5740\u548C HTTPS \u53CD\u5411\u4EE3\u7406\u914D\u7F6E": "The center returned a non-JSON response. Check the URL and HTTPS reverse proxy.",
  \u4E2D\u5FC3\u670D\u52A1\u672A\u8FD4\u56DE\u6709\u6548\u8EAB\u4EFD: "The center did not return a valid identity",
  \u4E2D\u5FC3\u670D\u52A1\u8BBF\u95EE\u5BC6\u94A5\u65E0\u6548: "Invalid center access key",
  "\u4E2D\u5FC3\u670D\u52A1\u8BBF\u95EE\u5BC6\u94A5\u81F3\u5C11\u9700\u8981 32 \u4F4D": "The center access key must contain at least 32 characters",
  \u4E2D\u5FC3\u670D\u52A1\u8EAB\u4EFD\u54CD\u5E94\u65E0\u6548: "Invalid center identity response",
  "\u4E2D\u5FC3\u670D\u52A1\u9700\u8981 64 \u4F4D\u5341\u516D\u8FDB\u5236\u52A0\u5BC6\u5BC6\u94A5": "The center requires a 64-digit hexadecimal encryption key",
  \u4E2D\u5FC3\u8D44\u6E90\u5E93: "Center library",
  \u4E3A\u8D44\u6E90\u8D77\u4E00\u4E2A\u4FBF\u4E8E\u8BC6\u522B\u7684\u540D\u79F0: "Give the resource a recognizable name",
  "\u4E3B Markdown \u6587\u4EF6\u5FC5\u987B\u662F UTF-8 \u6587\u672C": "The main Markdown file must be UTF-8 text",
  "\u4E3B\u6587\u4EF6\u4E3A\u4E8C\u8FDB\u5236\u5185\u5BB9\uFF0C\u8BF7\u5BFC\u51FA\u67E5\u770B\u3002": "The main file is binary. Export it to view.",
  "\u4E3B\u9898 \xB7 {0}": "Theme \xB7 {0}",
  "\u4E5F\u53EF\u4EE5\u8DF3\u8FC7\u68C0\u67E5\uFF0C\u4FDD\u5B58\u4E3A\u5F85\u9A8C\u8BC1\u914D\u7F6E\u3002": "You can skip the test and save an unverified configuration.",
  \u4E8C\u8FDB\u5236: "Binary",
  "\u4E8C\u8FDB\u5236\u6587\u4EF6\u5DF2\u4E0A\u4F20\uFF0C\u53EF\u79FB\u9664\u540E\u91CD\u65B0\u4E0A\u4F20\u66FF\u6362\u3002": "Binary file uploaded. Remove it to upload a replacement.",
  "\u4E8C\u8FDB\u5236\u9644\u4EF6\u5305\u542B\u5728\u4E0B\u8F7D\u7684\u8D44\u6E90\u5305\u4E2D\u3002": "Binary attachments are included in the downloaded bundle.",
  "\u4E8C\u8FDB\u5236\u9644\u4EF6\u5305\u542B\u5728\u5BFC\u51FA\u7684\u8D44\u6E90\u5305\u4E2D\u3002": "Binary attachments are included in the exported bundle.",
  "\u4E8C\u8FDB\u5236\u9644\u4EF6\u5C06\u539F\u6837\u4FDD\u5B58\u3002": "Binary attachments will be saved unchanged.",
  "\u4E8C\u8FDB\u5236\u9644\u4EF6\u968F\u8D44\u6E90\u4FDD\u5B58\u3002": "Binary attachments are saved with the resource.",
  "\u4EC5 Workflow \u53EF\u4EE5\u5B89\u88C5\u5230 TeamFlow": "Only Workflows can be registered with TeamFlow",
  "\u4EC5\u652F\u6301 Skill \u548C Agent": "Only Skill and Agent are supported",
  "\u4EC5\u652F\u6301\u5BFC\u5165 Skill \u548C Agent": "Only Skills and Agents can be imported",
  "\u4EC5\u652F\u6301\u5BFC\u5165 Skill\u3001Agent \u548C Workflow": "Only Skills, Agents, and Workflows can be imported",
  "\u8D44\u6E90\u6587\u4EF6\u8D85\u51FA\u5927\u5C0F\u9650\u5236": "Resource files exceed the size limit",
  "\u8BF7\u9009\u62E9\u4E00\u4E2A Workflow .gallery.json \u8D44\u6E90\u5305": "Choose one Workflow .gallery.json bundle",
  "\u5728\u7A7A\u767D\u753B\u5E03\u4E0A\u6DFB\u52A0\u5E76\u8FDE\u63A5\u8282\u70B9\u3002": "Add and connect nodes on a blank canvas.",
  "\u8BF7\u5728\u670D\u52A1\u5668\u76EE\u5F55\u4E2D\u9009\u62E9\u4E00\u4E2A Workflow .gallery.json \u8D44\u6E90\u5305": "Select one Workflow .gallery.json bundle in the server directory.",
  "\u9009\u62E9\u4E00\u4E2A\u8D44\u6E90\u5305\uFF0C\u6216\u8BFB\u53D6\u4EC5\u542B\u4E00\u4E2A .gallery.json \u7684\u76EE\u5F55": "Select a bundle or read a folder containing a single .gallery.json file.",
  "\u6253\u5F00\u753B\u5E03": "Open canvas",
  "\u5DF2\u4FDD\u7559\u6210\u5458\u5FEB\u7167\u3002\u5982\u9700\u4F7F\u7528\u539F\u8D44\u6E90\u5E93\u4E2D\u7684\u5F15\u7528\uFF0C\u8BF7\u5728\u5F53\u524D\u5E93\u91CD\u65B0\u9009\u62E9\u8D44\u6E90\u3002": "Member snapshots were kept. To restore resource links, select the resources in this library.",
  \u4ECE\u524D\u7F6E\u8282\u70B9\u7684\u8F93\u51FA\u5706\u70B9\u62D6\u52A8\u5230\u540E\u7EED\u8282\u70B9\u7684\u8F93\u5165\u5706\u70B9: "Drag an output port to the next node's input port",
  "\u4ECE\u5DE6\u4FA7\u6210\u5458\u5217\u8868\u914D\u7F6E Agent\uFF0C\u70B9\u51FB\u4EFB\u52A1\u4E0A\u7684\u8D1F\u8D23\u4EBA\u4E5F\u53EF\u7F16\u8F91\u6210\u5458\u3002\u753B\u5E03\u8FDE\u7EBF\u8868\u793A\u4F9D\u8D56\u548C REJECT \u8FD4\u5DE5\u8DEF\u5F84\u3002": "Configure Agents in the member list, or click a task owner. Canvas connections show dependencies and REJECT return paths.",
  "\u4ECE\u672C\u673A\u6587\u4EF6\u6216\u670D\u52A1\u5668\u76EE\u5F55\u8BFB\u53D6\u3002": "Read from local files or a server directory.",
  "\u4ECE\u8D44\u6599\u5230\u7ED3\u8BBA\uFF0C": "From sources to insights,",
  \u4F4D\u7F6E: "Position",
  "\u4F5C\u8005 ": "Author ",
  \u4F7F\u7528\u6B21\u6570\u5DF2\u8FBE\u4E0A\u9650: "Usage count has reached its limit",
  \u4F7F\u7528\u7EDF\u8BA1\u6570\u636E\u65E0\u6548: "Invalid usage statistics",
  "\u4F8B\u5982\uFF1A\u5F00\u53D1\uFF0C\u4EE3\u7801\u5BA1\u67E5": "For example: development, code review",
  "\u4F8B\u5982\uFF1A\u6587\u4EF6\uFF0C\u641C\u7D22": "For example: files, search",
  "\u4F8B\u5982\uFF1A\u7814\u7A76\uFF0C\u5206\u6790": "For example: research, analysis",
  \u4F9D\u8D56: "Dependencies",
  "\u4F9D\u8D56 ID": "Dependency ID",
  "\u4FDD\u5B58 Agent": "Save Agent",
  "\u4FDD\u5B58 MCP": "Save MCP",
  "\u4FDD\u5B58 Skill": "Save Skill",
  "\u4FDD\u5B58 Workflow": "Save Workflow",
  \u4FDD\u5B58\u7528\u6237\u540D: "Save username",
  \u4FDD\u5B58\u8D44\u6E90: "Save resource",
  \u503C: "Value",
  "\u5141\u8BB8\u4E2D\u5FC3 stdio MCP \u5728\u6B64 DSH \u6267\u884C\u672C\u673A\u547D\u4EE4\uFF08\u4EC5\u4FE1\u4EFB\u8D44\u6E90\u4F5C\u8005\u65F6\u5F00\u542F\uFF09": "Allow center stdio MCP commands on this DSH host (only for trusted resource authors)",
  "\u5141\u8BB8\u4F7F\u7528 Gallery MCP": "Allow Gallery MCP",
  "\u5141\u8BB8\u4F7F\u7528 Gallery Skill": "Allow Gallery Skills",
  "\u5148\u8FDE\u63A5\u4E0A\u6E38\u4EFB\u52A1\uFF0C\u518D\u4ECE\u95E8\u63A7\u5E95\u90E8 REJECT \u70B9\u62D6\u56DE\u5165\u53E3\uFF0C\u6216\u5728\u4E0A\u65B9\u9009\u62E9\u5165\u53E3\u3002": "Connect upstream tasks first, then drag REJECT back to an entry task or select an entry above.",
  \u5168\u5C4F\u753B\u5E03: "Full screen",
  \u5168\u90E8: "All",
  \u5168\u90E8\u6807\u7B7E: "All tags",
  \u5168\u90E8\u8D44\u6E90: "All resources",
  \u5171\u4EAB\u670D\u52A1\u5185\u90E8\u9519\u8BEF: "Internal shared-service error",
  \u5171\u4EAB\u670D\u52A1\u5730\u5740\u65E0\u6548: "Invalid shared-service URL",
  \u5171\u4EAB\u670D\u52A1\u8BF7\u6C42\u5931\u8D25: "Shared-service request failed",
  \u5173\u95ED\u521B\u5EFA: "Close creation",
  \u5173\u95ED\u5B58\u50A8\u8BBE\u7F6E: "Close storage settings",
  \u5173\u95ED\u63D0\u793A: "Dismiss notification",
  \u5173\u95ED\u7F16\u8F91: "Close editor",
  \u5173\u95ED\u8BE6\u60C5: "Close details",
  \u5173\u95ED\u9519\u8BEF: "Dismiss error",
  "\u5185\u5BB9\u6458\u8981\u5FC5\u987B\u4E3A SHA-256 \u5341\u516D\u8FDB\u5236\u5B57\u7B26\u4E32": "Content digest must be a hexadecimal SHA-256 string",
  \u5199\u4F5C\u4E0E\u6587\u6863: "Writing & documents",
  "\u5199\u6E05\u804C\u8D23\u3001\u5904\u7406\u8FB9\u754C\u3001\u4F55\u65F6\u56DE\u62A5\u548C\u4EA4\u4ED8\u683C\u5F0F\u3002": "Define responsibilities, boundaries, reporting points and output format.",
  "\u5199\u6E05\u9002\u7528\u573A\u666F\u3001\u6267\u884C\u6B65\u9AA4\u548C\u4EA4\u4ED8\u7ED3\u679C\uFF0C\u53EF\u4EE5\u9644\u4E0A\u8F93\u5165\u4E0E\u8F93\u51FA\u793A\u4F8B\u3002": "Describe when to use this Skill, the execution steps and expected output. Include examples if useful.",
  "\u5206\u7C7B\u8C03\u7528\u699C ": "Category rankings ",
  \u5206\u9875\u53C2\u6570\u65E0\u6548: "Invalid pagination",
  \u5207\u6362\u4E3B\u9898: "Switch theme",
  "\u5207\u6362\u540E\u663E\u793A\u5BF9\u5E94\u8D44\u6E90\u5E93\uFF1B\u5DF2\u6709\u8D44\u6E90\u4FDD\u7559\u5728\u539F\u5904\uFF0C\u4E0D\u81EA\u52A8\u8FC1\u79FB\u3002": "Switching displays the selected library. Existing resources stay in their original storage and are not migrated automatically.",
  \u5207\u6362\u6D45\u8272: "Light mode",
  \u5207\u6362\u6DF1\u8272: "Dark mode",
  "\u521B\u5EFA {0}": "Create {0}",
  "\u521B\u5EFA\u8005\uFF1A": "Creator: ",
  "\u521B\u5EFA\u8005\uFF1A{0}": "Creator: {0}",
  \u521B\u5EFA\u8FDB\u5EA6: "Creation progress",
  "\u5220\u9664 REJECT \u8FD4\u56DE\u7EBF": "Delete REJECT return",
  "\u5220\u9664 {0}": "Delete {0}",
  "\u5220\u9664\u300C{0}\u300D\uFF1F\u8D44\u6E90\u548C\u7D2F\u8BA1\u8C03\u7528\u8BB0\u5F55\u5C06\u88AB\u5220\u9664\uFF0C\u65E0\u6CD5\u6062\u590D\u3002": "Delete \u201C{0}\u201D? The resource and its usage records will be permanently removed.",
  \u5220\u9664\u6210\u5458: "Remove member",
  "\u5220\u9664\u8BA4\u8BC1\u5B57\u6BB5 {0}": "Remove authentication field {0}",
  \u5220\u9664\u8D44\u6E90: "Delete resource",
  \u5237\u65B0: "Refresh",
  \u5237\u65B0\u8D44\u6E90: "Refresh resources",
  \u529F\u80FD\u6982\u8FF0: "Summary",
  \u52A0\u8F7D\u5931\u8D25: "Failed to load",
  "\u5305\u542B SKILL.md \u5728\u5185\u6700\u591A 100 \u4E2A\u6587\u4EF6\u3002": "Up to 100 files, including SKILL.md.",
  "\u539F\u6709 Skill \u548C MCP \u5F15\u7528\u4FDD\u7559\u5728 Gallery \u4E2D\u3002TeamFlow \u6309 Agent \u8282\u70B9\u7684\u4E24\u4E2A\u5F00\u5173\u542F\u7528\u8D44\u6E90\u3002": "Existing Skill and MCP references stay in Gallery. TeamFlow enables them using the two Agent switches.",
  "\u539F\u795E \xB7 \u5192\u9669\u624B\u518C": "Genshin \xB7 Adventurer's Handbook",
  "\u539F\u8C03\u7528\u6807\u8BC6\u4E0D\u7B26\u5408\u683C\u5F0F\uFF0C\u5DF2\u751F\u6210\u65B0\u6807\u8BC6\uFF0C\u53EF\u5728\u9AD8\u7EA7\u8BBE\u7F6E\u4FEE\u6539": "The previous identifier was invalid. A new one was generated; you can change it in Advanced settings.",
  "\u53C2\u6570\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09": "Arguments (one per line)",
  \u53C2\u8003\u8D44\u6599: "References",
  "\u53CC\u51FB\u6587\u4EF6\u5939\u8FDB\u5165 \xB7 \u672A\u9009\u4E2D\u65F6\u8BFB\u53D6\u5F53\u524D\u76EE\u5F55": "Double-click folders to open \xB7 Read uses the current directory when nothing is selected",
  \u53D1\u73B0: "Discover",
  "\u53D1\u73B0\u591A\u4E2A\u8D44\u6E90\uFF0C\u8BF7\u9009\u62E9\u5176\u4E2D\u4E00\u4E2A\u8D44\u6E90\u76EE\u5F55\u6216 Markdown \u6587\u4EF6": "Multiple resources found. Select one resource directory or Markdown file.",
  \u53D1\u73B0\u8D44\u6E90: "Discover resources",
  \u53D6\u6D88\u8FDE\u7EBF: "Cancel connection",
  \u53D8\u91CF\u540D: "Variable name",
  \u53EA\u80FD\u7F16\u8F91\u6216\u5220\u9664\u81EA\u5DF1\u521B\u5EFA\u7684\u8D44\u6E90: "You can only edit or delete your own resources",
  \u53EA\u80FD\u7F16\u8F91\u81EA\u5DF1\u4E0A\u4F20\u7684\u8D44\u6E90: "You can only edit resources you uploaded",
  "\u53EF\u4E0A\u4F20\u5DF2\u6709\u6587\u4EF6\uFF0C\u4E5F\u53EF\u76F4\u63A5\u521B\u5EFA\u6587\u672C\u6587\u4EF6\u3002": "Upload files or create text files directly.",
  "\u540D\u79F0\u7528\u4E8E\u5C55\u793A\uFF0C\u63CF\u8FF0\u7528\u4E8E\u5E2E\u52A9\u7528\u6237\u548C Agent \u5224\u65AD\u4F55\u65F6\u4F7F\u7528\u3002": "The name identifies the resource; the description helps users and Agents decide when to use it.",
  "\u540D\u79F0\u987B\u4E3A 1\u201364 \u4E2A\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u8FDE\u5B57\u7B26\uFF0C\u4E0D\u80FD\u4EE5\u8FDE\u5B57\u7B26\u5F00\u5934\u6216\u7ED3\u5C3E\u3002": "The identifier must be 1\u201364 lowercase letters, digits or hyphens, without leading or trailing hyphens.",
  \u542F\u52A8\u53C2\u6570: "Startup arguments",
  \u542F\u52A8\u53C2\u6570\u65E0\u6548: "Invalid startup arguments",
  \u542F\u52A8\u547D\u4EE4: "Startup command",
  "\u56FE\u5F62\u5C01\u9762\u3001\u5206\u7C7B\u699C\u5355\u4E0E\u4FA7\u8FB9\u8BE6\u60C5": "Graphic covers, category rankings and side details",
  "\u5728 DSH \u4F1A\u8BDD\u8F93\u5165 /gallery\uFF0C\u9009\u62E9\u6B64 Skill\uFF0C\u8865\u5145\u4EFB\u52A1\u5E76\u53D1\u9001\u3002": "Enter /gallery in a DSH conversation, select this Skill, add your task and send.",
  "\u5728\u4F1A\u8BDD\u4E2D\u8BF7\u6C42\u4F7F\u7528 Gallery Agent\u300C{0}\u300D\u6267\u884C\u4EFB\u52A1\u3002\u5BBF\u4E3B\u9700\u542F\u7528 gallery_agent_list\u3001gallery_agent_run \u53CA\u5B50 Agent \u529F\u80FD\u3002": "Ask the conversation to use Gallery Agent \u201C{0}\u201D for a task. The host requires gallery_agent_list, gallery_agent_run and subagent support.",
  "\u5728\u7F16\u8F91\u5411\u5BFC\u4E2D\u67E5\u770B\u4EFB\u52A1\u3001Agent\u3001\u4EBA\u5DE5\u8282\u70B9\u53CA\u8FDE\u63A5\u5173\u7CFB\u3002\u6CE8\u518C\u5230 TeamFlow \u540E\uFF0C\u53EF\u4ECE\u6A21\u677F\u5E93\u5E94\u7528\u5230\u4F1A\u8BDD\u3002": "View tasks, Agents, review nodes and connections in the editor. Register with TeamFlow to apply it to a conversation.",
  \u57FA\u672C\u4FE1\u606F: "Basics",
  "\u586B\u5199 Gallery \u4E2D\u5FC3\u670D\u52A1\u5730\u5740\uFF0C\u4E0D\u662F\u6570\u636E\u5E93\u7AEF\u53E3\u3002\u8FDC\u7A0B\u8FDE\u63A5\u4F7F\u7528 HTTPS\u3002": "Enter the Gallery center service URL, not the database port. Remote connections require HTTPS.",
  "\u586B\u5199\u53EF\u590D\u7528\u7684\u901A\u7528\u8981\u6C42\uFF1B\u5177\u4F53\u9879\u76EE\u7684\u4EFB\u52A1\u8BF4\u660E\u5728\u5E94\u7528\u6A21\u677F\u540E\u751F\u6210\u3002": "Write reusable requirements. Project-specific instructions are generated when applying the template.",
  "\u586B\u5199\u57FA\u672C\u4FE1\u606F\uFF0C\u7F16\u5199\u6307\u5F15\u5E76\u6DFB\u52A0\u9644\u4EF6\u3002": "Enter basic information, write instructions and add attachments.",
  \u586B\u5199\u5B9E\u9645\u503C: "Enter the actual value",
  "\u586B\u5199\u670D\u52A1\u8FDB\u7A0B\u9700\u8981\u7684\u73AF\u5883\u53D8\u91CF\u53CA\u5176\u5B9E\u9645\u503C\u3002": "Enter environment variables required by the service process and their actual values.",
  "\u586B\u5199\u8BF7\u6C42\u5934\u540D\u79F0\u53CA\u5176\u5B8C\u6574\u503C\uFF0C\u4F8B\u5982 X-API-Key\u3002": "Enter header names and full values, such as X-API-Key.",
  \u58A8\u7EFF\u9EC4\u94DC: "Forest & Brass",
  \u590D\u5236\u6210\u679C\u6587\u4EF6: "Copy output files",
  \u59D3\u540D: "Name",
  \u5B58\u50A8\u8BBE\u7F6E: "Storage settings",
  "\u5B58\u50A8\u8BBE\u7F6E \xB7 ": "Storage settings \xB7 ",
  \u5B58\u50A8\u8BBE\u7F6E\u5DF2\u4FDD\u5B58: "Storage settings saved",
  "\u5B58\u50A8\u914D\u7F6E\u65E0\u6548\uFF0C\u8BF7\u5148\u5907\u4EFD\u68C0\u67E5": "Invalid storage configuration. Back up and inspect it first.",
  "\u5B58\u50A8\u914D\u7F6E\u6B63\u5728\u66F4\u65B0\uFF0C\u8BF7\u91CD\u8BD5": "Storage configuration is being updated. Try again.",
  \u5B8C\u6210: "Done",
  \u5BA1\u6838: "Review",
  \u5BA1\u6838\u5224\u65AD: "Review decision",
  \u5BA1\u6838\u65B9\u5F0F: "Review mode",
  "\u5BA1\u6838\u65F6\u7531 TeamFlow \u6307\u5B9A\u8FD4\u5DE5\u4EFB\u52A1\u53CA\u5176\u4E0B\u6E38\u3002": "TeamFlow will choose the tasks to revise and their descendants during review.",
  "\u5BBF\u4E3B\u7F3A\u5C11\u73AF\u5883\u53D8\u91CF {0}": "Missing host environment variable {0}",
  "\u5BFC\u5165\u540E\u53EF\u68C0\u67E5\u548C\u7F16\u8F91\uFF0C\u786E\u8BA4\u4FDD\u5B58\u540E\u624D\u52A0\u5165\u8D44\u6E90\u5E93\u3002": "Review and edit the import before saving it to the library.",
  \u5BFC\u5165\u5DF2\u6709: "Import existing",
  "\u5BFC\u5165\u5DF2\u6709 {0}": "Import existing {0}",
  \u5BFC\u5165\u672C\u673A\u6587\u4EF6: "Import local file",
  \u5BFC\u5165\u672C\u673A\u6587\u4EF6\u5939: "Import local folder",
  \u5BFC\u5165\u6765\u6E90: "Import source",
  \u5BFC\u5165\u9884\u89C8: "Import preview",
  \u5BFC\u51FA: "Export",
  \u5C01\u9762: "Cover",
  \u5C1A\u672A\u9A8C\u8BC1\u8FDE\u63A5: "Connection not verified",
  "\u5DE5\u4F5C\u533A ": "Workspace ",
  \u5DE5\u4F5C\u6D41: "Workflow",
  \u5DE5\u4F5C\u76EE\u5F55: "Working directory",
  \u5DE5\u4F5C\u76EE\u5F55\u65E0\u6548: "Invalid working directory",
  "\u5DE5\u4F5C\u76EE\u5F55\uFF08\u9009\u586B\uFF09": "Working directory (optional)",
  "\u5DF2\u4FDD\u5B58 Token\uFF0C\u539F\u503C\u4E0D\u56DE\u663E\u3002": "Token saved. Its original value is hidden.",
  "\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u4FDD\u7559": "Saved; leave empty to keep",
  "\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u4FDD\u7559\u539F\u5BC6\u94A5": "Saved; leave empty to keep the current key",
  "\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u7EE7\u7EED\u4F7F\u7528\uFF1B\u586B\u5199\u53EF\u66FF\u6362": "Saved; leave empty to keep, or enter a replacement",
  "\u5DF2\u6CE8\u518C\u5230 TeamFlow\uFF1A{0} v{1}": "Registered with TeamFlow: {0} v{1}",
  "\u5DF2\u8BFB\u53D6 \xB7 ": "Loaded \xB7 ",
  "\u5DF2\u9009\u4E2D\uFF1A{0}": "Selected: {0}",
  "\u5DF2\u9009\u62E9 ": "Selected ",
  \u5DF2\u901A\u8FC7\u8FDE\u63A5\u68C0\u67E5: "Connection test passed",
  "\u5DF2\u901A\u8FC7\u8FDE\u63A5\u68C0\u67E5 \xB7 {0}": "Connection test passed \xB7 {0}",
  \u5F00\u53D1\u4E0E\u5BA1\u67E5: "Development & review",
  \u5F00\u542F: "On",
  "\u5F15\u7528 ID": "Reference ID",
  \u5F15\u7528\u5FC5\u987B\u4E3A\u5BF9\u8C61: "Reference must be an object",
  \u5F15\u7528\u7684\u6587\u4EF6: "Referenced file",
  "\u5F15\u7528\u7684\u6587\u4EF6\u4E0D\u5B58\u5728\uFF1A{0}": "Referenced file not found: {0}",
  \u5F52\u6863: "Archive",
  \u5F52\u6863\u6210\u679C\u4E0E\u6587\u4EF6: "Archive outputs and files",
  \u5F52\u6863\u8282\u70B9\u4E0D\u80FD\u8BBE\u7F6E\u8D1F\u8D23\u4EBA\u6216\u95E8\u63A7: "Archive nodes cannot have an assignee or gate",
  \u5F52\u6863\u8BC1\u636E\u4E0E\u6458\u8981: "Archive evidence and digests",
  \u5F52\u6863\u8DEF\u5F84: "Archive paths",
  "\u5F52\u6863\u8DEF\u5F84\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09": "Archive paths (one per line)",
  \u5F52\u6863\u914D\u7F6E: "Archive configuration",
  "\u5F53\u524D Gallery \u5916\u89C2": "Current Gallery appearance",
  \u5F53\u524D\u8EAB\u4EFD\u670D\u52A1\u4E0D\u63D0\u4F9B\u63A5\u5165\u7801\u5151\u6362: "The current identity service does not redeem access codes",
  "\u5F53\u524D\u8EAB\u4EFD\uFF1A": "Current identity: ",
  "\u5FAA\u73AF\u5185\u4EFB\u52A1\uFF1A": "Loop tasks: ",
  \u5FAA\u73AF\u533A\u57DF\u5FC5\u987B\u7531\u6267\u884C\u4EFB\u52A1\u7EC4\u6210\u5E76\u6C47\u5408\u5230\u552F\u4E00\u95E8\u63A7: "The loop must contain execution tasks that converge at one gate",
  \u5FAA\u73AF\u533A\u57DF\u65E0\u6548: "Invalid loop region",
  "\u5FAA\u73AF\u9700\u8981\u72EC\u7ACB\u95E8\u63A7\uFF0C\u9A8C\u6536\u8282\u70B9\u4E0D\u80FD\u4F5C\u4E3A\u5FAA\u73AF\u95E8\u63A7": "A loop needs a separate gate; acceptance nodes cannot act as loop gates",
  "\u6062\u590D\u8EAB\u4EFD\u5FC5\u987B\u6307\u5B9A\u5DF2\u5B58\u5728\u7684 subject": "Identity recovery requires an existing subject",
  \u6210\u5458\u540D\u79F0\u91CD\u590D\u6216\u65E0\u6548: "Duplicate or invalid member name",
  "\u6210\u679C\u5F52\u6863\u8282\u70B9\u5E94\u653E\u5728\u95E8\u63A7\u7684 PASS \u8DEF\u5F84\u4E4B\u540E": "Archive nodes must follow the gate's PASS path",
  \u6267\u884C\u4EFB\u52A1\u9700\u8981\u8FD0\u884C\u7684\u4EE3\u7801: "Code required to execute tasks",
  \u6267\u884C\u6307\u4EE4: "Execution instructions",
  \u6267\u884C\u6307\u5F15: "Instructions",
  \u6267\u884C\u65F6\u9700\u8981\u67E5\u9605\u7684\u6587\u6863: "Documents to consult during execution",
  "\u62D6\u52A8\u8FDE\u7EBF\uFF1A\u677E\u5F00\u5230\u53E6\u4E00\u8282\u70B9\u7684\u5706\u70B9": "Connecting: release over another node's port",
  \u6309\u7528\u9014\u81EA\u52A8\u9009\u62E9: "Choose automatically by purpose",
  \u6309\u7D2F\u8BA1\u8C03\u7528\u6B21\u6570: "By total calls",
  "\u6362\u4E00\u4E2A\u5173\u952E\u8BCD\uFF0C\u6216\u6E05\u9664\u7B5B\u9009\u540E\u518D\u8BD5\u8BD5\u3002": "Try another keyword or clear the filters.",
  "\u6392\u540D / \u8D44\u6E90": "Rank / Resource",
  \u63A5\u5165\u7801\u65E0\u6548: "Invalid access code",
  "\u63A5\u5165\u7801\u65E0\u6548\u3001\u5DF2\u4F7F\u7528\u6216\u5DF2\u8FC7\u671F": "Access code is invalid, used or expired",
  "\u63A5\u5165\u7801\u6709\u6548\u671F\u5E94\u4E3A 60 \u79D2\u81F3 7 \u5929": "Access codes must expire in 60 seconds to 7 days",
  \u63A5\u53E3\u4E0D\u5B58\u5728: "Endpoint not found",
  \u63CF\u8FF0: "Description",
  "\u63CF\u8FF0\u4E0D\u80FD\u8D85\u8FC7 10000 \u5B57\u7B26": "Description must not exceed 10,000 characters",
  "\u63CF\u8FF0\u5C1A\u672A\u586B\u5199\uFF0C\u53EF\u5728\u4E0B\u4E00\u6B65\u8865\u5145\u3002": "No description found. Add it in the next step.",
  \u63D0\u53D6\u5B57\u6BB5: "Extract fields",
  "\u63D0\u53D6\u7684 {0} \u4E0D\u80FD\u4E3A\u7A7A": "Extracted {0} must not be empty",
  "\u63D0\u53D6\u7684\u540D\u79F0\u53EA\u80FD\u5305\u542B\u6587\u5B57\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u6216\u8FDE\u5B57\u7B26\uFF0C\u4E0D\u80FD\u4E3A captain": "The extracted name may only contain letters, digits, underscores or hyphens, and cannot be captain",
  \u641C\u7D22\u4E0E\u7814\u7A76: "Search & research",
  \u641C\u7D22\u8D44\u6E90: "Search resources",
  "\u641C\u7D22\u8D44\u6E90\u3001\u7528\u6237\u540D\u6216\u6807\u7B7E\u2026": "Search resources, usernames or tags\u2026",
  "\u641C\u7D22\u8D44\u6E90\u3001\u7528\u9014\u6216\u4F5C\u8005": "Search resources, purposes or authors",
  "\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684 Agent\uFF1F": "Discard unsaved Agent changes?",
  "\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684 MCP\uFF1F": "Discard unsaved MCP changes?",
  "\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684 Skill\uFF1F": "Discard unsaved Skill changes?",
  "\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684 Workflow\uFF1F": "Discard unsaved Workflow changes?",
  "\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF1F": "Discard unsaved changes?",
  \u6570\u636E\u4E0E\u5206\u6790: "Data & analysis",
  "\u6570\u636E\u5E93\u7531\u66F4\u65B0\u7248\u672C\u521B\u5EFA\uFF0C\u8BF7\u5347\u7EA7\u63D2\u4EF6": "The database was created by a newer version. Upgrade the plugin.",
  "\u6574\u7406\u5E76\u5F52\u6863\u4E0A\u6E38\u4EFB\u52A1\u7684\u6210\u679C\u548C\u8BC1\u636E\u3002": "Organize and archive upstream outputs and evidence.",
  "\u6587\u4EF6 {0}": "File {0}",
  \u6587\u4EF6\u5185\u5BB9: "File content",
  "\u6587\u4EF6\u5934\u5FC5\u987B\u662F YAML \u5BF9\u8C61": "Frontmatter must be a YAML object",
  \u6587\u4EF6\u5939: "Folder",
  \u6587\u4EF6\u5FC5\u987B\u4E3A\u5BF9\u8C61: "File must be an object",
  "\u6587\u4EF6\u603B\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 5 MiB\u3002": "Total file size must not exceed 5 MiB.",
  "\u6587\u4EF6\u603B\u91CF\u4E0D\u80FD\u8D85\u8FC7 5 MiB": "Total file size must not exceed 5 MiB",
  \u6587\u4EF6\u6570\u91CF: "File count",
  "\u6587\u4EF6\u6765\u81EA\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u7535\u8111\uFF1B\u8BFB\u53D6 DSH \u4E3B\u673A\u4E0A\u7684\u6587\u4EF6\u8BF7\u5207\u6362\u5230\u670D\u52A1\u5668\u76EE\u5F55\u3002": "These files come from the browser's computer. Switch to Server directory to read files on the DSH host.",
  \u6587\u4EF6\u7ED3\u6784: "File structure",
  \u6587\u4EF6\u8DEF\u5F84: "File path",
  "\u6587\u4EF6\u8DEF\u5F84\u3001\u7F16\u7801\u65E0\u6548\u6216\u5B58\u5728\u91CD\u590D\u6587\u4EF6": "Invalid or duplicate file path or encoding",
  \u6587\u4EF6\u8DEF\u5F84\u5FC5\u987B\u4E3A\u5B89\u5168\u7684\u76F8\u5BF9\u8DEF\u5F84: "File paths must be safe relative paths",
  "\u6587\u4EF6\u8DEF\u5F84\u65E0\u6548\uFF1A{0}": "Invalid file path: {0}",
  "\u6587\u4EF6\u8DEF\u5F84\u91CD\u590D\uFF1A{0}": "Duplicate file path: {0}",
  "\u6587\u4EF6\u9700\u8981 utf8 \u6216 base64 \u5185\u5BB9": "Files require utf8 or base64 content",
  \u6587\u672C: "Text",
  \u65B0\u5EFA: "New",
  "\u65B0\u5EFA ": "New ",
  "\u65B0\u5EFA Agent": "New Agent",
  "\u65B0\u5EFA MCP": "New MCP",
  "\u65B0\u5EFA Skill": "New Skill",
  "\u65B0\u5EFA Workflow": "New Workflow",
  \u65B0\u5EFA\u6587\u4EF6: "New file",
  \u65B0\u5EFA\u6587\u672C: "New text",
  \u65B0\u5EFA\u8D44\u6E90: "New resource",
  \u65B0\u6587\u4EF6\u8DEF\u5F84: "New file path",
  "\u65B0\u6587\u4EF6\u8DEF\u5F84\uFF0C\u4F8B\u5982 SKILL.md": "New file path, e.g. SKILL.md",
  \u65B0\u8D44\u6E90\u7684\u521B\u5EFA\u8005\u540D\u79F0: "Creator name for new resources",
  "\u65B9\u6CD5\u3001\u89D2\u8272\u3001\u5DE5\u5177\u4E0E\u6D41\u7A0B\uFF0C\u5728\u8FD9\u91CC\u5404\u5C31\u5176\u4F4D\u3002": "Methods, roles, tools and workflows in one place.",
  "\u65E0\u6548 base64 \u6587\u4EF6": "Invalid base64 file",
  \u65E0\u6548\u6392\u5E8F\u65B9\u5F0F: "Invalid sort order",
  \u65E0\u6548\u7B5B\u9009\u8303\u56F4: "Invalid scope filter",
  \u65E0\u6807\u7B7E: "No tags",
  "\u65E0\u6CD5\u8BFB\u53D6 Gallery Skill": "Cannot load Gallery Skills",
  \u65E0\u9700\u8BA4\u8BC1: "No authentication",
  "\u661F\u7A7A\u3001\u7F8A\u76AE\u7EB8\u4E0E\u5143\u7D20\u7EB9\u7AE0": "Starlight, parchment and elemental emblems",
  "\u661F\u8F68\u3001\u6D41\u661F\u4E0E\u5B9D\u77F3\u699C\u5355": "Orbits, shooting stars and gem rankings",
  "\u666E\u901A\u4F9D\u8D56\u4E0D\u80FD\u5F62\u6210\u5FAA\u73AF\uFF0C\u8BF7\u4F7F\u7528\u95E8\u63A7 REJECT \u8FD4\u56DE\u7EBF": "Normal dependencies must be acyclic. Use a gate REJECT return path.",
  \u6682\u505C\u52A8\u6548: "Pause animation",
  \u6682\u65E0\u63CF\u8FF0: "No description",
  \u6682\u65E0\u8D44\u6E90: "No resources yet",
  \u6696\u7EB8: "Warm Paper",
  "\u66F4\u65B0\u4E8E ": "Updated ",
  \u66F4\u65B0\u65F6\u95F4: "Updated",
  "\u6700\u591A 100 \u4E2A\u8D44\u6E90\u5F15\u7528": "Up to 100 resource references",
  "\u6700\u591A 20 \u4E2A\u6807\u7B7E": "Up to 20 tags",
  "\u6700\u591A 20 \u4E2A\u6807\u7B7E\uFF0C\u6BCF\u4E2A\u6700\u591A 40 \u5B57\u3002": "Up to 20 tags, each at most 40 characters.",
  "\u6700\u591A\u4E0A\u4F20 100 \u4E2A\u6587\u4EF6": "Up to 100 uploaded files",
  "\u6700\u591A\u6DFB\u52A0 20 \u4E2A\u6807\u7B7E\u3002": "Up to 20 tags.",
  "\u6700\u591A\u6DFB\u52A0 32 \u4E2A Agent": "Up to 32 Agents",
  "\u6700\u591A\u6DFB\u52A0 32 \u4E2A\u6D41\u7A0B\u8282\u70B9": "Up to 32 flow nodes",
  "\u6700\u591A\u6DFB\u52A0 99 \u4E2A\u9644\u5C5E\u6587\u4EF6\u3002": "Up to 99 attachments.",
  "\u6700\u591A\u9009\u62E9 100 \u4E2A\u6587\u4EF6\uFF0C\u8BF7\u5355\u72EC\u9009\u62E9\u8D44\u6E90\u76EE\u5F55": "Select up to 100 files. Select a resource directory separately.",
  "\u6700\u591A\u914D\u7F6E 16 \u4E2A\u5FAA\u73AF": "Up to 16 loops",
  "\u6700\u8FD1\u66F4\u65B0 \u2193": "Recently updated \u2193",
  "\u670D\u52A1\u5668\u540D\u79F0\u5DF2\u88AB\u5176\u4ED6 MCP \u8D44\u6E90\u4F7F\u7528": "Another MCP resource uses this server name",
  "\u670D\u52A1\u5668\u540D\u79F0\u987B\u4E3A 1\u201332 \u4F4D\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u6216\u8FDE\u5B57\u7B26": "Server names must contain 1\u201332 letters, digits, underscores or hyphens",
  \u670D\u52A1\u5668\u6587\u4EF6: "Server files",
  \u670D\u52A1\u5668\u76EE\u5F55: "Server directory",
  \u670D\u52A1\u5668\u8BC1\u4E66\u5185\u5BB9\u65E0\u6548: "Invalid server certificate",
  "\u670D\u52A1\u5668\u8BC1\u4E66\uFF08\u53EF\u9009\uFF09": "Server certificate (optional)",
  "\u670D\u52A1\u5668\u8DEF\u5F84\u4E0D\u5B58\u5728\uFF0C\u8BF7\u68C0\u67E5\u7EDD\u5BF9\u8DEF\u5F84": "Server path not found. Check the absolute path.",
  "\u586B\u5199\u670D\u52A1\u5668 IP \u548C\u7AEF\u53E3\u5373\u53EF\uFF0C\u65E0\u9700\u63A5\u5165\u5BC6\u94A5\u6216\u8BC1\u4E66\u3002": "Enter the server IP and port. No access key or certificate needed.",
  "\u4E2D\u5FC3\u670D\u52A1\u5730\u5740\u4EC5\u652F\u6301 HTTP \u6216 HTTPS": "The center address must use HTTP or HTTPS",
  "\u4E2D\u5FC3\u670D\u52A1\u5C1A\u672A\u5F00\u542F\u514D\u5BC6\u63A5\u5165\uFF0C\u8BF7\u5728\u670D\u52A1\u5668\u8FD0\u884C\u65B0\u7248\u90E8\u7F72\u811A\u672C": "Update the center deployment script on the server to enable automatic enrollment.",
  \u670D\u52A1\u5730\u5740: "Service URL",
  "\u670D\u52A1\u5730\u5740\u53EA\u80FD\u5305\u542B\u534F\u8BAE\u3001\u4E3B\u673A\u4E0E\u7AEF\u53E3": "Service URLs may only contain a protocol, host and port",
  \u672A\u547D\u540D\u8282\u70B9: "Untitled node",
  "\u672A\u5BFC\u5165\uFF1A{0}": "Not imported: {0}",
  "\u672A\u627E\u5230 {0}\uFF0C\u8BF7\u5355\u72EC\u9009\u62E9\u8D44\u6E90\u76EE\u5F55\u6216 Markdown \u6587\u4EF6": "{0} not found. Select a resource directory or Markdown file.",
  "\u672A\u627E\u5230 {0}\uFF0C\u8BF7\u6307\u5B9A\u5355\u4E2A\u8D44\u6E90\u76EE\u5F55\u6216\u6587\u4EF6": "{0} not found. Specify one resource directory or file.",
  "\u672A\u627E\u5230\u63CF\u8FF0\uFF0C\u8BF7\u5728\u57FA\u672C\u4FE1\u606F\u4E2D\u8865\u5145": "No description found. Add one in Basics.",
  "\u672A\u6307\u5B9A Agent": "No Agent assigned",
  \u672A\u8BBE\u7F6E\u5FAA\u73AF\u8FD4\u56DE\u7EBF: "No loop return path",
  "\u672A\u9A8C\u8BC1 \xB7 \u4FDD\u5B58\u540E\u53EF\u91CD\u65B0\u68C0\u67E5\u8FDE\u63A5": "Unverified \xB7 You can test the connection after saving",
  \u672A\u9A8C\u8BC1\u8FDE\u63A5: "Connection unverified",
  \u672C\u5730\u5B58\u50A8: "Local storage",
  \u672C\u5730\u7528\u6237: "Local user",
  \u672C\u5730\u8D44\u6E90\u5E93: "Local library",
  "\u672C\u5730\u8D44\u6E90\u6587\u4EF6\u683C\u5F0F\u65E0\u6548\uFF0C\u8BF7\u5148\u5907\u4EFD\u68C0\u67E5": "Invalid local resource file. Back up and inspect it first.",
  \u672C\u5730\u8FDB\u7A0B: "Local process",
  \u672C\u673A\u6587\u4EF6: "Local files",
  \u67D4\u548C\u6D45\u8272: "Soft light colors",
  "\u67E5\u770B ": "View ",
  "\u67E5\u770B AGENT.md": "View AGENT.md",
  "\u67E5\u770B SKILL.md": "View SKILL.md",
  "\u67E5\u770B config.json": "View config.json",
  "\u67E5\u770B mcp.json": "View mcp.json",
  \u67E5\u770B\u5DE5\u4F5C\u6D41\u4E2D\u7684\u5206\u5DE5\u4E0E\u534F\u4F5C: "View workflow responsibilities and collaboration",
  "\u67E5\u770B\u8C03\u7528\u65B9\u5F0F \u2197": "How to use \u2197",
  "\u67E5\u770B\u8D44\u6E90\u5185\u7684\u6587\u4EF6\u53CA\u9644\u4EF6\u5185\u5BB9\u3002": "View files and attachments in this resource.",
  \u6807\u7B7E: "Tags",
  "\u6807\u7B7E\uFF08\u9009\u586B\uFF09": "Tags (optional)",
  "\u6807\u7B7E\uFF0C\u7528\u9017\u53F7\u5206\u9694": "Tags, separated by commas",
  "\u68C0\u67E5\u4E2D\u2026": "Checking\u2026",
  \u68C0\u67E5\u4FDD\u5B58: "Review & save",
  \u68C0\u67E5\u5B58\u50A8: "Check storage",
  "\u68C0\u67E5\u7ED3\u679C\u662F\u5386\u53F2\u8BB0\u5F55\uFF0C\u4E0D\u4EE3\u8868\u670D\u52A1\u5F53\u524D\u5728\u7EBF\u3002\u53EF\u5728\u7F16\u8F91\u5411\u5BFC\u4E2D\u91CD\u65B0\u68C0\u6D4B\u3002": "This is a past test result, not a live status. Test again in the editor if needed.",
  \u68C0\u67E5\u8FDE\u63A5: "Test connection",
  \u6982\u89C8: "Overview",
  \u6A21\u578B\u8FD4\u56DE\u5185\u5BB9\u8FC7\u957F: "The model response is too long",
  "\u6A21\u578B\u8FD4\u56DE\u7684 {0} \u683C\u5F0F\u4E0D\u6B63\u786E": "Invalid {0} in the model response",
  "\u6A21\u578B\u914D\u7F6E\u5DF2\u5FFD\u7565\uFF0CAgent \u6CBF\u7528\u5BBF\u4E3B\u6A21\u578B": "Model configuration ignored. The Agent uses the host model.",
  \u6A21\u677F: "Template",
  "\u6A21\u677F\u3001\u56FE\u7247\u53CA\u5176\u4ED6\u7D20\u6750": "Templates, images and other assets",
  \u6A21\u677F\u4EFB\u52A1\u7C7B\u578B\u65E0\u6548: "Invalid template task type",
  \u6A21\u677F\u5BA1\u6838\u65B9\u5F0F\u65E0\u6548: "Invalid template review mode",
  \u6B21: " times",
  \u6B21\u5143\u653E\u6620\u5BA4: "Anime Cinema",
  "\u6B63\u5728\u52A0\u8F7D\u2026": "Loading\u2026",
  "\u6B63\u5728\u52A0\u8F7D\u8D44\u6E90\u2026": "Loading resources\u2026",
  "\u6B63\u5728\u6253\u5F00\u670D\u52A1\u5668\u76EE\u5F55\u2026": "Opening server directory\u2026",
  "\u6B63\u5728\u6253\u5F00\u672C\u5730\u8D44\u6E90\u5E93\u2026": "Opening local library\u2026",
  "\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55\u2026": "Reading directory\u2026",
  "\u6B63\u5728\u8BFB\u53D6\u8D44\u6E90\u2026": "Reading resource\u2026",
  "\u6B63\u5728\u8BFB\u53D6\u8D44\u6E90\u5E93\u2026": "Loading library\u2026",
  "\u6B64 TeamFlow \u6210\u5458\u672A\u542F\u7528 Gallery MCP": "Gallery MCP is disabled for this TeamFlow member",
  \u6B64\u5B58\u50A8\u65B9\u5F0F\u5C1A\u672A\u63A5\u5165: "This storage provider is not connected yet",
  \u6B64\u76EE\u5F55\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u6587\u4EF6\u6216\u6587\u4EF6\u5939: "No importable files or folders in this directory",
  "\u6B64\u8D44\u6E90\u539F\u6765\u5F15\u7528\u5BBF\u4E3B\u73AF\u5883\u53D8\u91CF\u3002\u5B57\u6BB5\u540D\u5DF2\u4FDD\u7559\uFF0C\u8BF7\u586B\u5199\u5B9E\u9645\u8BA4\u8BC1\u503C\u540E\u4FDD\u5B58\uFF0C\u6216\u79FB\u9664\u4E0D\u518D\u4F7F\u7528\u7684\u5B57\u6BB5\u3002": "This resource used host environment variables. Field names were kept; enter actual credentials or remove unused fields before saving.",
  "\u6B64\u8D44\u6E90\u6CA1\u6709\u6587\u4EF6\u3002": "This resource has no files.",
  "\u6B64\u8D44\u6E90\u6CA1\u6709\u9644\u5C5E\u6587\u4EF6\u3002": "This resource has no attachments.",
  "\u6BCF\u4E2A\u6807\u7B7E\u6700\u591A 40 \u4E2A\u5B57\u7B26\u3002": "Each tag may contain at most 40 characters.",
  \u6BCF\u4E2A\u8282\u70B9\u90FD\u9700\u8981\u586B\u5199\u901A\u7528\u4EFB\u52A1\u8981\u6C42: "Every node needs reusable task requirements",
  "\u6BCF\u7C7B TOP 3": "TOP 3 per category",
  "\u6BCF\u8F6E\u8D85\u65F6\uFF08\u5206\u949F\uFF09": "Round timeout (minutes)",
  \u6C89\u6D78\u5F0F\u8D44\u6E90\u821E\u53F0: "Immersive resource stage",
  \u6CA1\u6709\u5339\u914D\u7684\u8D44\u6E90: "No matching resources",
  \u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u8D44\u6E90: "No matching resources found",
  "\u6CE8\u518C\u5230 TeamFlow": "Register with TeamFlow",
  "\u6CE8\u518C\u5230 TeamFlow \u2197": "Register with TeamFlow \u2197",
  \u6D41\u7A0B\u4FE1\u606F: "Flow information",
  "\u6D4F\u89C8 ": "Browse ",
  "\u6D4F\u89C8 Workflow": "Browse Workflow",
  \u6D4F\u89C8\u8D44\u6E90: "Browse resources",
  \u6DF1\u8272\u5C55\u5385: "Dark exhibition",
  \u6DFB\u52A0Agent\u6210\u5458: "Add Agent member",
  "\u6DFB\u52A0{0}\u8282\u70B9": "Add {0} node",
  "\u6DFB\u52A0\u6210\u5458\uFF0C\u518D\u4E3A\u4EFB\u52A1\u5206\u914D\u8D1F\u8D23\u4EBA\u3002": "Add members, then assign task owners.",
  \u6DFB\u52A0\u6587\u672C\u6587\u4EF6: "Add text file",
  \u6F2B\u753B\u5370\u5237: "Comic Print",
  "\u72EC\u7ACB\u5BA1\u6838 Agent": "Independent reviewer Agent",
  "\u732B\u8033\u8033\u673A\u3001\u6F2B\u753B\u5206\u955C\u4E0E\u50CF\u7D20\u661F\u5149": "Cat-ear headphones, comic panels and pixel starlight",
  \u73AF\u5883\u53D8\u91CF: "Environment variables",
  \u73AF\u5883\u53D8\u91CF\u5F15\u7528\u53EA\u80FD\u586B\u5199\u53D8\u91CF\u540D: "Environment references may only contain variable names",
  \u73AF\u5883\u53D8\u91CF\u5F15\u7528\u65E0\u6548: "Invalid environment references",
  "\u7528\u4E8E\u7CFB\u7EDF\u8C03\u7528\uFF0C\u5DF2\u81EA\u52A8\u751F\u6210\uFF0C\u4E00\u822C\u65E0\u9700\u4FEE\u6539\u3002": "Generated automatically for system invocation. Usually no changes are needed.",
  \u7528\u6237\u540D: "Username",
  "\u7528\u6237\u540D\u5DF2\u4FDD\u5B58\uFF0C\u7528\u4E8E\u4E4B\u540E\u521B\u5EFA\u7684\u8D44\u6E90\u3002": "Username saved for resources created from now on.",
  "\u7528\u6237\u540D\u987B\u4E3A 1\u201380 \u4E2A\u5B57\u7B26": "Usernames must contain 1\u201380 characters",
  "\u7528\u9017\u53F7\u5206\u9694\uFF0C\u6700\u591A 20 \u4E2A\u6807\u7B7E\u3002": "Separate tags with commas. Up to 20 tags.",
  \u753B\u5E03\u4F4D\u7F6E: "Canvas position",
  \u753B\u5E03\u4F4D\u7F6E\u65E0\u6548: "Invalid canvas position",
  \u753B\u5E03\u53F3\u952E\u83DC\u5355: "Canvas context menu",
  \u753B\u5E03\u7F29\u653E: "Canvas zoom",
  "\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u76EE\u5F55": "Leave empty to use the DSH default directory",
  \u7559\u7A7A\u4F7F\u7528\u4E0A\u6E38\u4EA4\u4ED8\u7269\u4E0E\u53D8\u66F4\u6587\u4EF6: "Leave empty to use upstream deliverables and changed files",
  \u76EE\u5F55\u5FEB\u6377\u5165\u53E3\u65E0\u6548: "Invalid directory shortcut",
  "\u76EE\u5F55\u6761\u76EE\u8FC7\u591A\uFF0C\u8BF7\u8F93\u5165\u66F4\u5177\u4F53\u7684\u7EDD\u5BF9\u8DEF\u5F84": "Too many entries. Enter a more specific absolute path.",
  \u786E\u8BA4: "Confirm",
  \u786E\u8BA4\u64CD\u4F5C: "Confirm action",
  "\u79FB\u52A8 {0}": "Move {0}",
  \u79FB\u9664\u5DF2\u9009\u8BC1\u4E66: "Remove selected certificate",
  \u79FB\u9664\u6587\u4EF6: "Remove file",
  \u7A7A\u95F4\u6807\u8BC6: "Space identifier",
  "\u7B5B\u9009\u8303\u56F4\u53EA\u80FD\u4E3A all \u6216 mine": "Scope must be all or mine",
  \u7B80\u4ECB: "Summary",
  \u7C7B\u578B: "Type",
  \u7C97\u58A8\u5206\u955C\u4E0E\u5F69\u8272\u7F51\u70B9: "Bold ink panels and colorful halftones",
  "\u7C98\u8D34 Token\uFF0C\u65E0\u9700\u586B\u5199 Bearer \u524D\u7F00": "Paste the token without the Bearer prefix",
  \u7D20\u6750\u6A21\u677F: "Assets & templates",
  "\u7D2F\u8BA1\u8C03\u7528 {0} \u6B21": "{0} total calls",
  \u7D2F\u8BA1\u8C03\u7528\u6B21\u6570: "Total calls",
  "\u7EB8\u5883 \xB7 Paper": "Paper Gallery",
  \u7EE7\u7EED\u52A8\u6548: "Resume animation",
  \u7EE7\u7EED\u7F16\u8F91: "Continue editing",
  \u7F16\u5199\u6307\u5F15: "Write instructions",
  "\u7F16\u8F91 Agent": "Edit Agent",
  "\u7F16\u8F91 Agent \xB7 {0}": "Edit Agent \xB7 {0}",
  "\u7F16\u8F91 MCP": "Edit MCP",
  "\u7F16\u8F91 Skill": "Edit Skill",
  "\u7F16\u8F91 Workflow": "Edit Workflow",
  "\u7F16\u8F91\u8D1F\u8D23\u4EBA \xB7 {0}": "Edit owner \xB7 {0}",
  \u7F16\u8F91\u8D44\u6E90: "Edit resource",
  \u7F29\u653E: "Zoom",
  "\u7F3A\u5C11 workflow.json": "workflow.json is missing",
  "\u81EA\u5B9A\u4E49\u8BF7\u6C42\u5934 / API Key": "Custom headers / API key",
  \u8282\u70B9: "Node",
  "\u8282\u70B9 ID": "Node ID",
  "\u8282\u70B9 ID \u6216\u7C7B\u578B\u65E0\u6548": "Invalid node ID or type",
  \u8282\u70B9\u4F9D\u8D56\u7F3A\u5931: "Missing dependency node",
  \u8282\u70B9\u4F9D\u8D56\u7F3A\u5931\u6216\u91CD\u590D: "Missing or duplicate dependencies",
  \u8282\u70B9\u4F9D\u8D56\u91CD\u590D: "Duplicate dependencies",
  \u8282\u70B9\u540D\u79F0: "Node name",
  \u8282\u70B9\u5E8F\u53F7\u8D85\u51FA\u8303\u56F4: "Node sequence is out of range",
  \u8282\u70B9\u8D1F\u8D23\u4EBA\u4E0D\u5B58\u5728\u6216\u4EBA\u5DE5\u8282\u70B9\u5206\u914D\u4E86\u8D1F\u8D23\u4EBA: "The assignee does not exist, or a human node has an assignee",
  "\u82F1\u6587\u6807\u8BC6\u987B\u4E3A 1\u201364 \u4E2A\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u8FDE\u5B57\u7B26\u3002": "The identifier must be 1\u201364 lowercase letters, digits or hyphens.",
  \u884C\u4E3A\u6307\u5F15: "Behavior instructions",
  \u884C\u4E3A\u6307\u5F15\u4E0E\u9644\u4EF6: "Instructions & attachments",
  \u89D2\u8272\u4E0E\u804C\u8D23: "Role & responsibilities",
  \u8BA4\u8BC1\u4FE1\u606F\u683C\u5F0F\u65E0\u6548: "Invalid authentication values",
  "\u8BA4\u8BC1\u503C {0}": "Authentication value {0}",
  "\u8BA4\u8BC1\u503C\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D DSH \u4E3B\u673A\uFF0C\u4E0D\u663E\u793A\u5728\u8D44\u6E90\u6587\u4EF6\u3001\u5BFC\u51FA\u5305\u548C\u6A21\u578B\u63D0\u793A\u8BCD\u4E2D\u3002\u7F16\u8F91\u65F6\u7559\u7A7A\u4FDD\u7559\u5DF2\u4FDD\u5B58\u7684\u503C\uFF0C\u5220\u9664\u5B57\u6BB5\u6216\u5173\u95ED\u8BA4\u8BC1\u5C06\u5728\u4FDD\u5B58\u540E\u79FB\u9664\u3002": "Credentials are stored on this DSH host and hidden from resource files, exports and model prompts. Leave empty to keep saved values. Removing a field or disabling authentication removes its saved value on save.",
  \u8BA4\u8BC1\u503C\u5FC5\u987B\u5BF9\u5E94\u5DF2\u914D\u7F6E\u7684\u5B57\u6BB5: "Credential values must match configured fields",
  "\u8BA4\u8BC1\u5B57\u6BB5 {0}": "Authentication field {0}",
  \u8BA4\u8BC1\u5B57\u6BB5\u4E0D\u80FD\u91CD\u590D\u6216\u540C\u65F6\u5F15\u7528\u73AF\u5883\u53D8\u91CF: "Authentication fields cannot be duplicated or also reference environment variables",
  \u8BA4\u8BC1\u5B57\u6BB5\u540D\u79F0\u65E0\u6548: "Invalid authentication field name",
  \u8BA4\u8BC1\u65B9\u5F0F: "Authentication",
  \u8BA4\u8BC1\u65B9\u5F0F\u65E0\u6548: "Invalid authentication method",
  "\u8BA9\u534F\u4F5C\u6709\u4E00\u6761\u6E05\u6670\u7684\u8DEF\u7EBF\u3002": "Give collaboration a clear path.",
  \u8BBF\u95EE\u5BC6\u94A5: "Access key",
  "\u8BC1\u4E66\u5DF2\u9009\u53D6\uFF0C\u68C0\u67E5\u8FDE\u63A5\u540E\u70B9\u51FB\u5B8C\u6210\u4FDD\u5B58": "Certificate selected. Test the connection, then click Done to save.",
  "\u8BC1\u4E66\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 32 KiB": "Certificate files must not exceed 32 KiB",
  "\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\u6216\u5206\u7C7B\u3002": "Try another keyword or category.",
  \u8BE5\u6587\u4EF6\u5DF2\u5B58\u5728: "This file already exists",
  \u8BE6\u60C5\u5185\u5BB9: "Details",
  \u8BED\u8A00\u4E0E\u7FFB\u8BD1: "Language & translation",
  "\u8BF4\u660E\u5B83\u80FD\u505A\u4EC0\u4E48\uFF0C\u4EE5\u53CA\u4EC0\u4E48\u65F6\u5019\u4F7F\u7528": "Describe what it does and when to use it",
  "\u8BF7\u4E3A\u6BCF\u4E2A\u6210\u5458\u9009\u62E9\u8D44\u6E90\u5E93\u4E2D\u7684 Agent": "Choose a Gallery Agent for every member",
  "\u8BF7\u5148\u5728 DSH \u7684\u6A21\u578B\u8BBE\u7F6E\u4E2D\u914D\u7F6E\u9ED8\u8BA4\u6A21\u578B\uFF0C\u518D\u63D0\u53D6\u5B57\u6BB5": "Configure a default model in DSH before extracting fields",
  \u8BF7\u5148\u586B\u5199\u5E76\u9A8C\u8BC1\u8EAB\u4EFD: "Enter and verify your identity first",
  \u8BF7\u5148\u9A8C\u8BC1\u8EAB\u4EFD: "Verify your identity first",
  "\u8BF7\u586B\u5199\u4E2D\u5FC3\u670D\u52A1\u8BBF\u95EE\u5BC6\u94A5\uFF08\u81F3\u5C11 16 \u4F4D\uFF09": "Enter a center access key of at least 16 characters",
  "\u8BF7\u586B\u5199\u540D\u79F0\uFF0C\u6700\u591A 160 \u5B57\u7B26\u3002": "Enter a name of at most 160 characters.",
  "\u8BF7\u586B\u5199\u63CF\u8FF0\uFF0C\u6700\u591A 1024 \u5B57\u3002": "Enter a description of at most 1024 characters.",
  \u8BF7\u586B\u5199\u6BCF\u4E2A\u8282\u70B9\u7684\u901A\u7528\u4EFB\u52A1\u8981\u6C42\u6216\u901A\u7528\u68C0\u67E5\u8981\u6C42: "Enter reusable task or review requirements for every node",
  "\u8BF7\u586B\u5199\u81EA\u5DF1\u7684\u884C\u4E3A\u6307\u5F15\u3002": "Write your own behavior instructions.",
  "\u8BF7\u586B\u5199\u8BA4\u8BC1\u5B57\u6BB5 {0} \u7684\u503C": "Enter a value for authentication field {0}",
  "\u8BF7\u5C06 Gallery \u63D2\u4EF6\u548C\u4E2D\u5FC3\u670D\u52A1\u66F4\u65B0\u5230\u652F\u6301\u72EC\u7ACB\u8EAB\u4EFD\u7684\u7248\u672C": "Update Gallery and its center service to a version with individual identities",
  \u8BF7\u63D0\u4F9B\u5177\u4F53\u4EFB\u52A1: "Provide a specific task",
  "\u8BF7\u66F4\u65B0 Gallery \u63D2\u4EF6\u5E76\u4FDD\u5B58\u4E2D\u5FC3\u8FDE\u63A5\uFF0C\u4EE5\u5EFA\u7ACB\u72EC\u7ACB\u8EAB\u4EFD": "Update Gallery and save the center connection to create an individual identity",
  \u8BF7\u68C0\u67E5\u8BA4\u8BC1\u4FE1\u606F\u683C\u5F0F: "Check the authentication format",
  \u8BF7\u6C42\u5185\u5BB9\u8FC7\u5927: "Request body is too large",
  \u8BF7\u6C42\u5934: "Headers",
  \u8BF7\u6C42\u5934\u540D\u79F0: "Header name",
  \u8BF7\u6C42\u5FC5\u987B\u4E3A\u5BF9\u8C61: "Request must be an object",
  \u8BF7\u6C42\u8FC7\u5927: "Request is too large",
  "\u8BF7\u7F16\u5199\u4F60\u7684\u6267\u884C\u6307\u5F15\uFF0C\u66FF\u6362\u9ED8\u8BA4\u6A21\u677F\u5185\u5BB9\u3002": "Write your own instructions to replace the default template.",
  "\u8BF7\u8F93\u5165\u663E\u793A\u540D\u79F0\uFF08\u6700\u591A 160 \u5B57\uFF09\u3002": "Enter a display name of at most 160 characters.",
  "\u8BF7\u8F93\u5165\u6709\u6548\u7684 HTTP MCP \u7AEF\u70B9": "Enter a valid HTTP MCP endpoint",
  \u8BF7\u8F93\u5165\u670D\u52A1\u5668\u4E0A\u7684\u7EDD\u5BF9\u8DEF\u5F84: "Enter an absolute server path",
  \u8BF7\u8F93\u5165\u672C\u5730\u670D\u52A1\u542F\u52A8\u547D\u4EE4: "Enter a local startup command",
  "\u8BF7\u8F93\u5165\u7B80\u4ECB\uFF08\u6700\u591A 1024 \u5B57\uFF09\u3002": "Enter a summary of at most 1024 characters.",
  "\u8BF7\u9009\u62E9 Agent": "Choose an Agent",
  "\u8BF7\u9009\u62E9\u4E00\u4E2A\u8D44\u6E90\uFF0C\u6700\u591A 100 \u4E2A\u6587\u4EF6": "Select one resource with up to 100 files",
  "\u8BF7\u9009\u62E9\u540C\u7C7B\u578B\u7684 Gallery \u5BFC\u51FA\u8D44\u6E90\u5305": "Select a Gallery export of the same resource type",
  "\u8BF7\u9009\u62E9\u6709\u6548\u7684 PEM \u683C\u5F0F CA \u6839\u8BC1\u4E66": "Select a valid PEM CA root certificate",
  \u8BF7\u9009\u62E9\u670D\u52A1\u5668\u6587\u4EF6\u5939: "Select a server folder",
  "\u8BF7\u9009\u62E9\u670D\u52A1\u5668\u76EE\u5F55\uFF1B\u8FDC\u7A0B\u4ED3\u5E93\u5BFC\u5165\u5DF2\u79FB\u9664": "Select a server directory. Remote repository imports were removed.",
  "\u8BF7\u901A\u8FC7 DSH \u63D2\u4EF6\u8BBF\u95EE\u5171\u4EAB\u670D\u52A1": "Access the shared service through the DSH plugin",
  "\u8BF7\u914D\u7F6E\u5FAA\u73AF\u5165\u53E3\u3001\u95E8\u63A7\u548C\u5BA1\u6838\u65B9\u5F0F": "Configure a loop entry, gate and review mode",
  \u8BFB\u53D6: "Read",
  "\u8C03\u7528\u6700\u591A \u2193": "Most called \u2193",
  \u8C03\u7528\u6807\u8BC6: "Invocation identifier",
  \u8C03\u7528\u699C: "Rankings",
  \u8C03\u7528\u6B21\u6570: "Call count",
  \u8C03\u7528\u7EDF\u8BA1\u7684\u8D44\u6E90\u7C7B\u578B\u4E0D\u5339\u914D: "Usage resource type does not match",
  "\u8D1F\u8D23 Agent": "Responsible Agent",
  \u8D44\u6E90\u4E00\u89C8: "Resource overview",
  \u8D44\u6E90\u4E0D\u5B58\u5728: "Resource not found",
  \u8D44\u6E90\u5206\u7C7B: "Resource categories",
  \u8D44\u6E90\u521B\u5EFA\u540E\u4E0D\u53EF\u66F4\u6539\u7C7B\u578B: "Resource type cannot be changed after creation",
  \u8D44\u6E90\u52A0\u8F7D\u5931\u8D25: "Failed to load resource",
  \u8D44\u6E90\u5305: "Resource bundle",
  "\u8D44\u6E90\u5305 JSON \u65E0\u6CD5\u89E3\u6790": "Cannot parse the resource bundle JSON",
  "\u8D44\u6E90\u5305\u7C7B\u578B\u4E0D\u5339\u914D\uFF0C\u8BF7\u5728 {0} \u5206\u7C7B\u4E2D\u5BFC\u5165\u3002": "Resource bundle type mismatch. Import it in the {0} category.",
  \u8D44\u6E90\u540D\u79F0: "Resource name",
  "\u8D44\u6E90\u5DF2\u4FDD\u5B58\u3002": "Resource saved.",
  "\u8D44\u6E90\u5DF2\u5220\u9664\u3002": "Resource deleted.",
  "\u8D44\u6E90\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u518D\u5220\u9664": "Resource updated. Refresh before deleting.",
  "\u8D44\u6E90\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u518D\u7F16\u8F91": "Resource updated. Refresh before editing.",
  "\u8D44\u6E90\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u8D44\u6E90": "Resource updated. Select it again.",
  "\u8D44\u6E90\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u8D44\u6E90\u6216\u4F7F\u7528\u7F16\u6392\u8FD0\u884C\u65F6\u4FDD\u5B58\u7684\u5185\u5BB9\u5FEB\u7167": "Resource updated. Select it again or use the saved execution snapshot.",
  "\u8D44\u6E90\u5DF2\u6709\u5F52\u5C5E\uFF0C\u4E0D\u80FD\u901A\u8FC7\u8BE5\u547D\u4EE4\u91CD\u65B0\u5206\u914D": "This resource already has an owner and cannot be reassigned by this command",
  "\u8D44\u6E90\u5E93 Agent": "Gallery Agent",
  "\u8D44\u6E90\u5E93 ID": "Library ID",
  "\u8D44\u6E90\u5E93 \xB7 ": "Library \xB7 ",
  \u8D44\u6E90\u5E93\u4E0D\u5B58\u5728: "Library not found",
  \u8D44\u6E90\u5E93\u53EF\u7528: "Library is available",
  \u8D44\u6E90\u5E93\u5B58\u50A8: "Library storage",
  "\u8D44\u6E90\u5E93\u6682\u65E0 Agent\uFF0C\u8BF7\u5148\u5728 Agent \u5206\u7C7B\u521B\u5EFA\u3002": "No Agents in this library. Create one in the Agent category first.",
  "\u8D44\u6E90\u5E93\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u63D0\u793A\u540E\u5237\u65B0\u3002": "Library unavailable. Check the message and refresh.",
  "\u8D44\u6E90\u5E93\u6B63\u5728\u4FDD\u5B58\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5": "Library is being saved. Try again shortly.",
  \u8D44\u6E90\u5F15\u7528\u91CD\u590D: "Duplicate resource references",
  \u8D44\u6E90\u5FC5\u987B\u662F\u5BF9\u8C61: "Resource must be an object",
  \u8D44\u6E90\u6392\u5E8F: "Resource order",
  "\u8D44\u6E90\u63CF\u8FF0\uFF08\u9009\u586B\uFF09": "Resource description (optional)",
  "\u8D44\u6E90\u6587\u4EF6 ": "Resource file ",
  "\u8D44\u6E90\u6587\u4EF6\u603B\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 5 MiB": "Resource files must not exceed 5 MiB in total",
  "\u8D44\u6E90\u6587\u4EF6\u603B\u91CF\u4E0D\u80FD\u8D85\u8FC7 5 MiB": "Total resource file size must not exceed 5 MiB",
  "\u8D44\u6E90\u6700\u591A 100 \u4E2A\u6587\u4EF6": "Up to 100 files per resource",
  \u8D44\u6E90\u76EE\u5F55\u5C42\u7EA7\u6216\u6570\u91CF\u8FC7\u591A: "Too many resource directories or nesting levels",
  \u8D44\u6E90\u7C7B\u578B: "Resource type",
  "\u8D44\u6E90\u7C7B\u578B\u5FC5\u987B\u662F skill\u3001agent\u3001mcp \u6216 workflow": "Resource type must be skill, agent, mcp or workflow",
  "\u8D44\u6E90\u7F3A\u5C11\u6709\u6548 AGENT.md": "Resource is missing a valid AGENT.md",
  \u8D44\u6E90\u8BE6\u60C5: "Resource details",
  "\u8D44\u6E90\u9644\u5C5E\u76EE\u5F55\u542B\u7B26\u53F7\u94FE\u63A5\uFF0C\u8BF7\u79FB\u9664\u540E\u518D\u5BFC\u5165": "An attachment directory contains symbolic links. Remove them before importing.",
  \u8DDF\u968F\u7CFB\u7EDF: "Follow system",
  "\u8DEF\u5F84\u4E2D\u7684\u67D0\u4E00\u7EA7\u4E0D\u662F\u6587\u4EF6\u5939\uFF0C\u8BF7\u68C0\u67E5\u670D\u52A1\u5668\u8DEF\u5F84": "A path component is not a directory. Check the server path.",
  "\u8DEF\u5F84\u5305\u542B\u5FAA\u73AF\u7B26\u53F7\u94FE\u63A5\uFF0C\u8BF7\u9009\u62E9\u5B9E\u9645\u76EE\u5F55": "The path contains a symbolic-link loop. Select the actual directory.",
  "\u8DEF\u5F84\u91CD\u590D\uFF1A{0}": "Duplicate path: {0}",
  "\u8EAB\u4EFD\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5148\u5151\u6362\u63A5\u5165\u7801": "Identity not found. Redeem an access code first.",
  "\u8EAB\u4EFD\u51ED\u8BC1\u65E0\u6548\uFF0C\u8BF7\u4F7F\u7528\u7EF4\u62A4\u8005\u63D0\u4F9B\u7684\u65B0\u63A5\u5165\u7801\u6062\u590D\u8EAB\u4EFD": "Invalid identity credential. Use a new access code from the maintainer to recover.",
  \u8EAB\u4EFD\u6807\u8BC6: "Subject identifier",
  \u8EAB\u4EFD\u7B7E\u53D1\u65B9: "Identity issuer",
  "\u8F6E\u6B21\u4E0A\u9650\uFF08\u5305\u542B\u9996\u6B21\uFF09": "Round limit (including first)",
  \u8F85\u52A9\u811A\u672C: "Scripts",
  \u8F93\u5165: "Input",
  \u8F93\u5165\u8D44\u6E90\u540D\u79F0: "Enter a resource name",
  "\u8F93\u5165\uFF1A\u8FDE\u63A5\u524D\u7F6E\u8282\u70B9": "Input: connect a preceding node",
  "\u8F93\u51FA\uFF1A\u8FDE\u63A5\u540E\u7EED\u8282\u70B9": "Output: connect a following node",
  "\u8FD0\u884C DSH \u7684\u7CFB\u7EDF\u8D26\u53F7\u65E0\u6743\u8BFB\u53D6\u6B64\u670D\u52A1\u5668\u8DEF\u5F84": "The DSH system account cannot read this server path",
  \u8FD4\u56DE\u4E0A\u4E00\u7EA7: "Go up one level",
  \u8FD9\u91CC\u8FD8\u6CA1\u6709\u8D44\u6E90: "No resources here yet",
  \u8FDB\u5165\u521B\u5EFA\u5411\u5BFC: "Continue to editor",
  "\u8FDC\u7A0B HTTP": "Remote HTTP",
  "\u8FDC\u7A0B\u5171\u4EAB\u670D\u52A1\u5FC5\u987B\u4F7F\u7528 HTTPS\uFF0C\u672C\u673A\u5141\u8BB8 HTTP": "Remote shared services require HTTPS. Local HTTP is allowed.",
  \u8FDE\u5165: "Input",
  \u8FDE\u51FA: "Output",
  \u8FDE\u63A5\u4E0E\u81EA\u52A8\u5316: "Connections & automation",
  "\u8FDE\u63A5\u65B9\u5F0F\u987B\u4E3A stdio \u6216 streamable-http": "Transport must be stdio or streamable-http",
  "\u8FDE\u63A5\u65B9\u6CD5\u3001\u89D2\u8272\u4E0E\u5DE5\u5177\uFF0C\u6784\u5EFA\u4F60\u7684\u5DE5\u4F5C\u6D41\u3002": "Connect methods, roles and tools to build your workflow.",
  \u8FDE\u63A5\u68C0\u67E5: "Connection test",
  "\u8FDE\u63A5\u6D4B\u8BD5\u4F1A\u5C1D\u8BD5\u542F\u52A8\u6216\u8BBF\u95EE\u8BE5\u670D\u52A1\uFF0C\u5E76\u8BFB\u53D6\u5B83\u63D0\u4F9B\u7684\u5DE5\u5177\u3002\u5B8C\u6210\u540E\u4F1A\u65AD\u5F00\u6D4B\u8BD5\u8FDE\u63A5\u3002": "Connection tests start or access the service and read its tools, then disconnect.",
  \u8FDE\u63A5\u914D\u7F6E\u4E0E\u6D4B\u8BD5: "Connection & test",
  \u9000\u56DE\u65F6\u4ECE\u5165\u53E3\u91CD\u8DD1: "Restart at the entry on rejection",
  \u9002\u7528\u8F93\u5165: "Applicable input",
  "\u9009\u62E9 Agent": "Choose Agent",
  "\u9009\u62E9 Gallery Skill": "Choose a Gallery Skill",
  "\u9009\u62E9\u4E00\u4E2A ": "Choose a ",
  \u9009\u62E9\u4E3B\u9898: "Choose theme",
  "\u9009\u62E9\u5206\u7C7B\u540E\u65B0\u5EFA\u8D44\u6E90\u3002": "Choose a category to create a resource.",
  "\u9009\u62E9\u5206\u7C7B\uFF0C\u521B\u5EFA\u4F60\u7684\u7B2C\u4E00\u4E2A\u8D44\u6E90\u3002": "Choose a category and create your first resource.",
  \u9009\u62E9\u6587\u4EF6: "Choose file",
  \u9009\u62E9\u6587\u4EF6\u4EE5\u67E5\u770B\u6216\u7F16\u8F91: "Select a file to view or edit",
  \u9009\u62E9\u6587\u4EF6\u5939: "Choose folder",
  "\u9009\u62E9\u72EC\u7ACB\u5BA1\u6838 Agent": "Choose an independent reviewer Agent",
  \u9009\u62E9\u8D44\u6E90\u5E76\u914D\u7F6E\u6210\u5458: "Choose a resource and configure the member",
  \u9009\u62E9\u8D44\u6E90\u5E93\u5B58\u50A8: "Choose library storage",
  "\u901A\u7528\u6267\u884C\u6307\u4EE4 PE": "General execution prompt (PE)",
  \u901A\u7528\u68C0\u67E5\u8981\u6C42: "General review requirements",
  \u901A\u8FC7\u540E\u7ED3\u675F\u6B64\u8DEF\u5F84: "This path ends on pass",
  \u914D\u7F6E\u5185\u5BB9: "Configuration",
  "\u914D\u7F6E\u957F\u671F\u804C\u8D23\u4E0E\u901A\u7528\u6307\u4EE4\uFF1B\u672C\u6B21\u8865\u5145\u6307\u4EE4\u5728\u5E94\u7528\u6A21\u677F\u65F6\u586B\u5199\u3002": "Configure reusable responsibilities and instructions. Add task-specific instructions when applying the template.",
  \u91CD\u65B0\u52A0\u8F7D: "Reload",
  \u91CD\u7F6E\u89C6\u56FE: "Reset view",
  \u938F\u91D1\u661F\u7A79: "Gilded Cosmos",
  \u957F\u671F\u804C\u8D23: "Ongoing responsibilities",
  \u95E8\u63A7: "Gate",
  \u95E8\u63A7\u5224\u65AD: "Decision gate",
  \u95E8\u63A7\u8DEF\u5F84\u4E0E\u5FAA\u73AF: "Gate routes & loop",
  \u9644\u4EF6\u7F16\u7801\u65E0\u6548: "Invalid attachment encoding",
  \u9644\u5C5E\u6587\u4EF6: "Attachments",
  "\u9644\u5C5E\u6587\u4EF6\u4E0E\u9009\u9879 \xB7 ": "Attachments & options \xB7 ",
  "\u9644\u5C5E\u6587\u4EF6\u6700\u591A 98 \u4E2A\u3002": "Up to 98 attachments.",
  \u9644\u5C5E\u76EE\u5F55\u5FC5\u987B\u662F\u5B9E\u9645\u6587\u4EF6\u5939: "Attachment directories must be real folders",
  "\u968F\u8D44\u6E90\u5E26\u5165\u3002\u5BFC\u5165\u53EA\u8BFB\u53D6\u5185\u5BB9\uFF0C\u4E0D\u6267\u884C\u6587\u4EF6\u3002": "are included. Import reads files without executing them.",
  "\u9700\u8981 1\u201332 \u4E2A\u4E0D\u540C\u7684\u8282\u70B9": "1\u201332 distinct nodes are required",
  "\u9700\u8981 DSH \u4F1A\u8BDD\u624D\u80FD\u8C03\u7528 Gallery Agent": "A DSH conversation is required to invoke a Gallery Agent",
  "\u9700\u8981 JSON \u8BF7\u6C42": "A JSON request is required",
  \u9700\u8981\u4E2D\u5FC3\u670D\u52A1\u63A5\u5165\u5BC6\u94A5: "Center enrollment key required",
  \u9700\u8981\u53EF\u4FE1\u7684\u5E73\u53F0\u51ED\u8BC1\u9A8C\u8BC1\u5668: "A trusted platform credential verifier is required",
  "\u9700\u8981\u552F\u4E00\u7684\u5B9E\u9645\u4F7F\u7528\u6807\u8BC6 usageId\uFF081\u2013200 \u5B57\u7B26\uFF09": "A unique usageId of 1\u2013200 characters is required",
  "\u9700\u8981\u6709\u6548\u7684\u4FEE\u6539\u6821\u9A8C\u503C revision": "A valid expected revision is required",
  \u9700\u8981\u72EC\u7ACB\u7528\u6237\u8EAB\u4EFD: "Individual user identity required",
  "\u9700\u8981\u786E\u8BA4\u7684\u5185\u5BB9\uFF08": "Items to review (",
  "\u9700\u8981\u8D44\u6E90 ID": "Resource ID required",
  \u9713\u8679\u73BB\u7483: "Neon Glass",
  \u9884\u89C8\u6307\u5F15: "Preview instructions",
  \u9884\u89C8\u6B63\u6587: "Preview content",
  \u9996\u6B21\u586B\u5199\u4E2D\u5FC3\u670D\u52A1\u63A5\u5165\u5BC6\u94A5: "Enter the center enrollment key for first use",
  "\u9996\u6B21\u63A5\u5165\u540E\u81EA\u52A8\u4FDD\u5B58\u6B64 DSH \u7684\u72EC\u7ACB\u8EAB\u4EFD\u3002\u6240\u6709\u6210\u5458\u53EF\u67E5\u770B\u548C\u4F7F\u7528\u8D44\u6E90\uFF0C\u4EC5\u521B\u5EFA\u8005\u53EF\u7F16\u8F91\u548C\u5220\u9664\u3002": "Your DSH saves an individual identity after joining. All members can view and use resources; only the creator can edit or delete.",
  \u9A8C\u6536\u6807\u51C6: "Acceptance criteria",
  \u9A8C\u6536\u786E\u8BA4: "Final acceptance",
  \u9AD8\u7EA7\u8BBE\u7F6E: "Advanced settings",
  "\u9ED8\u8BA4\u8BB0\u5F55\u8BC1\u636E\u548C\u6587\u4EF6\u6458\u8981\uFF1B\u5F00\u542F\u540E\u7531 TeamFlow \u6309\u5F52\u6863\u7B56\u7565\u590D\u5236\u6587\u4EF6\u3002": "By default, record evidence and file digests. Enable copying to let TeamFlow archive files under its policy.",
  "\uFF08\u8D44\u6E90\u5DF2\u4E0D\u53EF\u7528\uFF09": " (resource unavailable)"
};

// src/client/locale.mjs
var normalizeLanguage = (value) => /^en(?:[-_]|$)/i.test(value || "") ? "en" : "zh";
var format = (text3, values) => text3.replace(
  /\{(\d+)\}/g,
  (token, index) => Number(index) < values.length ? String(values[Number(index)] ?? "") : token
);
var escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var reverse = new Map(
  Object.entries(english).map(([source, value]) => [value, source])
);
var patterns = Object.entries(english).filter(([source]) => /\{\d+\}/.test(source)).flatMap(
  ([source, value]) => [source, value].map((pattern) => {
    const order = [];
    const regex = pattern.split(/(\{\d+\})/g).map(
      (part) => /^\{\d+\}$/.test(part) ? (order.push(Number(part.slice(1, -1))), "(.*?)") : escape(part)
    ).join("");
    return { source, regex: new RegExp("^" + regex + "$", "s"), order };
  })
);
function createGalleryText(code = "zh") {
  const language = normalizeLanguage(code);
  const translate = (source, ...values) => {
    if (typeof source !== "string") return source;
    if (["Gallery", "Skill", "Agent", "MCP", "Workflow"].includes(source))
      return source;
    let key = Object.hasOwn(english, source) ? source : reverse.get(source);
    if (!key && !values.length)
      for (const pattern of patterns) {
        const match = pattern.regex.exec(source);
        if (!match) continue;
        key = pattern.source;
        pattern.order.forEach((index, i) => {
          values[index] = match[i + 1];
        });
        break;
      }
    if ([
      "{0} \u5FC5\u987B\u4E3A 1\u2013{1} \u5B57\u7B26",
      "{0} \u4E0D\u80FD\u4E3A\u7A7A\u6216\u8D85\u8FC7 {1} \u5B57\u7B26",
      "{0} \u683C\u5F0F\u65E0\u6548",
      "{0} \u683C\u5F0F\u65E0\u6548\u6216\u8FC7\u957F",
      "{0} \u5FC5\u987B\u662F\u5E03\u5C14\u503C"
    ].includes(key || source)) {
      const labelKey = Object.hasOwn(english, values[0] || "") ? values[0] : reverse.get(values[0]);
      if (labelKey)
        values[0] = language === "en" ? english[labelKey] : labelKey;
    }
    return format(
      language === "en" ? english[key || source] ?? source : key || source,
      values
    );
  };
  return Object.assign(translate, { language });
}

// src/client/i18n.jsx
var import_react2 = __toESM(require("react"), 1);
var GalleryLocaleContext = (0, import_react2.createContext)(createGalleryText("zh"));
function GalleryLocale({ t, children }) {
  const language = normalizeLanguage(t?.("language.code"));
  const value = (0, import_react2.useMemo)(() => createGalleryText(language), [language]);
  return /* @__PURE__ */ import_react2.default.createElement(GalleryLocaleContext.Provider, { value }, children);
}
var useGalleryText = () => (0, import_react2.useContext)(GalleryLocaleContext);

// src/client/index.jsx
var import_react19 = __toESM(require("react"), 1);

// src/descriptors.mjs
var json = {
  mode: "strict",
  typeSymbol: "dsh-plugin-gallery#Json",
  create: () => ({ parse: (x) => x })
};
var string = (name) => ({
  name,
  wire: name,
  source: "json",
  codec: {
    mode: "strict",
    typeSymbol: "dsh-plugin-gallery#String",
    create: () => ({
      parse: (x) => {
        if (typeof x !== "string" || x.length > 8 * 1024 * 1024)
          throw new TypeError("Invalid Gallery argument");
        return x;
      }
    })
  }
});
var methods = {
  uiStatus: [],
  uiImportDirectory: ["payload"],
  uiImportResource: ["payload"],
  uiExtractWorkflowAgent: ["payload"],
  uiSkillCatalog: [],
  uiCheckMcp: ["payload"],
  uiPublishWorkflow: ["id"],
  uiList: ["payload"],
  uiGet: ["id"],
  uiCreate: ["payload"],
  uiUpdate: ["id", "payload"],
  uiDelete: ["id", "payload"],
  uiSetUsername: ["payload"],
  uiStorageSettings: [],
  uiTestStorage: ["payload"],
  uiConfigureStorage: ["payload"]
};
var DESCRIPTORS = Object.entries(methods).map(([method, names2]) => ({
  id: `dsh-plugin-gallery#gallery/${method}`,
  service: "gallery",
  namespace: "gallery",
  method,
  invocation: { kind: "direct" },
  parameters: names2.map(string),
  result: json
}));
var REMOTE = {
  package: "dsh-plugin-gallery",
  descriptors: DESCRIPTORS
};

// src/client/styles.css
var styles_default = `.gal {
  --g-bg: #ffffff;
  --g-card: #ffffff;
  --g-soft: #f5f6f7;
  --g-hover: #f0f2f4;
  --g-ink: #20242b;
  --g-muted: #606873;
  --g-line: #dfe3e8;
  --g-control: #9da5af;
  --g-accent: #20242b;
  --g-on-accent: #ffffff;
  --g-ring: #3568c5;
  --g-error: #a12622;
  --g-error-bg: #fff4f2;
  --g-success: #245c3b;
  --g-success-bg: #f0f8f2;
  --g-overlay: #10151c66;
  box-sizing: border-box;
  width: 100%;
  min-height: 100%;
  overflow: auto;
  background: var(--g-bg);
  color: var(--g-ink);
  padding: 32px clamp(16px, 4vw, 48px);
  font:
    14px/1.6 -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    "PingFang SC",
    "Microsoft YaHei",
    sans-serif;
  color-scheme: light;
}
.gal *,
.gal *::before,
.gal *::after {
  box-sizing: border-box;
}
.gal h1,
.gal h2,
.gal h3,
.gal p {
  margin: 0;
}
.gal h1 {
  font-size: 24px;
  line-height: 1.4;
  font-weight: 600;
}
.gal h2 {
  font-size: 20px;
  line-height: 1.5;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.gal h3 {
  font-size: 15px;
  line-height: 1.5;
  font-weight: 600;
}
.gal button,
.gal input,
.gal textarea,
.gal select {
  font: inherit;
}
.gal button,
.gal .gal-upload {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 38px;
  padding: 7px 14px;
  border: 1px solid var(--g-control);
  border-radius: 5px;
  background: var(--g-card);
  color: var(--g-ink);
  cursor: pointer;
  transition:
    background-color 150ms,
    border-color 150ms;
  touch-action: manipulation;
}
.gal button:hover:not(:disabled),
.gal .gal-upload:hover {
  background: var(--g-hover);
}
.gal button:active:not(:disabled) {
  background: var(--g-line);
}
.gal button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.gal :is(button, input, textarea, select, summary):focus-visible,
.gal .gal-upload:focus-within {
  outline: 2px solid var(--g-ring);
  outline-offset: 3px;
}
.gal button.gal-primary {
  background: var(--g-accent);
  color: var(--g-on-accent);
  border-color: var(--g-accent);
}
.gal button.gal-primary:hover:not(:disabled) {
  background: var(--g-muted);
  border-color: var(--g-muted);
}
.gal input,
.gal textarea,
.gal select {
  width: 100%;
  min-width: 0;
  padding: 9px 12px;
  color: var(--g-ink);
  background: var(--g-card);
  border: 1px solid var(--g-control);
  border-radius: 5px;
}
.gal input::placeholder,
.gal textarea::placeholder {
  color: var(--g-muted);
  opacity: 1;
}
.gal textarea {
  resize: vertical;
}
.gal label {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0 0 20px;
  font-weight: 500;
}
.gal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  margin-bottom: 28px;
}
.gal-header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.gal-header-actions > button:first-child {
  color: var(--g-muted);
}
.gal-header-actions .gal-primary {
  flex-shrink: 0;
}
.gal-theme-picker { position: relative; }
.gal-theme-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 80;
  width: 224px;
  padding: 6px;
  border: 1px solid var(--g-line);
  border-radius: 12px;
  background: var(--g-card);
  box-shadow: 0 14px 38px #0000002b;
}
.gal .gal-theme-menu button {
  display: flex;
  width: 100%;
  justify-content: flex-start;
  min-height: 52px;
  padding: 6px 8px;
  border: 0;
  border-radius: 8px;
  text-align: left;
}
.gal-theme-menu button > span:nth-child(2) { flex: 1; display: grid; gap: 0; }
.gal-theme-menu strong { font-size: 13px; font-weight: 600; }
.gal-theme-menu small { color: var(--g-muted); font-size: 11px; }
.gal-theme-swatch { width: 30px; height: 30px; border: 1px solid var(--g-line); border-radius: 7px; flex: 0 0 auto; }
.gal-theme-swatch.system { background: linear-gradient(135deg, #f5f6f7 50%, #25292f 50%); }
.gal-theme-swatch.atelier { background: linear-gradient(135deg, #0d1b17 60%, #c5a773 60%); }
.gal-theme-swatch.paper { background: linear-gradient(135deg, #f8f4e9 60%, #ad6549 60%); }
.gal-theme-swatch.neon { background: linear-gradient(135deg, #27134b 35%, #c845e2 65%, #36d5b8); }
.gal-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  border-bottom: 1px solid var(--g-line);
  padding-bottom: 16px;
}
.gal-filters {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
.gal-filters button {
  border-color: transparent;
  color: var(--g-muted);
  padding: 7px 12px;
}
.gal-filters button.active {
  color: var(--g-ink);
  background: var(--g-soft);
  font-weight: 600;
  box-shadow: inset 0 -2px var(--g-ink);
}
.gal input.gal-search {
  max-width: 280px;
}
.gal-list-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  color: var(--g-muted);
  font-size: 13px;
}
.gal-list-heading strong {
  margin-left: 6px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.gal-list-heading button {
  border-color: transparent;
  min-height: 32px;
  padding: 4px 10px;
  color: var(--g-muted);
}
.gal-resource-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 270px), 1fr));
  gap: 20px;
}
.gal button.gal-resource-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 0;
  text-align: left;
  border: 1px solid var(--g-line);
  border-radius: 12px;
  overflow: hidden;
  align-items: stretch;
  justify-content: flex-start;
  min-width: 0;
}
.gal-resource-type {
  font-size: 13px;
  font-weight: 500;
  color: var(--g-muted);
}
.gal-resource-content {
  min-width: 0;
  padding: 18px 18px 0;
}
.gal-resource-content h3 {
  overflow-wrap: anywhere;
  font-size: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.gal-resource-content p {
  color: var(--g-muted);
  margin-top: 6px;
  font-size: 13px;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.gal-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 12px 0;
}
.gal-tags span {
  font-size: 12px;
  line-height: 1.5;
  border: 1px solid var(--g-line);
  border-radius: 3px;
  padding: 2px 7px;
  color: var(--g-muted);
  overflow-wrap: anywhere;
}
.gal-resource-card .gal-tags {
  margin: 12px 0 18px;
  padding: 0 18px;
  min-height: 24px;
}
.gal-resource-card footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding: 12px 18px;
  border-top: 1px solid var(--g-line);
  color: var(--g-muted);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.gal-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 300px;
  padding: 40px 16px;
  text-align: center;
  color: var(--g-muted);
}
.gal-empty h3 {
  color: var(--g-ink);
}
.gal-empty .gal-primary {
  margin-top: 8px;
}
.gal-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 24px 0;
  color: var(--g-muted);
}
.gal-alert,
.gal-notice {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 14px;
  border: 1px solid currentColor;
  border-radius: 4px;
  margin-bottom: 20px;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  position: relative;
  z-index: 40;
}
.gal-alert {
  color: var(--g-error);
  background: var(--g-error-bg);
}
.gal-notice {
  position: fixed;
  top: max(20px, env(safe-area-inset-top));
  right: max(20px, env(safe-area-inset-right));
  z-index: 100;
  max-width: min(360px, calc(100vw - 32px));
  margin: 0;
  gap: 10px;
  padding: 10px 12px;
  border-color: var(--g-line);
  border-radius: 10px;
  color: var(--g-success);
  background: var(--g-success-bg);
  box-shadow: 0 4px 18px #00000012;
}
.gal-notice > span {
  flex: 1;
}
@media (max-width: 600px) {
  .gal-notice {
    top: max(12px, env(safe-area-inset-top));
    right: max(16px, env(safe-area-inset-right));
  }
}
.gal-alert button,
.gal-notice button {
  min-height: 28px;
  min-width: 28px;
  padding: 0;
  border-color: transparent;
  color: inherit;
  background: transparent;
  flex-shrink: 0;
}
.gal-overlay {
  position: fixed;
  inset: 0;
  z-index: 30;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--g-overlay);
}
.gal-confirm-overlay {
  z-index: 60;
}
.gal-dialog {
  display: flex;
  flex-direction: column;
  width: min(880px, 100%);
  max-height: calc(100dvh - 48px);
  border: 1px solid var(--g-control);
  border-radius: 6px;
  background: var(--g-card);
  overflow: hidden;
}
.gal-dialog-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  padding: 24px;
  border-bottom: 1px solid var(--g-line);
  flex-shrink: 0;
}
.gal-dialog-head > div {
  min-width: 0;
}
.gal-dialog-head p {
  font-size: 13px;
  color: var(--g-muted);
  margin-top: 6px;
}
.gal-dialog-head > button {
  border-color: transparent;
  min-width: 36px;
  min-height: 36px;
  padding: 0;
  font-size: 24px;
  line-height: 1;
  flex-shrink: 0;
}
.gal-dialog-body {
  padding: 24px;
  overflow: auto;
  min-height: 0;
}
.gal-dialog-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid var(--g-line);
  flex-shrink: 0;
}
.gal-dialog-footer > .gal-local {
  margin-right: auto;
  color: var(--g-muted);
  font-size: 13px;
}
.gal-pill {
  display: inline-block;
  font-size: 12px;
  color: var(--g-muted);
  margin-bottom: 8px;
}
.gal-detail-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  padding: 16px 24px;
  border-bottom: 1px solid var(--g-line);
  flex-shrink: 0;
}
.gal-description {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.gal-file {
  border: 1px solid var(--g-line);
  border-radius: 4px;
  margin: 16px 0 0;
  overflow: hidden;
}
.gal summary {
  cursor: pointer;
  padding: 12px;
  overflow-wrap: anywhere;
}
.gal-file summary span {
  float: right;
  color: var(--g-muted);
  font-size: 12px;
  margin-left: 12px;
}
.gal pre {
  font:
    13px/1.8 ui-monospace,
    SFMono-Regular,
    Consolas,
    monospace;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  background: var(--g-soft);
  padding: 16px;
  border-top: 1px solid var(--g-line);
  margin: 0;
  max-height: 380px;
  overflow: auto;
}
.gal-file > p {
  padding: 16px;
}
.gal-form-row {
  display: flex;
  gap: 20px;
}
.gal-form-row > label {
  flex: 1;
  min-width: 0;
}
.gal-form-row > label.gal-grow {
  flex: 3;
}
.gal-file-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin: 24px 0 12px;
}
.gal-file-toolbar small {
  font-size: 12px;
  color: var(--g-muted);
  margin-left: 8px;
  font-weight: 400;
}
.gal-file-toolbar > div {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.gal label.gal-upload {
  margin: 0;
  font-weight: 400;
  position: relative;
}
.gal-upload input {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  opacity: 0;
  overflow: hidden;
}
.gal-add-file {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}
.gal-add-file button {
  white-space: nowrap;
}
.gal-file-editor {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  min-height: 300px;
  border: 1px solid var(--g-control);
  border-radius: 4px;
  overflow: hidden;
}
.gal-file-editor nav {
  background: var(--g-soft);
  border-right: 1px solid var(--g-line);
  padding: 8px;
  max-height: 420px;
  overflow: auto;
}
.gal-file-editor nav button {
  width: 100%;
  justify-content: flex-start;
  text-align: left;
  border-color: transparent;
  background: transparent;
  border-radius: 3px;
  font-size: 13px;
  overflow-wrap: anywhere;
}
.gal-file-editor nav button.active {
  color: var(--g-ink);
  background: var(--g-line);
  font-weight: 600;
}
.gal-file-editor nav p,
.gal-code-placeholder {
  padding: 16px;
  color: var(--g-muted);
  font-size: 13px;
}
.gal-file-editor > div {
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.gal-code-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--g-line);
}
.gal-code-head span {
  font:
    13px/1.5 ui-monospace,
    monospace;
  overflow-wrap: anywhere;
}
.gal-code-head button {
  color: var(--g-error);
  border-color: transparent;
  padding: 4px 8px;
  flex-shrink: 0;
}
.gal-file-editor textarea {
  flex: 1;
  min-height: 280px;
  font:
    13px/1.8 ui-monospace,
    SFMono-Regular,
    Consolas,
    monospace;
  border: 0;
  border-radius: 0;
  tab-size: 2;
}
.gal-file-editor textarea:focus-visible {
  outline-offset: -3px;
}
.gal-advanced {
  margin-top: 24px;
  border-top: 1px solid var(--g-line);
}
.gal-advanced summary {
  padding: 16px 0;
  color: var(--g-muted);
}
.gal-advanced textarea,
.gal-reference textarea {
  font:
    13px/1.7 ui-monospace,
    Consolas,
    monospace;
}
.gal-reference textarea {
  resize: vertical;
}
.gal-error {
  color: var(--g-error);
  margin: 12px 0;
}
.gal-small {
  max-width: 440px;
}
.gal-storage {
  max-width: 600px;
}
.gal-storage-providers {
  margin-bottom: 24px;
}
.gal-storage-providers > :is(div, button) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--g-line);
}
.gal-storage-providers strong {
  font-weight: 500;
}
.gal-storage-providers span,
.gal-storage-providers > :is(div, button):not(.active) {
  color: var(--g-muted);
}
.gal-storage .gal-dialog-body > p {
  color: var(--g-muted);
  font-size: 13px;
  margin: 0 0 24px;
}
.gal-storage .gal-dialog-body > p[role="alert"] {
  color: var(--g-error);
  margin: 16px 0 0;
}
.gal-storage .gal-dialog-body > p[role="status"] {
  color: var(--g-success);
  margin: 16px 0 0;
}
@media (prefers-color-scheme: dark) {
  .gal[data-theme="system"] {
    --g-bg: #181a1e;
    --g-card: #1e2126;
    --g-soft: #25292f;
    --g-hover: #2c3139;
    --g-ink: #edf0f4;
    --g-muted: #adb5c0;
    --g-line: #383f49;
    --g-control: #737e8d;
    --g-accent: #edf0f4;
    --g-on-accent: #181a1e;
    --g-ring: #8bb4ff;
    --g-error: #ffb5ae;
    --g-error-bg: #382422;
    --g-success: #a7dbb7;
    --g-success-bg: #203329;
    --g-overlay: #00000099;
    color-scheme: dark;
  }
}
@media (max-width: 900px) {
  .gal-header {
    flex-wrap: wrap;
  }
  .gal-header-actions {
    flex-wrap: wrap;
  }
  .gal-toolbar {
    flex-wrap: wrap;
    gap: 16px;
  }
  .gal input.gal-search {
    max-width: none;
  }
}
@media (max-width: 600px) {
  .gal {
    padding: 24px 16px;
    font-size: 14px;
  }
  .gal-header {
    gap: 16px;
    margin-bottom: 24px;
  }
  .gal-header-actions {
    width: auto;
    justify-content: flex-end;
    gap: 8px;
  }
  .gal-filters {
    width: 100%;
    gap: 0;
  }
  .gal-filters button {
    flex: 1;
    min-height: 44px;
    padding: 7px 5px;
  }
  .gal input,
  .gal textarea,
  .gal select {
    font-size: 16px;
  }
  .gal-overlay {
    padding: 12px;
  }
  .gal-dialog {
    max-height: calc(100dvh - 24px);
  }
  .gal-dialog-head,
  .gal-dialog-body {
    padding: 20px;
  }
  .gal-dialog-footer {
    padding: 16px 20px;
    gap: 8px;
  }
  .gal-dialog-footer > .gal-local {
    width: 100%;
  }
  .gal-detail-actions {
    padding: 12px 20px;
  }
  .gal-form-row {
    flex-wrap: wrap;
    gap: 0;
  }
  .gal-form-row > label,
  .gal-form-row > label.gal-grow {
    flex: 1 1 100%;
    width: 100%;
  }
  .gal-file-editor {
    grid-template-columns: 1fr;
  }
  .gal-file-editor nav {
    max-height: 140px;
    border-right: 0;
    border-bottom: 1px solid var(--g-line);
  }
  .gal-file-editor textarea {
    font-size: 16px;
  }
  .gal-file-toolbar > div {
    width: 100%;
  }
  .gal-add-file {
    flex-wrap: wrap;
  }
  .gal-add-file input {
    flex: 1 1 180px;
  }
  .gal-code-head {
    flex-wrap: wrap;
  }
}
@media (prefers-reduced-motion: reduce) {
  .gal *,
  .gal *::before,
  .gal *::after {
    transition: none !important;
    animation: none !important;
    scroll-behavior: auto !important;
  }
}

.gal svg {
  flex-shrink: 0;
  vertical-align: middle;
}
.gal h1 {
  display: flex;
  align-items: center;
  gap: 12px;
}
.gal button.gal-icon-button {
  width: 38px;
  min-width: 38px;
  height: 38px;
  padding: 0;
  border-color: var(--g-line);
  border-radius: 8px;
}
.gal .gal-search-wrap {
  position: relative;
  width: 280px;
  max-width: 100%;
}
.gal-search-wrap > svg {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--g-muted);
  pointer-events: none;
}
.gal input.gal-search {
  padding-left: 38px;
  border-color: var(--g-line);
  border-radius: 8px;
}
.gal-filters button {
  border-radius: 7px;
}
.gal-filters button.active {
  box-shadow: none;
  border-color: var(--g-line);
}
.gal button.gal-resource-card:hover:not(:disabled) {
  background: var(--g-card);
  border-color: var(--g-control);
}
.gal-resource-visual {
  display: block;
  position: relative;
  height: 132px;
  width: 100%;
  background: var(--g-soft);
  color: var(--g-muted);
  border-bottom: 1px solid var(--g-line);
}
.gal-resource-visual.skill {
  --visual-ink: #386a54;
  --visual-bg: #eef5f0;
}
.gal-resource-visual.agent {
  --visual-ink: #6552a0;
  --visual-bg: #f2eff9;
}
.gal-resource-visual.mcp {
  --visual-ink: #366c92;
  --visual-bg: #edf4f9;
}
.gal-resource-visual.workflow {
  --visual-ink: #936424;
  --visual-bg: #faf4e9;
}
.gal-resource-visual {
  color: var(--visual-ink);
  background: var(--visual-bg);
}
.gal-resource-drawing {
  position: absolute;
  width: 240px;
  height: 100px;
  left: 50%;
  top: 24px;
  transform: translateX(-50%);
}
.gal-visual-type {
  position: absolute;
  top: 12px;
  left: 14px;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 500;
}
.gal-card-arrow {
  position: absolute;
  right: 14px;
  top: 13px;
}
.gal-resource-card footer > span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.gal-tags span {
  background: var(--g-soft);
  border-color: transparent;
  border-radius: 4px;
}
.gal-detail-actions button {
  border-color: var(--g-line);
}
.gal-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
@media (prefers-color-scheme: dark) {
  .gal[data-theme="system"] .gal-resource-visual.skill {
    --visual-ink: #9dcbb0;
    --visual-bg: #24382e;
  }
  .gal[data-theme="system"] .gal-resource-visual.agent {
    --visual-ink: #b6a7e0;
    --visual-bg: #302b42;
  }
  .gal[data-theme="system"] .gal-resource-visual.mcp {
    --visual-ink: #9bbfdd;
    --visual-bg: #253442;
  }
  .gal[data-theme="system"] .gal-resource-visual.workflow {
    --visual-ink: #d8bb83;
    --visual-bg: #3d3425;
  }
}
@media (max-width: 900px) {
  .gal .gal-search-wrap {
    width: 100%;
  }
}
@media (max-width: 600px) {
  .gal-header {
    flex-wrap: nowrap;
    gap: 12px;
  }
  .gal-header-actions {
    flex-shrink: 0;
  }
  .gal-header h1 {
    font-size: 21px;
    gap: 8px;
  }
  .gal-filters button {
    flex-direction: column;
    gap: 5px;
    font-size: 12px;
    padding: 8px 4px;
  }
  .gal-resource-grid {
    gap: 16px;
  }
  .gal-resource-visual {
    height: 140px;
  }
}
.gal-empty > svg {
  width: 56px;
  height: 56px;
  padding: 14px;
  border-radius: 12px;
  background: var(--g-soft);
}
.gal-list-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.gal-list-actions button.gal-primary {
  min-height: 38px;
  color: var(--g-on-accent);
}
.gal-type-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  margin-bottom: 20px;
  font-weight: 500;
}
.gal-editor-type {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
}
@media (max-width: 600px) {
  .gal-type-field {
    flex: 1 1 100%;
  }
}

/* Skill folder creation */
.gal-skill-wizard {
  width: min(1200px, 100%);
  height: min(860px, calc(100dvh - 48px));
}
.gal-skill-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: 16px 24px;
  gap: 8px;
  border-bottom: 1px solid var(--g-line);
}
.gal-skill-steps button {
  border: 0;
  background: var(--g-soft);
  justify-content: flex-start;
}
.gal-skill-steps button[aria-current="step"] {
  background: var(--g-accent);
  color: var(--g-on-accent);
}
.gal-skill-steps button span {
  border: 1px solid currentColor;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.gal-skill-layout {
  flex: 1;
  align-content: start;
  scrollbar-gutter: stable;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: 24px;
}
.gal-skill-layout main {
  min-width: 0;
}
.gal-skill-fields {
  display: grid;
  gap: 16px;
  margin-top: 16px;
  min-width: 0;
}
.gal-skill-fields > p,
.gal-skill-folder p {
  color: var(--g-muted);
}
.gal-skill-fields fieldset,
fieldset.gal-skill-fields {
  border: 1px solid var(--g-line);
  padding: 16px;
}
.gal-skill-code {
  min-height: 300px;
  font-family: monospace !important;
}
.gal-skill-preview {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  background: var(--g-soft);
  padding: 16px;
  max-height: 360px;
  overflow: auto;
}
.gal-skill-preview h2,
.gal-skill-preview h3 {
  margin: 12px 0;
}
.gal-skill-tree {
  align-self: start;
  background: var(--g-soft);
  padding: 16px;
  border-radius: 8px;
  overflow-wrap: anywhere;
}
.gal-skill-tree summary {
  cursor: pointer;
  margin-bottom: 16px;
}
.gal-skill-tree svg {
  vertical-align: middle;
  flex-shrink: 0;
}
.gal-skill-tree > div {
  margin: 12px 0 0 10px;
}
.gal-skill-leaf {
  margin: 8px 0 0 12px;
}
.gal-skill-folders {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.gal-skill-folder {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  border: 1px dashed var(--g-control);
  padding: 14px;
  border-radius: 8px;
}
.gal-skill-folder code {
  font-size: 12px;
}
.gal-skill-folder p {
  flex: 1;
}
.gal-skill-folder .gal-upload {
  position: relative;
}
.gal-skill-filelist > div {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}
.gal-skill-filelist > div > button:first-child {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
  text-align: left;
}
.gal-skill-summary {
  display: grid;
  justify-items: start;
  gap: 12px;
  padding: 20px;
  background: var(--g-soft);
  border-radius: 8px;
}
.gal-skill-ok {
  color: var(--g-success) !important;
}
.gal-skill-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  border-top: 1px solid var(--g-line);
}
@media (max-width: 700px) {
  .gal-skill-layout {
    grid-template-columns: 1fr;
  }
  .gal-skill-steps {
    padding: 12px;
    gap: 4px;
  }
  .gal-skill-steps button {
    flex-direction: column;
    padding: 8px 2px;
    font-size: 12px;
  }
  .gal-skill-folders {
    grid-template-columns: 1fr;
  }
  .gal-skill-folder {
    display: grid;
    grid-template-columns: auto 1fr;
  }
  .gal-skill-footer {
    padding: 12px;
  }
}
.gal .gal-skill-steps button[aria-current="step"],
.gal .gal-skill-steps button[aria-current="step"]:hover {
  background: var(--g-accent);
  color: var(--g-on-accent);
}
.gal-skill-steps,
.gal-skill-footer {
  flex-shrink: 0;
}

.gal-skill-footer > .gal-primary {
  width: 168px;
  height: 42px;
  flex: 0 0 168px;
  justify-content: center;
  white-space: nowrap;
}
.gal-skill-attachments {
  display: grid;
  grid-template-columns: minmax(180px, 1fr) minmax(0, 2fr);
  align-items: start;
  gap: 16px;
}
.gal-skill-attachments > fieldset.gal-skill-fields {
  margin: 0;
}
.gal-skill-attachments textarea {
  min-height: 240px;
  font-family: monospace;
}
@media (max-width: 900px) {
  .gal-skill-attachments {
    grid-template-columns: 1fr;
  }
}

.gal-usage-total {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px !important;
}
.gal-resource-card footer {
  flex-wrap: wrap;
}

.gal-card-creator {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--g-muted);
  padding: 0 18px;
  overflow-wrap: anywhere;
}
.gal button.gal-delete {
  color: var(--g-error);
}
.gal-username-setting {
  margin: 20px 0 12px;
}

/* Four category charts, ordered by cumulative calls. */
.gal-leaderboards {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  align-items: start;
}
.gal-board {
  --rank-color: #32715a;
  --rank-tint: #edf6f0;
  border: 1px solid var(--g-line);
  border-top: 3px solid var(--rank-color);
  border-radius: 12px;
  background: var(--g-card);
  overflow: hidden;
  min-width: 0;
}
.gal-board.agent {
  --rank-color: #7753ac;
  --rank-tint: #f3effa;
}
.gal-board.mcp {
  --rank-color: #247d87;
  --rank-tint: #edf7f8;
}
.gal-board.workflow {
  --rank-color: #a3742b;
  --rank-tint: #faf4e8;
}
.gal-board-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 22px 16px;
  background: var(--rank-tint);
}
.gal-board-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--rank-color);
  border-radius: 12px;
  color: var(--rank-color);
  flex-shrink: 0;
}
.gal-board-head h2 {
  font-size: 19px;
  letter-spacing: -0.4px;
}
.gal-board-head div > span {
  color: var(--g-muted);
  font-size: 12px;
}
.gal-board-top {
  margin-left: auto;
  writing-mode: vertical-rl;
  font-size: 10px;
  letter-spacing: 2px;
  color: var(--rank-color);
  font-weight: 700;
}
.gal-board-columns {
  display: flex;
  justify-content: space-between;
  padding: 14px 16px 8px;
  color: var(--g-muted);
  font-size: 11px;
}
.gal-board-list {
  list-style: none;
  margin: 0;
  padding: 0 8px 12px;
}
.gal .gal-rank-row {
  display: flex;
  align-items: center;
  width: 100%;
  gap: 10px;
  padding: 15px 8px;
  min-height: 80px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  text-align: left;
}
.gal .gal-rank-row:hover {
  background: var(--rank-tint);
}
.gal-rank-number {
  width: 25px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--g-muted);
  font-size: 17px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.gal .rank-1 {
  background: var(--rank-tint);
  margin: 4px 0;
  min-height: 104px;
}
.rank-1 .gal-rank-number {
  color: var(--rank-color);
  font-size: 24px;
}
.rank-2 .gal-rank-number,
.rank-3 .gal-rank-number {
  color: var(--rank-color);
}
.gal-rank-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.gal-rank-info > strong {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.45;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.rank-1 .gal-rank-info > strong {
  font-size: 16px;
}
.gal-rank-author {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--g-muted);
  overflow-wrap: anywhere;
}
.gal-rank-count {
  font-size: 16px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.5px;
  flex-shrink: 0;
}
.rank-1 .gal-rank-count {
  color: var(--rank-color);
  font-size: 20px;
}
.gal-rank-track {
  display: block;
  height: 3px;
  background: var(--g-line);
  border-radius: 3px;
  overflow: hidden;
  margin-top: 3px;
}
.gal-rank-track > span {
  display: block;
  height: 100%;
  background: var(--rank-color);
  border-radius: 3px;
}
.gal .gal-board-more {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  border: 0;
  border-top: 1px solid var(--g-line);
  border-radius: 0;
  padding: 14px 18px;
  color: var(--rank-color);
  background: transparent;
  min-height: 48px;
}
.gal-board-empty {
  min-height: 220px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  color: var(--g-muted);
}
.gal-board-empty svg {
  color: var(--rank-color);
}
@media (max-width: 1100px) {
  .gal-leaderboards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 560px) {
  .gal-leaderboards {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
  .gal-board-head {
    padding: 18px;
  }
}
@media (prefers-color-scheme: dark) {
  .gal[data-theme="system"] .gal-board {
    --rank-color: #8fc7aa;
    --rank-tint: #20382d;
  }
  .gal[data-theme="system"] .gal-board.agent {
    --rank-color: #b9a0e4;
    --rank-tint: #30273e;
  }
  .gal[data-theme="system"] .gal-board.mcp {
    --rank-color: #87c9d0;
    --rank-tint: #20353a;
  }
  .gal[data-theme="system"] .gal-board.workflow {
    --rank-color: #dfbc7d;
    --rank-tint: #3b3121;
  }
}

.gal-toast-host .gal-notice {
  position: absolute;
  pointer-events: auto;
}

.gal-mcp-transport {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.gal .gal-mcp-transport button[aria-pressed="true"] {
  border-color: var(--g-accent);
  background: var(--g-soft);
}
.gal-mcp-result {
  padding: 16px;
  border: 1px solid var(--g-line);
  border-radius: 8px;
  max-height: 300px;
  overflow: auto;
}
.gal-mcp-result > p {
  display: flex;
  gap: 8px;
  align-items: baseline;
  padding: 8px 0;
  border-bottom: 1px solid var(--g-line);
}
.gal-mcp-result > p span {
  color: var(--g-muted);
  min-width: 0;
  overflow-wrap: anywhere;
}
.gal-workflow-card { display: grid; gap: 10px; padding: 14px; margin: 10px 0; border: 1px solid var(--gal-border, #ddd); border-radius: 12px; }
.gal-workflow-card > button { justify-self: end; }
.gal-workflow-card select[multiple] { min-height: 76px; }

/* Optional Gallery-only themes. Layout, content and controls remain shared. */
.gal[data-theme="atelier"] {
  --g-bg: #0e1b17;
  --g-card: #172720;
  --g-soft: #20352a;
  --g-hover: #2a4134;
  --g-ink: #f2eadb;
  --g-muted: #b6c2b5;
  --g-line: #405a4b;
  --g-control: #809687;
  --g-accent: #c9ac78;
  --g-on-accent: #132019;
  --g-ring: #e8c68a;
  --g-error: #ffc1ae;
  --g-error-bg: #402823;
  --g-success: #b5dbb9;
  --g-success-bg: #20402d;
  --g-overlay: #050d0ab8;
  color-scheme: dark;
  background-image: radial-gradient(circle at 95% 0, #28423366, transparent 38%);
}
.gal[data-theme="paper"] {
  --g-bg: #f8f4eb;
  --g-card: #fffdf8;
  --g-soft: #eee7d9;
  --g-hover: #e8dfcf;
  --g-ink: #292e28;
  --g-muted: #68655e;
  --g-line: #d6cabb;
  --g-control: #a59783;
  --g-accent: #77523c;
  --g-on-accent: #fffdf8;
  --g-ring: #9b6849;
  --g-error: #a4382f;
  --g-error-bg: #fbebe3;
  --g-success: #386b49;
  --g-success-bg: #e8f1e4;
  --g-overlay: #2f271f7a;
  color-scheme: light;
  background-image: radial-gradient(circle at 100% 0, #e8dcc98a, transparent 42%);
}
.gal[data-theme="atelier"] .gal-header,
.gal[data-theme="paper"] .gal-header { border-bottom: 1px solid var(--g-line); padding-bottom: 22px; }
.gal[data-theme="atelier"] .gal-header h1 { color: #f3e4c6; letter-spacing: .02em; }
.gal[data-theme="atelier"] .gal-board,
.gal[data-theme="atelier"] button.gal-resource-card { box-shadow: 0 16px 36px #00000030; }
.gal[data-theme="paper"] .gal-board,
.gal[data-theme="paper"] button.gal-resource-card { box-shadow: 0 10px 30px #5a483012; }
.gal[data-theme="atelier"] .gal-board { --rank-color: #d9bb82; --rank-tint: #24382a; }
.gal[data-theme="atelier"] .gal-board.agent { --rank-color: #c7c4a6; --rank-tint: #2d392c; }
.gal[data-theme="atelier"] .gal-board.mcp { --rank-color: #99bfad; --rank-tint: #213b35; }
.gal[data-theme="atelier"] .gal-board.workflow { --rank-color: #c9a976; --rank-tint: #383225; }
.gal[data-theme="paper"] .gal-board { --rank-color: #697c5f; --rank-tint: #edf1e6; }
.gal[data-theme="paper"] .gal-board.agent { --rank-color: #946f78; --rank-tint: #f4e9e9; }
.gal[data-theme="paper"] .gal-board.mcp { --rank-color: #527a80; --rank-tint: #e9f1f0; }
.gal[data-theme="paper"] .gal-board.workflow { --rank-color: #a5784f; --rank-tint: #f4ecdf; }
.gal[data-theme="atelier"] .gal-resource-visual.skill { --visual-ink: #d8bb82; --visual-bg: #27392c; }
.gal[data-theme="atelier"] .gal-resource-visual.agent { --visual-ink: #c7c4a6; --visual-bg: #303b2e; }
.gal[data-theme="atelier"] .gal-resource-visual.mcp { --visual-ink: #99bfad; --visual-bg: #213a34; }
.gal[data-theme="atelier"] .gal-resource-visual.workflow { --visual-ink: #c9a976; --visual-bg: #3a3328; }
.gal[data-theme="paper"] .gal-resource-visual.skill { --visual-ink: #697c5f; --visual-bg: #e9eee4; }
.gal[data-theme="paper"] .gal-resource-visual.agent { --visual-ink: #946f78; --visual-bg: #f1e6e7; }
.gal[data-theme="paper"] .gal-resource-visual.mcp { --visual-ink: #527a80; --visual-bg: #e6f0ef; }
.gal[data-theme="paper"] .gal-resource-visual.workflow { --visual-ink: #a5784f; --visual-bg: #f2e9dd; }

/* Neon Glass changes the page composition as well as its palette. */
.gal[data-theme="neon"] {
  --g-bg: #0d0a1c;
  --g-card: #201533;
  --g-soft: #2b1b43;
  --g-hover: #382452;
  --g-ink: #fbf3ff;
  --g-muted: #c4b3d5;
  --g-line: #65477d;
  --g-control: #9a75b2;
  --g-accent: #e981ef;
  --g-on-accent: #21102f;
  --g-ring: #80efd6;
  --g-error: #ffb7c3;
  --g-error-bg: #452038;
  --g-success: #9cf1d7;
  --g-success-bg: #153f3a;
  --g-overlay: #090617c9;
  color-scheme: dark;
  background-color: var(--g-bg);
  background-image: radial-gradient(circle at 80% 0%, #57197b67 0, transparent 34%), radial-gradient(circle at 8% 72%, #164e5959 0, transparent 38%);
  background-attachment: fixed;
}
.gal[data-theme="neon"] .gal-header {
  position: relative;
  z-index: 3;
  min-height: 170px;
  padding: 26px 30px;
  align-items: flex-start;
  overflow: visible;
  border: 1px solid #9562b08c;
  border-radius: 22px;
  background: radial-gradient(circle at 70% 40%, #7832a173, transparent 30%), linear-gradient(110deg, #341b54e6, #18122ede 58%, #172b39d9);
  box-shadow: inset 0 1px #f6d8ff4d, 0 16px 50px #05020b80;
  isolation: isolate;
}
.gal[data-theme="neon"] .gal-header::after {
  content: '';
  position: absolute;
  z-index: -1;
  width: 116px;
  height: 116px;
  left: min(57%, 650px);
  top: 25px;
  border: 2px solid #ac93ffb3;
  border-radius: 27px;
  transform: rotate(-25deg);
  box-shadow: 0 0 34px #b94affb0, inset 0 0 28px #9a4aff87, 0 0 0 13px #ab79ff1a;
  pointer-events: none;
}
.gal[data-theme="neon"] .gal-header h1 {
  font-size: clamp(36px, 5vw, 58px);
  font-weight: 750;
  letter-spacing: -.045em;
  text-shadow: 0 0 26px #f076ff8a;
}
.gal[data-theme="neon"] .gal-header h1 svg { width: 40px; height: 40px; filter: drop-shadow(0 0 12px #d868ff); }
.gal[data-theme="neon"] .gal-header-actions { position: relative; z-index: 2; }
.gal[data-theme="neon"] .gal-theme-menu { background: #241839f2; backdrop-filter: blur(20px); }
.gal[data-theme="neon"] .gal-toolbar { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; border: 0; }
.gal[data-theme="neon"] .gal-filters { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }
.gal[data-theme="neon"] .gal-filters button {
  min-height: 72px;
  border: 1px solid #765697a8;
  border-radius: 16px;
  background: #35254b96;
  box-shadow: inset 0 1px #ffffff25;
  color: var(--g-ink);
  font-size: 15px;
  font-weight: 600;
  backdrop-filter: blur(14px);
}
.gal[data-theme="neon"] .gal-filters button svg { width: 26px; height: 26px; color: #c590f4; }
.gal[data-theme="neon"] .gal-filters button.active {
  border-color: #ef9afa;
  background: linear-gradient(130deg, #8b3cbd, #602fa3 70%, #383c79);
  box-shadow: 0 0 24px #ba4ae477, inset 0 1px #ffe6ff78;
}
.gal[data-theme="neon"] .gal-filters button.active svg { color: #fff1ff; }
.gal[data-theme="neon"] .gal-search-wrap { width: min(100%, 400px); }
.gal[data-theme="neon"] input.gal-search { max-width: none; border-radius: 22px; border-color: #8766a9; background: #1b1430bd; backdrop-filter: blur(14px); }
.gal[data-theme="neon"] .gal-list-heading { padding: 12px 0 20px; font-size: 15px; color: #e8d6f5; }
.gal[data-theme="neon"] .gal-board {
  --rank-color: #d494fa; --rank-tint: #50276b80;
  border: 1px solid #9960b9a8;
  border-radius: 18px;
  background: linear-gradient(160deg, #3d2358bc, #1b1535d9 55%, #142835bb);
  box-shadow: inset 0 1px #ffffff2f, 0 14px 38px #0803138c;
  backdrop-filter: blur(18px);
}
.gal[data-theme="neon"] .gal-board.agent { --rank-color: #ef95dc; --rank-tint: #642b5c80; }
.gal[data-theme="neon"] .gal-board.mcp { --rank-color: #75ebd4; --rank-tint: #1b655f80; }
.gal[data-theme="neon"] .gal-board.workflow { --rank-color: #b69aff; --rank-tint: #45358a80; }
.gal[data-theme="neon"] .gal-board-head { min-height: 94px; background: linear-gradient(110deg, var(--rank-tint), transparent); }
.gal[data-theme="neon"] .gal-board-icon { border-radius: 14px; box-shadow: 0 0 20px var(--rank-tint); }
.gal[data-theme="neon"] .gal-board-head h2 { font-size: 21px; }
.gal[data-theme="neon"] .rank-1 { border: 1px solid var(--rank-color); border-radius: 11px; box-shadow: inset 0 0 24px var(--rank-tint), 0 0 14px var(--rank-tint); }
.gal[data-theme="neon"] button.gal-resource-card {
  border-color: #8b62a9;
  border-radius: 18px;
  background: #251a3ac9;
  box-shadow: inset 0 1px #ffffff33, 0 12px 32px #06030d91;
  backdrop-filter: blur(16px);
}
.gal[data-theme="neon"] button.gal-resource-card:hover:not(:disabled) { border-color: #dc9afb; background: #302047; box-shadow: 0 0 25px #a543ce63; }
.gal[data-theme="neon"] .gal-resource-visual.skill { --visual-ink: #d894fa; --visual-bg: #39204e; }
.gal[data-theme="neon"] .gal-resource-visual.agent { --visual-ink: #f0a1df; --visual-bg: #452043; }
.gal[data-theme="neon"] .gal-resource-visual.mcp { --visual-ink: #87f0d8; --visual-bg: #163b45; }
.gal[data-theme="neon"] .gal-resource-visual.workflow { --visual-ink: #bea8ff; --visual-bg: #292456; }
.gal[data-theme="neon"] .gal-resource-visual { height: 158px; background-image: radial-gradient(circle at 50% 55%, currentColor 0, transparent 63%); background-blend-mode: soft-light; }
.gal[data-theme="neon"] .gal-resource-drawing { top: 33px; filter: drop-shadow(0 0 10px currentColor); }
.gal[data-theme="neon"] .gal-dialog { border: 1px solid #8f61ac; box-shadow: 0 24px 70px #030207e0, 0 0 35px #8a42b33b; }
@media (max-width: 800px) {
  .gal[data-theme="neon"] .gal-filters { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .gal[data-theme="neon"] .gal-header { min-height: 140px; }
  .gal[data-theme="neon"] .gal-header::after { width: 82px; height: 82px; left: 57%; }
}
@media (max-width: 520px) {
  .gal[data-theme="neon"] .gal-header { min-height: 110px; padding: 18px; border-radius: 16px; }
  .gal[data-theme="neon"] .gal-header h1 { font-size: 30px; }
  .gal[data-theme="neon"] .gal-header h1 svg { width: 28px; height: 28px; }
  .gal[data-theme="neon"] .gal-header::after { width: 56px; height: 56px; left: 60%; top: 24px; }
  .gal[data-theme="neon"] .gal-filters { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .gal[data-theme="neon"] .gal-filters button { min-height: 58px; font-size: 13px; }
  .gal[data-theme="neon"] .gal-filters button:first-child { grid-column: 1 / -1; }
}
@media (prefers-reduced-motion: no-preference) {
  .gal[data-theme="neon"] .gal-filters button,
  .gal[data-theme="neon"] button.gal-resource-card { transition: transform 160ms, box-shadow 160ms, border-color 160ms, background-color 160ms; }
  .gal[data-theme="neon"] .gal-filters button:hover:not(:disabled),
  .gal[data-theme="neon"] button.gal-resource-card:hover:not(:disabled) { transform: translateY(-2px); }
}

/* Astral Gold keeps moving decoration separate from the resource content. */
.gal[data-theme="astral"] {
  --g-bg: #0b0d1c;
  --g-card: #15182c;
  --g-soft: #1e2138;
  --g-hover: #2b2b43;
  --g-ink: #fff0d6;
  --g-muted: #c3b9ab;
  --g-line: #6d583d;
  --g-control: #a88a59;
  --g-accent: #efca87;
  --g-on-accent: #161222;
  --g-ring: #ffdb96;
  --g-error: #ffc0be;
  --g-error-bg: #432433;
  --g-success: #b4ebca;
  --g-success-bg: #163931;
  --g-overlay: #070816d9;
  position: relative;
  isolation: isolate;
  color-scheme: dark;
  background: radial-gradient(ellipse at 55% 0, #29264b, transparent 55%), var(--g-bg);
}
.gal-theme-swatch.astral { background: linear-gradient(135deg, #181830 35%, #e8bd73 52%, #41385d 70%); }
.gal-astral-sky {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  background-image: radial-gradient(circle, #f8d9a377 1px, transparent 1.6px), radial-gradient(circle, #b9bfff55 1px, transparent 1.5px);
  background-size: 127px 103px, 193px 157px;
  background-position: 29px 13px, 63px 41px;
}
.gal-astral-orbit {
  transform-origin: 270px 68px;
  filter: drop-shadow(0 0 5px #ffcc74);
  animation: gal-astral-orbit 42s linear infinite;
}
.gal-astral-meteor {
  position: absolute;
  top: 9%;
  left: 12%;
  width: clamp(70px, 15vw, 210px);
  height: 2px;
  transform: rotate(24deg);
  opacity: 0;
  background: linear-gradient(90deg, transparent, #ecc27b, #fff6d6);
  animation: gal-astral-fall 9s linear infinite;
}
.gal-astral-meteor:nth-child(3) { top: 38%; left: 43%; animation-delay: -3s; }
.gal-astral-meteor:nth-child(4) { top: 64%; left: 7%; animation-delay: -6s; }
@keyframes gal-astral-orbit { to { transform: rotate(360deg); } }
@keyframes gal-astral-fall {
  0% { transform: rotate(24deg) translateX(-50%); opacity: 0; }
  8% { opacity: .85; }
  32%, 100% { transform: rotate(24deg) translateX(230%); opacity: 0; }
}
.gal[data-theme="astral"] .gal-header {
  border-bottom: 1px solid var(--g-control);
  padding-bottom: 20px;
}
.gal[data-theme="astral"] .gal-header h1 { font-family: Georgia, serif; color: var(--g-accent); }
.gal-astral-motion {
  align-self: center;
  padding: 6px 10px;
  border: 1px solid var(--g-line);
  border-radius: 8px;
  background: var(--g-soft);
  color: var(--g-ink);
  cursor: pointer;
}
.gal[data-theme="astral"] .gal-board {
  --rank-color: #85e6b7;
  --rank-tint: #173830;
  --astral-delay: 0s;
  border-color: var(--g-control);
  background: linear-gradient(150deg, var(--rank-tint), var(--g-card) 65%);
  animation: gal-astral-halo 8s ease-in-out infinite var(--astral-delay);
}
.gal[data-theme="astral"] .gal-board.agent { --rank-color: #91caff; --rank-tint: #1a3054; --astral-delay: 2s; }
.gal[data-theme="astral"] .gal-board.mcp { --rank-color: #d0a2ff; --rank-tint: #342149; --astral-delay: 4s; }
.gal[data-theme="astral"] .gal-board.workflow { --rank-color: #ffd28c; --rank-tint: #3c2c1d; --astral-delay: 6s; }
@keyframes gal-astral-halo {
  0%, 35%, 100% { box-shadow: 0 0 0 transparent; }
  20% { box-shadow: 0 0 18px color-mix(in srgb, var(--rank-color), transparent 65%); }
}
.gal[data-motion-paused="true"] :is(.gal-astral-orbit, .gal-astral-meteor, .gal-board) { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .gal[data-theme="astral"] :is(.gal-astral-orbit, .gal-astral-meteor, .gal-board) { animation: none; }
  .gal-astral-motion { display: none; }
}

.gal-astral-chart {
  position: absolute;
  top: -30px;
  left: 50%;
  width: min(56%, 700px);
  transform: translateX(-50%);
  color: #e5bd78;
  opacity: .67;
}
.gal[data-theme="astral"] .gal-header {
  min-height: 112px;
  border-image: linear-gradient(90deg, #7c5736, #ffe1a5, #7c5736) 1;
}
.gal[data-theme="astral"] .gal-header h1 { font-size: clamp(28px, 4vw, 54px); }
.gal-astral-title {
  border-left: 1px solid #bb9563;
  padding-left: 14px;
  font: 500 clamp(12px, 1.4vw, 19px) Georgia, serif;
  letter-spacing: .18em;
}
.gal[data-theme="astral"] .gal-leaderboards {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  align-items: stretch;
}
.gal[data-theme="astral"] .gal-board {
  --frame-cut: 13px;
  --frame-shape: polygon(var(--frame-cut) 0, calc(100% - var(--frame-cut)) 0, 100% var(--frame-cut), 100% calc(100% - var(--frame-cut)), calc(100% - var(--frame-cut)) 100%, var(--frame-cut) 100%, 0 calc(100% - var(--frame-cut)), 0 var(--frame-cut));
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  border: 0;
  border-radius: 0;
  padding: 5px;
  background: transparent;
  overflow: visible;
}
.gal[data-theme="astral"] .gal-board::before,
.gal[data-theme="astral"] .gal-board::after {
  content: "";
  position: absolute;
  pointer-events: none;
  clip-path: var(--frame-shape);
  z-index: -1;
}
.gal[data-theme="astral"] .gal-board::before {
  inset: 0;
  background: linear-gradient(135deg, #fff0bd, #885a32 23%, #f6d28c 49%, #9c6940 75%, #ffe5aa);
}
.gal[data-theme="astral"] .gal-board::after {
  inset: 3px;
  background: radial-gradient(ellipse at 50% 0, var(--rank-tint), var(--g-bg) 80%);
}
.gal[data-theme="astral"] .gal-board-head {
  position: relative;
  justify-content: center;
  min-height: 90px;
  border-bottom: 1px solid #b9905c77;
  background: transparent;
  padding-inline: 44px;
}
.gal[data-theme="astral"] .gal-board-head::before,
.gal[data-theme="astral"] .gal-board-head::after {
  content: "";
  position: absolute;
  width: 13px;
  height: 13px;
  top: 12px;
  border: 1px solid #ffe5ad;
  transform: rotate(45deg);
  background: conic-gradient(var(--rank-color), #1b1a30, var(--rank-color), #fff4dc, var(--rank-color));
  box-shadow: 0 0 10px var(--rank-color);
  pointer-events: none;
}
.gal[data-theme="astral"] .gal-board-head::before { left: 13px; }
.gal[data-theme="astral"] .gal-board-head::after { right: 13px; }
.gal[data-theme="astral"] .gal-board-head h2 { font: 600 28px Georgia, serif; color: var(--g-accent); }
.gal[data-theme="astral"] .gal-board-top { position: absolute; right: 15px; bottom: 9px; writing-mode: horizontal-tb; }
.gal[data-theme="astral"] .gal-board-empty { min-height: 115px; }
.gal[data-theme="astral"] .gal-board-more { margin-top: auto; }
@media (max-width: 1100px) {
  .gal[data-theme="astral"] .gal-leaderboards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 560px) {
  .gal[data-theme="astral"] .gal-leaderboards { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 700px) {
  .gal-astral-title { display: none; }
}

.gal-resource-visual.gal-purpose-cover {
  --visual-ink: hsl(var(--cover-hue) 75% 82%);
  --visual-bg: hsl(var(--cover-hue) 42% 17%);
  background: radial-gradient(ellipse at 58% 50%, hsl(var(--cover-hue) 47% 30%), transparent 68%), var(--visual-bg);
}
.gal-purpose-drawing {
  position: absolute;
  inset: 30px 0 10px;
  display: grid;
  place-items: center;
}
.gal-purpose-drawing svg { width: 70px; height: 70px; }
.gal-cover-picker { display: grid; gap: 8px; }
.gal-cover-picker .gal-purpose-cover { border-radius: 8px; }

.gal-skill-steps.gal-three-steps { grid-template-columns: repeat(3, minmax(0, 1fr)); }

.gal[data-theme="comic"] {
  --g-bg: #f9efd8;
  --g-card: #fffaf0;
  --g-soft: #f4e4be;
  --g-hover: #ffedb3;
  --g-ink: #211c20;
  --g-muted: #584950;
  --g-line: #352b31;
  --g-control: #352b31;
  --g-accent: #ffce53;
  --g-on-accent: #211c20;
  --g-ring: #155aaa;
  --g-error: #851c36;
  --g-error-bg: #ffe0e7;
  --g-success: #154f43;
  --g-success-bg: #cdf1e4;
  --g-overlay: #241c25b3;
  color-scheme: light;
  background-color: var(--g-bg);
  background-image: radial-gradient(#4c32472b 1px, transparent 1px);
  background-size: 8px 8px;
}
.gal-theme-swatch.comic { background: linear-gradient(135deg, #ffe06c 45%, #211c20 45% 55%, #fba2b7 55%); }
.gal[data-theme="comic"] :is(.gal-header, .gal-board, button.gal-resource-card, .gal-dialog) {
  border: 2px solid var(--g-ink);
  border-radius: 4px;
  box-shadow: 5px 5px 0 var(--g-ink);
}
.gal[data-theme="comic"] .gal-header {
  padding: clamp(12px, 3vw, 28px);
  background: repeating-conic-gradient(from 72deg at 35% 100%, #ffdc72 0deg 12deg, #ffe8a0 12deg 23deg);
}
.gal[data-theme="comic"] .gal-header h1 {
  font-weight: 950;
  font-style: italic;
  text-shadow: 2px 2px 0 #fffaf0;
}
.gal[data-theme="comic"] .gal-filters button.active {
  background: #ffce53;
  color: var(--g-ink);
  border-color: var(--g-ink);
  box-shadow: 2px 2px 0 var(--g-ink);
}
.gal[data-theme="comic"] .gal-board { --rank-color: #175744; --rank-tint: #a4e2be; }
.gal[data-theme="comic"] .gal-board.agent { --rank-color: #58377b; --rank-tint: #dac0f8; }
.gal[data-theme="comic"] .gal-board.mcp { --rank-color: #174e7d; --rank-tint: #a5d9ff; }
.gal[data-theme="comic"] .gal-board.workflow { --rank-color: #802f45; --rank-tint: #f9aec4; }
.gal[data-theme="comic"] .gal-board-head {
  border-bottom: 2px solid var(--g-ink);
  background-image: radial-gradient(#211c2040 1px, transparent 1px);
  background-size: 6px 6px;
}
.gal[data-theme="comic"] .gal-board-head h2 { font-weight: 900; }
.gal[data-theme="comic"] .gal-board-icon { background: var(--g-card); border-color: var(--g-ink); }
.gal[data-theme="comic"] .gal-purpose-cover {
  --visual-ink: hsl(var(--cover-hue) 55% 24%);
  --visual-bg: hsl(var(--cover-hue) 76% 82%);
  background: radial-gradient(#211c2030 1px, transparent 1px) 0 0 / 7px 7px, var(--visual-bg);
  border-bottom: 2px solid var(--g-ink);
}

/* Original anime clubroom theme. */
.gal[data-theme="anime"] {
  --g-bg: #18162b; --g-card: #25213d; --g-soft: #332c4e;
  --g-hover: #40355b; --g-ink: #fff3fa; --g-muted: #c9bbdc;
  --g-line: #68547e; --g-control: #ab91bf; --g-accent: #ffafd3;
  --g-on-accent: #34213e; --g-ring: #9df5e1; --g-overlay: #100b24bf;
  --g-error: #ffc2ba; --g-error-bg: #4c293c;
  --g-success: #b1f2d9; --g-success-bg: #23453d;
  color-scheme: dark;
  background-image: radial-gradient(#c2a4eb12 1px, transparent 1px), linear-gradient(145deg, #27203c, #17192e);
  background-size: 12px 12px, auto;
}
.gal-theme-swatch.anime { background: linear-gradient(135deg, #b9a8f0 35%, #ffafd3 35% 65%, #94efdf 65%); }
.gal[data-theme="anime"] .gal-header {
  position: relative; isolation: isolate; z-index: 3; min-height: 174px;
  padding: 28px; align-items: flex-start; border: 2px solid #bfa3df;
  border-radius: 22px 22px 8px 22px;
  background: repeating-linear-gradient(-45deg, #ffffff05 0 2px, transparent 2px 12px), linear-gradient(110deg, #4b335b, #2d3656);
  box-shadow: 6px 6px 0 #0d1022, inset 0 0 0 5px #ffffff08;
}
.gal[data-theme="anime"] .gal-header h1 { font-size: clamp(30px, 4vw, 48px); letter-spacing: -.035em; color: #fff3fa; text-shadow: 3px 3px #9d618c; }
.gal-anime-mascot { position: absolute; height: 180px; width: 240px; right: 19%; bottom: 0; pointer-events: none; z-index: -1; }
.gal[data-theme="anime"] .gal-header-actions { position: relative; z-index: 2; }
.gal[data-theme="anime"] .gal-theme-menu { max-height: min(500px, 70vh); overflow: auto; background: #2a2340; }
.gal[data-theme="anime"] .gal-toolbar { display: grid; grid-template-columns: 1fr; gap: 18px; border: 0; }
.gal[data-theme="anime"] .gal-filters { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }
.gal[data-theme="anime"] .gal-filters button { min-height: 58px; border: 1px solid #88709f; border-radius: 14px 14px 5px 14px; background: #302943; color: #e2d4ee; }
.gal[data-theme="anime"] .gal-filters button.active { color: #30203d; background: #ffb0d3; border-color: #ffe0ed; box-shadow: 3px 3px 0 #82527e; }
.gal[data-theme="anime"] .gal-filters button svg { width: 23px; height: 23px; }
.gal[data-theme="anime"] .gal-search-wrap { width: min(100%, 420px); }
.gal[data-theme="anime"] input.gal-search { max-width: none; border-radius: 18px; }
.gal[data-theme="anime"] .gal-board { --rank-color: #ffb0d3; --rank-tint: #4c2e49; border: 2px solid #a67fba; border-radius: 18px 18px 6px 18px; box-shadow: 5px 5px 0 #0e1021; }
.gal[data-theme="anime"] .gal-board.agent { --rank-color: #c2afff; --rank-tint: #3a305a; }
.gal[data-theme="anime"] .gal-board.mcp { --rank-color: #91eadc; --rank-tint: #254a49; }
.gal[data-theme="anime"] .gal-board.workflow { --rank-color: #f3d28f; --rank-tint: #4a4033; }
.gal[data-theme="anime"] .gal-board-head { background: repeating-linear-gradient(-45deg, #ffffff05 0 2px, transparent 2px 8px), var(--rank-tint); }
.gal[data-theme="anime"] .gal-board-icon { border-radius: 12px; transform: rotate(-5deg); background: #201a32; }
.gal[data-theme="anime"] .rank-1 { outline: 1px solid var(--rank-color); outline-offset: -1px; border-radius: 12px; }
.gal[data-theme="anime"] button.gal-resource-card { border: 2px solid #9879ad; border-radius: 18px 18px 6px 18px; box-shadow: 5px 5px 0 #101021; }
.gal[data-theme="anime"] button.gal-resource-card:hover:not(:disabled) { border-color: #ffb0d3; }
.gal[data-theme="anime"] .gal-resource-visual { background-image: radial-gradient(#ffffff14 1px, transparent 1px); background-size: 8px 8px; }
.gal[data-theme="anime"] .gal-dialog { border: 2px solid #b593cc; border-radius: 18px; box-shadow: 8px 8px 0 #0e1021; }
@media (max-width: 700px) {
  .gal[data-theme="anime"] .gal-header { min-height: 150px; padding: 20px; }
  .gal-anime-mascot { right: 8%; height: 140px; width: 187px; }
  .gal[data-theme="anime"] .gal-filters { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gal[data-theme="anime"] .gal-filters button:first-child { grid-column: 1 / -1; }
  .gal[data-theme="anime"] .gal-header-actions { gap: 6px; }
}

/* Adventure handbook: celestial navy, parchment panels and elemental accents. */
.gal[data-theme="teyvat"] {
  --g-bg: #f0e9da; --g-card: #f8f2e5; --g-soft: #e7deca;
  --g-hover: #dfd3b9; --g-ink: #3e4558; --g-muted: #6a6c75;
  --g-line: #b9aa8d; --g-control: #8f8067; --g-accent: #4c5874;
  --g-on-accent: #fff7e7; --g-ring: #aa7940; --g-overlay: #101e38bd;
  --g-error: #9d3c36; --g-error-bg: #f9e4d8;
  --g-success: #32634e; --g-success-bg: #e4edda;
  color-scheme: light;
  background: radial-gradient(ellipse at 65% 0, #405778 0, transparent 48%), radial-gradient(ellipse at 0 65%, #273e59 0, transparent 50%), #17253c;
}
.gal-theme-swatch.teyvat { background: linear-gradient(135deg, #263c5e 45%, #e9d8b3 45% 70%, #a3d8cb 70%); }
.gal[data-theme="teyvat"] .gal-header {
  position: relative; isolation: isolate; z-index: 3;
  min-height: 150px; align-items: center; padding: 24px 30px;
  border-top: 1px solid #dfc897; border-bottom: 1px solid #dfc897;
  background: radial-gradient(circle at 75% 35%, #b8dfff28 1px, transparent 2px), radial-gradient(circle at 25% 70%, #e2ceab4a 1px, transparent 2px), linear-gradient(105deg, #20324ccc, #354e6899);
  background-size: 57px 53px, 91px 79px, auto;
}
.gal[data-theme="teyvat"] .gal-header::before,
.gal[data-theme="teyvat"] .gal-header::after {
  content: ''; position: absolute; pointer-events: none; z-index: -1;
  left: 66%; top: 50%; width: 76px; height: 76px;
  border: 1px solid #d3bb81; transform: translate(-50%, -50%) rotate(45deg);
  box-shadow: 0 0 0 9px #decb9c14, 0 0 36px #99c9e32b;
}
.gal[data-theme="teyvat"] .gal-header::after { width: 40px; height: 40px; transform: translate(-50%, -50%); border-color: #e9d9a8; }
.gal[data-theme="teyvat"] .gal-header h1 { font-family: Georgia, 'Songti SC', 'Noto Serif CJK SC', serif; font-size: clamp(30px, 4vw, 44px); color: #f6ecd5; letter-spacing: .035em; text-shadow: 0 2px 8px #071224; }
.gal[data-theme="teyvat"] .gal-header-actions .gal-icon-button { color: #f5e6c6; border-color: #bca67a; background: #243750; border-radius: 50%; }
.gal[data-theme="teyvat"] .gal-theme-menu { max-height: min(530px, 70vh); overflow-y: auto; }
.gal[data-theme="teyvat"] .gal-toolbar { border-color: #ccbd944d; gap: 18px; }
.gal[data-theme="teyvat"] .gal-filters { gap: 8px; }
.gal[data-theme="teyvat"] .gal-filters button { min-height: 46px; padding-inline: 18px; border-radius: 24px; background: #25364d; color: #e5dbc7; border: 1px solid #96866a; }
.gal[data-theme="teyvat"] .gal-filters button.active { color: #3e4558; background: #f3e9d2; border-color: #f5d99c; box-shadow: 0 0 0 3px #ddc89924; }
.gal[data-theme="teyvat"] .gal-search-wrap input { background: #f8f2e5; border-radius: 24px; }
.gal[data-theme="teyvat"] .gal-list-heading { color: #e6d9bc; padding-block: 20px; }
.gal[data-theme="teyvat"] .gal-list-heading button { color: #f0e4cd; background: #263a53; }
.gal[data-theme="teyvat"] .gal-empty { color: #e9ddc6; }
.gal[data-theme="teyvat"] .gal-board {
  --rank-color: #377f73; --rank-tint: #dce9d8;
  border: 1px solid #e0cda3; border-radius: 5px 5px 16px 16px;
  background: linear-gradient(145deg, #fff9ec, #e9dfca);
  box-shadow: 0 12px 28px #07152666, inset 0 0 0 4px #b9a47725;
}
.gal[data-theme="teyvat"] .gal-board.agent { --rank-color: #5379a6; --rank-tint: #dde7ef; }
.gal[data-theme="teyvat"] .gal-board.mcp { --rank-color: #8b65a4; --rank-tint: #e9def0; }
.gal[data-theme="teyvat"] .gal-board.workflow { --rank-color: #a67736; --rank-tint: #efe1bf; }
.gal[data-theme="teyvat"] .gal-board-head { position: relative; padding: 22px 16px; border-bottom: 1px solid #ad98714d; background: linear-gradient(130deg, var(--rank-tint), #faf1de); }
.gal[data-theme="teyvat"] .gal-board-head h2 { font-family: Georgia, serif; font-size: 23px; }
.gal[data-theme="teyvat"] .gal-board-icon { border: 1px solid var(--rank-color); border-radius: 50%; background: #fff9ec99; outline: 1px solid #b8a77d; outline-offset: 3px; }
.gal[data-theme="teyvat"] .rank-1 { border: 1px solid #bc9b5b; background: linear-gradient(115deg, #f5e7bf, #fff8e7); }
.gal[data-theme="teyvat"] .gal-rank-number { font-family: Georgia, serif; }
.gal[data-theme="teyvat"] .gal-board-more { border-top: 1px solid #b7a37a; background: #e7dcc6; }
.gal[data-theme="teyvat"] button.gal-resource-card { border: 1px solid #d8c295; border-radius: 6px 6px 16px 16px; background: #f6eedc; box-shadow: 0 12px 28px #08152b66; }
.gal[data-theme="teyvat"] .gal-resource-content h3 { font-family: Georgia, 'Songti SC', serif; }
.gal[data-theme="teyvat"] .gal-dialog { border: 2px solid #c7af7c; border-radius: 12px; background: #f8f1e2; box-shadow: 0 24px 70px #08162e99, inset 0 0 0 5px #bca87d24; }
.gal[data-theme="teyvat"] .gal-dialog-head { background: #e9dfcb; border-bottom-color: #bda77d; }
.gal[data-theme="teyvat"] .gal-dialog h2 { font-family: Georgia, 'Songti SC', serif; }
@media (max-width: 700px) {
  .gal[data-theme="teyvat"] .gal-header { min-height: 120px; padding: 18px 10px; }
  .gal[data-theme="teyvat"] .gal-header::before { width: 48px; height: 48px; left: 57%; }
  .gal[data-theme="teyvat"] .gal-header::after { width: 26px; height: 26px; left: 57%; }
  .gal[data-theme="teyvat"] .gal-filters { display: grid; width: 100%; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gal[data-theme="teyvat"] .gal-filters button:first-child { grid-column: 1 / -1; }
}

/* Workflow canvas: one shared editor for every theme. */
.gal .gal-flow-editor { width: min(1480px, calc(100vw - 40px)); height: min(900px, calc(100dvh - 40px)); max-height: calc(100dvh - 40px); display: flex; flex-direction: column; overflow: hidden; }
.gal-flow-editor .gal-dialog-head { flex-shrink: 0; gap: 12px; }
.gal-flow-status { margin-left: auto; color: var(--g-muted); font-size: 12px; }
.gal-flow-toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; padding: 12px 20px; border-bottom: 1px solid var(--g-line); }
.gal-flow-toolbar > div { display: flex; flex-wrap: wrap; gap: 8px; flex: 1; }
.gal-flow-toolbar label { display: flex; flex-direction: row; align-items: center; gap: 6px; margin: 0; white-space: nowrap; }
.gal-flow-toolbar select { width: 90px; }
.gal-flow-body { display: grid; grid-template-columns: minmax(0, 1fr) 300px; flex: 1; min-height: 0; }
.gal-flow-view { min-width: 0; min-height: 0; overflow: auto; background: var(--g-soft); overscroll-behavior: contain; }
.gal-flow-board { position: relative; transform-origin: top left; background-image: radial-gradient(var(--g-control) .8px, transparent .8px); background-size: 22px 22px; }
.gal-flow-edges { position: absolute; inset: 0; pointer-events: none; overflow: visible; }
.gal-flow-edges path { fill: none; stroke: var(--g-accent); stroke-width: 2.5; }
.gal-flow-edges path.gal-flow-edge-hit { stroke: transparent; stroke-width: 12px; pointer-events: stroke; }
.gal-flow-edges path.assignment { stroke: var(--g-muted); stroke-dasharray: 6 6; opacity: .65; }
.gal-flow-node { position: absolute; width: var(--gal-flow-node-width); height: var(--gal-flow-node-height); padding: 0 12px 10px; border: 1px solid var(--g-control); border-top: 4px solid #7965aa; border-radius: 12px; background: var(--g-card); color: var(--g-ink); box-shadow: 0 8px 20px #00000015; }
.gal-flow-node.agent { border-top-color: #4b9985; }
.gal-flow-node.human { border-top-color: #ba924a; }
.gal-flow-node.selected { outline: 2px solid var(--g-ring); outline-offset: 3px; }
.gal .gal-flow-grip { display: flex; justify-content: flex-start; width: 100%; padding: 6px 0; border: 0; min-height: 32px; background: transparent; color: var(--g-muted); font-size: 11px; cursor: grab; touch-action: none; }
.gal .gal-flow-grip:active { cursor: grabbing; }
.gal .gal-flow-node-title { display: block; width: 100%; padding: 4px 0; min-height: 30px; border: 0; background: transparent; text-align: left; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gal-flow-node > p { color: var(--g-muted); font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gal-flow-ports { display: flex; justify-content: space-between; gap: 8px; padding-top: 8px; }
.gal .gal-flow-ports button { min-height: 24px; font-size: 11px; padding: 2px 10px; border-radius: 12px; }
.gal .gal-flow-ports button[aria-pressed="true"] { background: var(--g-accent); color: var(--g-on-accent); }
.gal-flow-inspector { overflow-y: auto; min-width: 0; padding: 20px; border-left: 1px solid var(--g-line); background: var(--g-card); }
.gal-flow-inspector h3 { margin-bottom: 20px; }
.gal-flow-inspector label { margin-bottom: 16px; }
.gal-flow-inspector p { font-size: 12px; color: var(--g-muted); margin-bottom: 12px; }
.gal-flow-inspector fieldset { min-width: 0; border: 1px solid var(--g-line); border-radius: 8px; margin: 0 0 18px; padding: 12px; }
.gal-flow-inspector fieldset legend { font-size: 13px; padding: 0 5px; }
.gal-flow-inspector .gal-flow-check { display: flex; flex-direction: row; align-items: center; gap: 8px; font-size: 13px; font-weight: 400; overflow-wrap: anywhere; }
.gal-flow-check input { width: 16px; height: 16px; flex: 0 0 16px; }
.gal-flow-footer { display: flex; align-items: center; gap: 12px; border-top: 1px solid var(--g-line); padding: 12px 20px; flex-shrink: 0; }
.gal-flow-footer > span { flex: 1; color: var(--g-muted); font-size: 12px; }
.gal-flow-error { padding: 8px 20px; display: flex; gap: 12px; justify-content: space-between; align-items: center; color: var(--g-error); background: var(--g-error-bg); }
@media (max-width: 760px) {
  .gal .gal-flow-editor { width: calc(100vw - 16px); height: calc(100dvh - 16px); max-height: calc(100dvh - 16px); }
  .gal-flow-body { grid-template-columns: 1fr; grid-template-rows: minmax(220px, 1fr) minmax(150px, .8fr); }
  .gal-flow-inspector { border-left: 0; border-top: 1px solid var(--g-line); padding: 14px; }
  .gal-flow-toolbar { padding: 10px; gap: 6px; }
  .gal-flow-toolbar > div { flex-basis: 100%; }
  .gal-flow-toolbar button { padding: 5px 8px; font-size: 12px; }
  .gal-flow-status { display: none; }
  .gal-flow-footer { padding: 10px; gap: 6px; }
}

.gal .gal-flow-node .gal-flow-grip:hover:not(:disabled),
.gal .gal-flow-node .gal-flow-grip:active:not(:disabled),
.gal .gal-flow-node .gal-flow-node-title:hover:not(:disabled),
.gal .gal-flow-node .gal-flow-node-title:active:not(:disabled) { background: transparent; }
.gal-flow-view.gal-flow-panning, .gal-flow-view.gal-flow-panning * { cursor: grabbing !important; user-select: none; }
.gal .gal-flow-editor.gal-flow-fullscreen,
.gal .gal-flow-editor:fullscreen { position: fixed; inset: 0; width: 100vw; height: 100dvh; max-width: none; max-height: none; margin: 0; border-radius: 0; z-index: 1000; }
.gal-flow-editor::backdrop { background: #101521; }

/* Camera-based workspace: panning is independent of document scroll bounds. */
.gal-flow-view { position: relative; overflow: hidden; touch-action: none; background-image: radial-gradient(var(--g-control) .8px, transparent .8px); }
.gal-flow-board { position: absolute; left: 0; top: 0; background: none; overflow: visible; }
.gal-flow-node { cursor: grab; touch-action: none; user-select: none; }
.gal-flow-node:active { cursor: grabbing; }
.gal .gal-flow-node-title { cursor: inherit; }
.gal-flow-marquee { position: absolute; z-index: 5; border: 1px solid var(--g-ring); background: color-mix(in srgb, var(--g-ring) 16%, transparent); pointer-events: none; }
.gal-flow-ports { position: absolute; inset: -4px -1px -1px; padding: 0; pointer-events: none; }
.gal .gal-flow-ports button { position: absolute; top: 50%; width: 14px; height: 14px; min-height: 14px; padding: 0; border: 2px solid var(--g-accent); border-radius: 50%; background: var(--g-card); pointer-events: auto; transform: translateY(-50%); cursor: crosshair; }
.gal .gal-flow-ports .gal-flow-port-in { left: -7px; }
.gal .gal-flow-ports .gal-flow-port-out { right: -7px; }
.gal .gal-flow-ports button:is(:hover, [data-snap="true"]) { box-shadow: 0 0 0 5px color-mix(in srgb, var(--g-ring) 25%, transparent); }
.gal .gal-flow-ports button[data-snap="true"] { transform: translateY(-50%) scale(1.2); }
@media (prefers-reduced-motion: no-preference) {
  .gal .gal-flow-ports button { transition: box-shadow 150ms, transform 150ms; }
}
.gal-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
.gal-flow-wire-preview { stroke-dasharray: 5 4; opacity: .8; }
.gal .gal-flow-ports button { touch-action: none; }
.gal-flow-context-menu { position: fixed; z-index: 1200; width: 205px; padding: 6px; background: var(--g-card); color: var(--g-ink); border: 1px solid var(--g-line); border-radius: 10px; box-shadow: 0 12px 32px #00000040; }
.gal .gal-flow-context-menu button { width: 100%; border: 0; justify-content: flex-start; background: transparent; text-align: left; }
.gal .gal-flow-context-menu button:hover { background: var(--g-hover); }
.gal-flow-context-menu button span { margin-left: auto; color: var(--g-muted); font-size: 11px; }
/* Prevent focus from scrolling the transformed scene behind the camera. */
.gal-flow-view { overflow: clip; }

/* Toast portal inherits theme colors, never the themed page surface/layout. */
.gal.gal-toast-host[data-theme] {
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  pointer-events: none;
  width: auto;
  min-height: 0;
  overflow: visible;
  padding: 0;
  background: transparent;
  background-image: none;
  border: 0;
  box-shadow: none;
  isolation: auto;
}

/* Keep category creation actions the same size for all four resource labels. */
.gal .gal-list-actions > button.gal-primary,
.gal[data-theme="folio"] .pb-list-actions > button.pb-primary {
  box-sizing: border-box;
  flex: 0 0 144px;
  width: 144px;
  min-width: 144px;
  max-width: 144px;
  height: 40px;
  min-height: 40px;
  max-height: 40px;
  padding: 8px 12px;
  white-space: nowrap;
}

/* Write-only MCP credentials share the existing connection step. */
.gal .gal-mcp-credential-row { display:grid; grid-template-columns:minmax(100px,1fr) minmax(120px,1.5fr) auto; gap:10px; align-items:end; margin:12px 0; }
.gal .gal-mcp-credential-row label { margin:0; min-width:0; }
.gal .gal-mcp-credential-row > button { margin-bottom:1px; }
@media (max-width:600px) { .gal .gal-mcp-credential-row { grid-template-columns:minmax(0,1fr) auto; } .gal .gal-mcp-credential-row label:first-child { grid-column:1/-1; } }

/* Shared import entry for Skill and Agent; editors remain the existing wizards. */
.gal .gal-import-dialog { width:min(900px,100%); }
.gal .gal-import-dialog .gal-dialog-head p { margin-top:8px;color:var(--g-muted);font-size:12px; }
.gal .gal-create-options {display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:15px 0;}
.gal .gal-create-options>button {display:flex;flex-direction:column;align-items:flex-start;gap:13px;padding:25px;text-align:left;min-height:180px;border-color:var(--g-line);border-radius:12px;}
.gal .gal-create-options strong {font-size:18px;}.gal .gal-create-options span{color:var(--g-muted);font-size:12px;}
.gal .gal-import-tabs {display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;}
.gal .gal-import-tabs button[aria-pressed="true"] {background:var(--g-accent);color:var(--g-on-accent);}
.gal .gal-import-local>div,.gal .gal-import-path-actions {display:flex;gap:10px;flex-wrap:wrap;margin:16px 0;}
.gal .gal-import-dialog p {font-size:13px;line-height:1.8;margin:12px 0;color:var(--g-muted);overflow-wrap:anywhere;}
.gal .gal-import-files {max-height:230px;overflow:auto;border:1px solid var(--g-line);border-radius:7px;margin:15px 0;}
.gal .gal-import-files>button,.gal .gal-import-files>div {display:flex;gap:10px;justify-content:flex-start;width:100%;border:0;border-bottom:1px solid var(--g-line);padding:10px 12px;text-align:left;border-radius:0;min-width:0;}
.gal .gal-import-files span {overflow-wrap:anywhere;min-width:0;}.gal .gal-import-files button>span:last-child:not(:nth-child(2)) {margin-left:auto;}
.gal .gal-import-preview {margin-top:18px;padding:18px;border:1px solid var(--g-line);border-radius:10px;background:var(--g-soft);}
.gal .gal-import-preview h3 {display:flex;gap:8px;align-items:center;}.gal .gal-import-preview details p{font-size:12px;}
.gal .gal-import-dialog .gal-error {color:var(--g-error);}
@media(max-width:600px){.gal .gal-create-options{grid-template-columns:1fr;gap:12px;}.gal .gal-create-options>button{min-height:125px;padding:18px;}.gal .gal-import-tabs button{flex:1;white-space:nowrap;font-size:12px;}}

/* Familiar file picker: select, double-click to open, up, and read. */
.gal .gal-server-toolbar {display:flex;align-items:center;gap:10px;margin-bottom:16px;}
.gal .gal-server-toolbar>button {flex-shrink:0;}
.gal .gal-server-toolbar>button:first-child {width:38px;padding:5px;font-size:23px;}
.gal .gal-file-location {display:flex;align-items:center;gap:9px;min-width:0;flex:1;padding:9px 12px;border:1px solid var(--g-line);border-radius:6px;background:var(--g-soft);font-size:12px;}
.gal .gal-file-location>span {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;user-select:text;}
.gal .gal-file-location>svg {flex-shrink:0;color:var(--g-muted);}
.gal .gal-file-columns {display:flex;justify-content:space-between;padding:8px 13px;border:1px solid var(--g-line);border-bottom:0;border-radius:6px 6px 0 0;background:var(--g-soft);font-size:11px;color:var(--g-muted);}
.gal .gal-directory-list {height:290px;overflow:auto;border:1px solid var(--g-line);border-radius:0 0 6px 6px;background:var(--g-card);}
.gal .gal-directory-list>button {display:flex;justify-content:flex-start;gap:10px;border:0;border-radius:0;width:100%;min-height:41px;padding:10px 13px;text-align:left;font-size:13px;user-select:none;}
.gal .gal-directory-list>button[aria-selected="true"] {background:var(--g-soft);box-shadow:inset 3px 0 var(--g-accent);color:var(--g-ink);}
.gal .gal-directory-list>button>svg {flex-shrink:0;color:var(--g-muted);}
.gal .gal-directory-name {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.gal .gal-directory-type {margin-left:auto;flex-shrink:0;color:var(--g-muted);font-size:11px;}
.gal .gal-directory-empty {padding:65px 20px;text-align:center;color:var(--g-muted);font-size:12px;}
.gal .gal-file-status {display:flex;justify-content:space-between;gap:12px;margin-top:10px;font-size:11px;color:var(--g-muted);}
.gal .gal-file-status>span:first-child {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}
.gal .gal-file-status>span:last-child {flex-shrink:0;}
@media(max-width:600px){.gal .gal-file-status{flex-direction:column;gap:3px;}.gal .gal-directory-list{height:260px;}.gal .gal-server-toolbar{gap:7px;}}

.gal-storage-providers > button { text-align: left; cursor: pointer; font: inherit; }
.gal-storage-providers > button.active { border-color: var(--g-accent); }

.gal .gal-storage-providers { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.gal .gal-storage-providers > button { width: 100%; min-height: 56px; padding: 12px; border: 1px solid var(--g-line); white-space: normal; }
.gal .gal-storage-providers > button.active { border-color: var(--g-accent); color: var(--g-ink); background: var(--g-soft); }
.gal label.gal-storage-consent { flex-direction: row; align-items: flex-start; font-weight: 400; font-size: 13px; }
.gal .gal-storage-consent input { width: 16px; height: 16px; flex: 0 0 16px; margin-top: 3px; padding: 0; }

/* TeamFlow gate/acceptance/archive nodes keep the same drag and port geometry. */
.gal-flow-node.gate { isolation: isolate; border: 0; background: transparent; box-shadow: none; text-align: center; padding: 8px 32px; }
.gal-flow-node.gate::before { content: ''; position: absolute; inset: 0; z-index: -1; background: color-mix(in srgb, var(--g-card) 90%, #c1963d); clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); filter: drop-shadow(0 2px 2px #0003); }
.gal .gal-flow-node.gate .gal-flow-grip { justify-content: center; min-height: 24px; font-size: 11px; }
.gal .gal-flow-node.gate .gal-flow-node-title { text-align: center; }
.gal-flow-node.gate > p { margin: 2px 0; }
.gal-flow-node.archive { border-top-color: #477f9c; border-radius: 6px 6px 18px 18px; }
.gal .gal-flow-ports .gal-flow-port-reject { left: 50%; top: auto; bottom: -7px; transform: translateX(-50%); border-color: #ba625e; }
.gal .gal-flow-port-reject span { position: absolute; top: 15px; left: 50%; transform: translateX(-50%); color: var(--g-ink); font-size: 10px; font-weight: 700; white-space: nowrap; }
.gal-flow-edges path.gal-flow-reject-edge { stroke: #ba625e; stroke-dasharray: 7 5; }
.gal-flow-edges path.gal-flow-pass-edge { stroke: #498f7e; }
.gal-flow-edges text { fill: var(--g-ink); font-size: 11px; font-weight: 700; paint-order: stroke; stroke: var(--g-bg); stroke-width: 4px; stroke-linejoin: round; }
.gal .gal-flow-inspector label.gal-flow-check { flex-direction: row; align-items: flex-start; font-weight: 400; gap: 8px; }
.gal .gal-flow-check input { width: 16px; height: 16px; flex: 0 0 16px; padding: 0; margin-top: 3px; }
.gal-flow-loop-settings { padding: 12px; margin-bottom: 16px; border: 1px solid var(--g-line); border-radius: 8px; }
.gal-flow-loop-settings h4 { margin: 0 0 12px; }
.gal-flow-loop-settings p { font-size: 12px; color: var(--g-muted); overflow-wrap: anywhere; }
.gal-flow-pass-targets { max-height: 160px; overflow: auto; }

/* Agent roster mirrors TeamFlow: members are separate from the task graph. */
.gal-flow-body { grid-template-columns: 190px minmax(0, 1fr) 300px; }
.gal-flow-roster { min-width: 0; min-height: 0; overflow-y: auto; border-right: 1px solid var(--g-line); background: var(--g-card); padding: 14px 10px; }
.gal-flow-roster > header { display: flex; align-items: center; justify-content: space-between; padding: 0 4px 12px; font-size: 13px; }
.gal-flow-roster > header > span { color: var(--g-muted); font-variant-numeric: tabular-nums; }
.gal-flow-roster-list { display: flex; flex-direction: column; gap: 8px; }
.gal .gal-flow-member { width: 100%; align-items: flex-start; justify-content: flex-start; padding: 10px 8px; gap: 9px; text-align: left; border-color: transparent; border-radius: 9px; min-width: 0; }
.gal .gal-flow-member[aria-pressed="true"] { background: var(--g-soft); border-color: var(--g-ring); color: var(--g-ink); }
.gal-flow-avatar { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; flex: 0 0 28px; border-radius: 9px; color: var(--g-ink); background: var(--g-soft); font-weight: 700; font-size: 12px; }
.gal-flow-member-copy { display: flex; flex: 1; flex-direction: column; gap: 4px; min-width: 0; }
.gal-flow-member-copy > strong, .gal-flow-member-copy > small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gal-flow-member-copy > strong { font-size: 13px; }
.gal-flow-member-copy > small, .gal-flow-roster-list > p { color: var(--g-muted); font-size: 12px; }
.gal-flow-member-meta { display: flex; align-items: center; gap: 6px; color: var(--g-muted); font-size: 11px; }
.gal-flow-member-meta > span:first-child { margin-right: auto; }
.gal-flow-member-meta [data-enabled="false"] { opacity: .3; }
.gal-flow-member-meta [data-enabled="true"] { color: var(--g-ink); }
.gal .gal-flow-assignee { display: flex; width: 100%; min-height: 24px; padding: 0; gap: 6px; justify-content: flex-start; border: 0; background: transparent; color: var(--g-muted); font-size: 12px; }
.gal .gal-flow-assignee > span:nth-child(2) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gal .gal-flow-assignee .gal-flow-avatar { width: 20px; height: 20px; flex-basis: 20px; border-radius: 6px; font-size: 10px; }
.gal .gal-flow-assignee small { margin-left: auto; font-size: 10px; }
.gal .gal-flow-node.gate .gal-flow-assignee { justify-content: center; }
.gal .gal-flow-node.gate .gal-flow-assignee small { margin-left: 0; }
.gal-flow-node[data-member-match="true"] { outline: 2px solid #4b9985; outline-offset: 3px; }
@media (min-width: 761px) and (max-width: 1100px) { .gal-flow-body { grid-template-columns: 150px minmax(0, 1fr) 270px; } }
@media (max-width: 760px) {
  .gal-flow-body { grid-template-columns: 1fr; grid-template-rows: auto minmax(220px, 1fr) minmax(150px, .8fr); }
  .gal-flow-roster { overflow: hidden; padding: 8px; border-right: 0; border-bottom: 1px solid var(--g-line); }
  .gal-flow-roster > header { display: none; }
  .gal-flow-roster-list { flex-direction: row; overflow-x: auto; gap: 6px; }
  .gal .gal-flow-member { width: 160px; flex: 0 0 160px; padding: 6px; }
  .gal-flow-member-copy > small { display: none; }
}

.gal-flow-reject-settings { border: 1px solid var(--g-line); border-radius: 8px; padding: 10px; margin: 12px 0; }
.gal-flow-node.gal-flow-reject-task { border-style: dashed; border-color: #ba625e; }

/* Dynamic routing shares each theme's accent and surface palette. */
.gal-flow-route-outcome { min-width: 0; margin: 12px 0; padding: 10px; border: 1px solid var(--g-line); border-radius: 8px; }
.gal-flow-route-outcome legend { font-size: 12px; color: var(--g-muted); padding: 0 4px; }
.gal-flow-route-edge { stroke-dasharray: 6 3; }
.gal-flow-join-edge { stroke-dasharray: 2 4; }
.gal-flow-route-edge.gal-flow-join-edge { stroke-dasharray: 6 3 2 3; }
.gal .gal-flow-input-warning { color: var(--g-error); }
.gal .gal-flow-ports .gal-flow-port-route { background: var(--g-accent); }
`;

// src/client/leaderboards.jsx
var import_react4 = __toESM(require("react"), 1);

// src/client/icons.jsx
var import_react3 = __toESM(require("react"), 1);
var paths = {
  skill: ["M5 3h10l4 4v14H5z", "M14 3v5h5", "M8 12h8M8 16h5"],
  agent: [
    "M9 4h6v3H9z",
    "M5 9h14v11H5z",
    "M9 13h.01M15 13h.01M9 17h6",
    "M2 12v5M22 12v5"
  ],
  mcp: ["M8 3v5M16 3v5", "M6 8h12v4a6 6 0 0 1-12 0z", "M12 18v4"],
  workflow: [
    "M3 3h6v6H3zM15 15h6v6h-6z",
    "M9 6h6a3 3 0 0 1 3 3v6",
    "M15 12l3 3 3-3"
  ],
  grid: ["M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"],
  plus: ["M12 5v14M5 12h14"],
  search: ["M21 21l-5-5", "M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0"],
  refresh: ["M20 7v5h-5", "M20 12a8 8 0 1 0-2 6"],
  settings: ["M4 7h16M4 17h16", "M8 4v6M16 14v6"],
  palette: ["M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.4-3.4 1.7 1.7 0 0 1 1.2-2.9H17a4 4 0 0 0 4-4A9 9 0 0 0 12 3z", "M7 10h.01M10 6h.01M15 7h.01M18 11h.01"],
  file: ["M5 3h10l4 4v14H5z", "M14 3v5h5"],
  folder: ["M3 6h7l2 2h9v12H3z"],
  trophy: [
    "M8 3h8v7a4 4 0 0 1-8 0z",
    "M8 5H4v3a4 4 0 0 0 4 4M16 5h4v3a4 4 0 0 1-4 4M12 14v5M8 21h8M10 19h4"
  ],
  user: ["M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0", "M4 21v-2a8 8 0 0 1 16 0v2"],
  trash: ["M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"],
  usage: ["M4 20h16M7 16v-5M12 16V4M17 16V8"],
  clock: ["M12 8v5l3 2", "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0"],
  arrow: ["M6 18L18 6M6 6h12v12"],
  edit: ["M14 5l5 5M4 20l5-1L21 7l-5-5L4 14z"],
  download: ["M12 3v12M7 10l5 5 5-5", "M4 16v5h16v-5"],
  link: [
    "M10 14l4-4",
    "M10 15l-2 2a4 4 0 0 1-5-5l4-4",
    "M14 9l2-2a4 4 0 0 1 5 5l-4 4"
  ],
  upload: ["M12 16V3M7 8l5-5 5 5", "M4 16v5h16v-5"],
  check: ["M5 12l4 4L19 6"],
  close: ["M6 6l12 12M6 18L18 6"]
};
function Glyph({ name, size = 18, className = "" }) {
  return /* @__PURE__ */ import_react3.default.createElement(
    "svg",
    {
      className,
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false"
    },
    (paths[name] || paths.file).map((d, i) => /* @__PURE__ */ import_react3.default.createElement("path", { key: i, d }))
  );
}
function ResourceVisual({ type }) {
  return /* @__PURE__ */ import_react3.default.createElement("span", { className: `gal-resource-visual ${type}`, "aria-hidden": "true" }, /* @__PURE__ */ import_react3.default.createElement(
    "svg",
    {
      className: "gal-resource-drawing",
      viewBox: "0 0 240 100",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    type === "skill" && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement(
      "rect",
      {
        x: "85",
        y: "12",
        width: "70",
        height: "80",
        rx: "5",
        fill: "var(--g-card)"
      }
    ), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M99 30h25M99 42h43M99 52h36M99 62h43M99 72h25" }), /* @__PURE__ */ import_react3.default.createElement(
      "rect",
      {
        x: "149",
        y: "45",
        width: "30",
        height: "30",
        rx: "7",
        fill: "var(--g-card)"
      }
    ), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M158 60l4 4 8-9" })),
    type === "agent" && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M66 50h27M147 50h27M120 24V12M120 76v12" }), /* @__PURE__ */ import_react3.default.createElement(
      "rect",
      {
        x: "93",
        y: "24",
        width: "54",
        height: "52",
        rx: "13",
        fill: "var(--g-card)"
      }
    ), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "109", cy: "45", r: "3" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "131", cy: "45", r: "3" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M109 60h22" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "59", cy: "50", r: "7", fill: "var(--g-card)" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "181", cy: "50", r: "7", fill: "var(--g-card)" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "120", cy: "10", r: "3" })),
    type === "mcp" && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M72 27l29 16M72 73l29-16M139 43l29-16M139 57l29 16" }), /* @__PURE__ */ import_react3.default.createElement(
      "rect",
      {
        x: "100",
        y: "30",
        width: "40",
        height: "40",
        rx: "10",
        fill: "var(--g-card)"
      }
    ), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M114 40v8M126 40v8M111 48h18v5a9 9 0 0 1-18 0zM120 62v8" }), /* @__PURE__ */ import_react3.default.createElement(
      "rect",
      {
        x: "56",
        y: "15",
        width: "22",
        height: "22",
        rx: "5",
        fill: "var(--g-card)"
      }
    ), /* @__PURE__ */ import_react3.default.createElement(
      "rect",
      {
        x: "56",
        y: "63",
        width: "22",
        height: "22",
        rx: "5",
        fill: "var(--g-card)"
      }
    ), /* @__PURE__ */ import_react3.default.createElement(
      "rect",
      {
        x: "162",
        y: "15",
        width: "22",
        height: "22",
        rx: "5",
        fill: "var(--g-card)"
      }
    ), /* @__PURE__ */ import_react3.default.createElement(
      "rect",
      {
        x: "162",
        y: "63",
        width: "22",
        height: "22",
        rx: "5",
        fill: "var(--g-card)"
      }
    )),
    type === "workflow" && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M71 35h29q10 0 10 10v15q0 10 10 10h38M148 63l8 7-8 7" }), /* @__PURE__ */ import_react3.default.createElement(
      "rect",
      {
        x: "43",
        y: "19",
        width: "36",
        height: "32",
        rx: "6",
        fill: "var(--g-card)"
      }
    ), /* @__PURE__ */ import_react3.default.createElement(
      "rect",
      {
        x: "101",
        y: "38",
        width: "36",
        height: "32",
        rx: "6",
        fill: "var(--g-card)"
      }
    ), /* @__PURE__ */ import_react3.default.createElement(
      "rect",
      {
        x: "158",
        y: "55",
        width: "36",
        height: "32",
        rx: "6",
        fill: "var(--g-card)"
      }
    ), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M55 35h12M113 54h12M170 71h12" }))
  ), /* @__PURE__ */ import_react3.default.createElement("span", { className: "gal-visual-type" }, /* @__PURE__ */ import_react3.default.createElement(Glyph, { name: type, size: 14 }), type === "mcp" ? "MCP" : type === "workflow" ? "Workflow" : type === "agent" ? "Agent" : "Skill"), /* @__PURE__ */ import_react3.default.createElement(Glyph, { name: "arrow", className: "gal-card-arrow", size: 17 }));
}

// src/client/leaderboards.jsx
var names = {
  skill: "Skill",
  agent: "Agent",
  mcp: "MCP",
  workflow: "Workflow"
};
function Leaderboards({ boards, busy, filtered, onOpen, onCategory }) {
  const l = useGalleryText();
  return /* @__PURE__ */ import_react4.default.createElement("div", { className: "gal-leaderboards" }, Object.entries(names).map(([type, label]) => {
    const board = boards.find((b) => b.type === type) || {
      items: [],
      total: 0
    };
    const maximum = board.items[0]?.usageCount || 0;
    return /* @__PURE__ */ import_react4.default.createElement(
      "section",
      {
        key: type,
        className: `gal-board ${type}`,
        "aria-label": l("{0} \u8C03\u7528\u699C", label)
      },
      /* @__PURE__ */ import_react4.default.createElement("header", { className: "gal-board-head" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "gal-board-icon" }, /* @__PURE__ */ import_react4.default.createElement(Glyph, { name: type, size: 26 })), /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("h2", null, l(label)), /* @__PURE__ */ import_react4.default.createElement("span", null, board.total, l(" \u4E2A\u8D44\u6E90"))), /* @__PURE__ */ import_react4.default.createElement("span", { className: "gal-board-top" }, "TOP 10")),
      /* @__PURE__ */ import_react4.default.createElement("div", { className: "gal-board-columns" }, /* @__PURE__ */ import_react4.default.createElement("span", null, l("\u6392\u540D / \u8D44\u6E90")), /* @__PURE__ */ import_react4.default.createElement("span", null, l("\u8C03\u7528\u6B21\u6570"))),
      board.items.length ? /* @__PURE__ */ import_react4.default.createElement("ol", { className: "gal-board-list" }, board.items.map((r, i) => /* @__PURE__ */ import_react4.default.createElement("li", { key: r.id }, /* @__PURE__ */ import_react4.default.createElement(
        "button",
        {
          className: `gal-rank-row rank-${i + 1}`,
          disabled: busy,
          onClick: () => onOpen(r),
          title: l("{0} \xB7 {1} \xB7 \u7D2F\u8BA1\u8C03\u7528 {2} \u6B21", r.name, r.creator?.username || l("\u672A\u8BB0\u5F55"), r.usageCount ?? 0)
        },
        /* @__PURE__ */ import_react4.default.createElement("span", { className: "gal-rank-number" }, i === 0 && /* @__PURE__ */ import_react4.default.createElement(Glyph, { name: "trophy", size: 16 }), /* @__PURE__ */ import_react4.default.createElement("span", null, String(i + 1).padStart(2, "0"))),
        /* @__PURE__ */ import_react4.default.createElement("span", { className: "gal-rank-info" }, /* @__PURE__ */ import_react4.default.createElement("strong", null, r.name), /* @__PURE__ */ import_react4.default.createElement("span", { className: "gal-rank-author" }, /* @__PURE__ */ import_react4.default.createElement(Glyph, { name: "user", size: 12 }), r.creator?.username || l("\u672A\u8BB0\u5F55")), /* @__PURE__ */ import_react4.default.createElement("span", { className: "gal-rank-track", "aria-hidden": "true" }, /* @__PURE__ */ import_react4.default.createElement(
          "span",
          {
            style: {
              width: `${maximum ? Math.max(0, Math.min(100, (r.usageCount || 0) / maximum * 100)) : 0}%`
            }
          }
        ))),
        /* @__PURE__ */ import_react4.default.createElement(
          "span",
          {
            className: "gal-rank-count",
            "aria-label": l("\u7D2F\u8BA1\u8C03\u7528 {0} \u6B21", r.usageCount ?? 0)
          },
          (r.usageCount ?? 0).toLocaleString(l.language)
        )
      )))) : /* @__PURE__ */ import_react4.default.createElement("div", { className: "gal-board-empty" }, /* @__PURE__ */ import_react4.default.createElement(Glyph, { name: type, size: 36 }), /* @__PURE__ */ import_react4.default.createElement("p", null, filtered ? l("\u6CA1\u6709\u5339\u914D\u7684\u8D44\u6E90") : l("\u6682\u65E0\u8D44\u6E90"))),
      /* @__PURE__ */ import_react4.default.createElement("button", { className: "gal-board-more", onClick: () => onCategory(type) }, l("\u67E5\u770B "), l(label), /* @__PURE__ */ import_react4.default.createElement(Glyph, { name: "arrow", size: 16 }))
    );
  }));
}

// src/client/gallery-trigger.mjs
function createGalleryTrigger(remote, icon, getText = () => createGalleryText("zh")) {
  return {
    trigger: "/",
    name: "Gallery",
    order: 1,
    async candidates(session, { query, signal }) {
      const key = query.toLowerCase();
      if (key !== "gallery" && !key.startsWith("gallery/")) {
        return "gallery".startsWith(key) ? [
          {
            name: "gallery",
            label: "Gallery",
            description: getText()("\u9009\u62E9 Gallery Skill"),
            icon,
            value: "open",
            drill: true
          }
        ] : [];
      }
      const result = await remote.uiSkillCatalog();
      signal?.throwIfAborted();
      if (result?.ok === false)
        throw new Error(getText()(result.error?.message || "\u65E0\u6CD5\u8BFB\u53D6 Gallery Skill"));
      const rows = result?.ok === true ? result.value : result;
      const search = key.startsWith("gallery/") ? key.slice(8) : "";
      return rows.filter(
        (r) => `${r.label} ${r.description}`.toLowerCase().includes(search)
      ).map((r) => ({
        name: r.label,
        description: r.description,
        icon,
        value: r.name
      }));
    },
    header(session, { query }) {
      return query.toLowerCase().startsWith("gallery") ? [{ label: "Gallery Skills", value: "open", current: true }] : void 0;
    },
    onPick({ candidate }) {
      if (candidate.value === "open")
        return { text: "/gallery/", continue: true };
      if (!/^gskill-[a-f0-9]{32}$/.test(candidate.value || "")) return;
      return { text: `/${candidate.value} ` };
    },
    async matchEnter(session, line) {
      if (line === "/gallery" || line === "/gallery/")
        return { text: "/gallery/", continue: true };
    }
  };
}

// src/client/resource-id.mjs
function createResourceIdentifier(type, cryptoApi = globalThis.crypto) {
  const bytes = new Uint8Array(12);
  if (typeof cryptoApi?.getRandomValues === "function") cryptoApi.getRandomValues(bytes);
  else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  return `${type}-${Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("")}`;
}

// src/client/resource-basics.jsx
var import_react5 = __toESM(require("react"), 1);
function ResourceBasics({ name, onName, description, onDescription, identifier, onIdentifier, identifierMax = 64, busy = false }) {
  const l = useGalleryText();
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "gal-skill-fields gal-resource-basics" }, /* @__PURE__ */ import_react5.default.createElement("label", null, l("\u540D\u79F0"), /* @__PURE__ */ import_react5.default.createElement("input", { "aria-label": l("\u540D\u79F0"), maxLength: 160, value: name, disabled: busy, placeholder: l("\u4E3A\u8D44\u6E90\u8D77\u4E00\u4E2A\u4FBF\u4E8E\u8BC6\u522B\u7684\u540D\u79F0"), onChange: (e) => onName(e.target.value) })), /* @__PURE__ */ import_react5.default.createElement("label", null, l("\u63CF\u8FF0"), /* @__PURE__ */ import_react5.default.createElement("textarea", { "aria-label": l("\u63CF\u8FF0"), rows: 4, maxLength: 1024, value: description, disabled: busy, placeholder: l("\u8BF4\u660E\u5B83\u80FD\u505A\u4EC0\u4E48\uFF0C\u4EE5\u53CA\u4EC0\u4E48\u65F6\u5019\u4F7F\u7528"), onChange: (e) => onDescription(e.target.value) })), /* @__PURE__ */ import_react5.default.createElement("p", null, l("\u540D\u79F0\u7528\u4E8E\u5C55\u793A\uFF0C\u63CF\u8FF0\u7528\u4E8E\u5E2E\u52A9\u7528\u6237\u548C Agent \u5224\u65AD\u4F55\u65F6\u4F7F\u7528\u3002")), /* @__PURE__ */ import_react5.default.createElement("details", null, /* @__PURE__ */ import_react5.default.createElement("summary", null, l("\u9AD8\u7EA7\u8BBE\u7F6E")), /* @__PURE__ */ import_react5.default.createElement("label", null, l("\u8C03\u7528\u6807\u8BC6"), /* @__PURE__ */ import_react5.default.createElement("input", { "aria-label": l("\u8C03\u7528\u6807\u8BC6"), maxLength: identifierMax, value: identifier, disabled: busy, onChange: (e) => onIdentifier(e.target.value) })), /* @__PURE__ */ import_react5.default.createElement("p", null, l("\u7528\u4E8E\u7CFB\u7EDF\u8C03\u7528\uFF0C\u5DF2\u81EA\u52A8\u751F\u6210\uFF0C\u4E00\u822C\u65E0\u9700\u4FEE\u6539\u3002"))));
}

// src/client/resource-cover.jsx
var import_react6 = __toESM(require("react"), 1);
var covers = [
  { id: "writing", label: "\u5199\u4F5C\u4E0E\u6587\u6863", keywords: /写作|周报|文档|总结|摘要|writing|document|summary/, hue: 36, path: "M13 5h20l9 9v29H13z M33 5v10h9 M20 23h15m-15 7h15m-15 7h10" },
  { id: "code", label: "\u5F00\u53D1\u4E0E\u5BA1\u67E5", keywords: /代码|开发|审查|编程|code|review|github|gitlab/, hue: 229, path: "M18 12 6 24l12 12m12-24 12 12-12 12M28 8l-8 32" },
  { id: "data", label: "\u6570\u636E\u4E0E\u5206\u6790", keywords: /数据|分析|表格|数据库|data|analytics|sql|spreadsheet/, hue: 163, path: "M6 6v36h36M12 36V24h7v12m5 0V16h7v20m5 0V9h7v27" },
  { id: "language", label: "\u8BED\u8A00\u4E0E\u7FFB\u8BD1", keywords: /翻译|语言|多语|translation|translate|language/, hue: 284, path: "M5 8h24v19H16l-7 6v-6H5z M24 32h8l7 6v-6h5V17H34M11 17h12m-6-4v9" },
  { id: "search", label: "\u641C\u7D22\u4E0E\u7814\u7A76", keywords: /搜索|检索|研究|调研|search|research|browse/, hue: 195, path: "M34 20a14 14 0 1 1-28 0 14 14 0 1 1 28 0m-4 10 12 12M13 20h14m-7-7v14" },
  { id: "automation", label: "\u8FDE\u63A5\u4E0E\u81EA\u52A8\u5316", keywords: /连接|自动化|集成|接口|automation|connector|integration|api/, hue: 326, path: "M7 7h12v12H7z M29 29h12v12H29z M13 19v10a6 6 0 0 0 6 6h10M35 29V19a6 6 0 0 0-6-6h-4" }
];
var hasResourceCover = (type) => ["skill", "agent", "mcp", "workflow"].includes(type);
function resolveCover(resource) {
  const selected = resource.cover ?? resource.metadata?.cover;
  const subject = [...resource.tags ?? [], resource.name, resource.description].join(" ").toLowerCase();
  const cover = covers.find((item) => item.id === selected) ?? covers.find((item) => item.keywords.test(subject));
  if (cover) return cover;
  const name = resource.name?.trim() || resource.type;
  let hash = 0;
  for (const character of name) hash = hash * 31 + character.codePointAt(0) >>> 0;
  return { hue: [35, 165, 197, 231, 276, 328][hash % 6], initial: [...name][0].toUpperCase() };
}
function CoverDrawing({ cover }) {
  return /* @__PURE__ */ import_react6.default.createElement("svg", { viewBox: "0 0 48 48", "aria-hidden": "true" }, cover.path ? /* @__PURE__ */ import_react6.default.createElement("path", { d: cover.path, fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }) : /* @__PURE__ */ import_react6.default.createElement("text", { x: "24", y: "25", textAnchor: "middle", dominantBaseline: "central", fill: "currentColor", fontSize: "30", fontWeight: "650" }, cover.initial));
}
function ResourceCover({ resource }) {
  if (!hasResourceCover(resource.type)) return /* @__PURE__ */ import_react6.default.createElement(ResourceVisual, { type: resource.type });
  const cover = resolveCover(resource);
  return /* @__PURE__ */ import_react6.default.createElement("span", { className: "gal-resource-visual gal-purpose-cover", style: { "--cover-hue": cover.hue }, "aria-hidden": "true" }, /* @__PURE__ */ import_react6.default.createElement("span", { className: "gal-visual-type" }, /* @__PURE__ */ import_react6.default.createElement(Glyph, { name: resource.type, size: 14 }), { skill: "Skill", agent: "Agent", mcp: "MCP", workflow: "Workflow" }[resource.type]), /* @__PURE__ */ import_react6.default.createElement("span", { className: "gal-purpose-drawing" }, /* @__PURE__ */ import_react6.default.createElement(CoverDrawing, { cover })));
}
function ResourceCoverPicker({ resource, onChange }) {
  const l = useGalleryText();
  const value = covers.some(({ id }) => id === resource.cover) ? resource.cover : "";
  return /* @__PURE__ */ import_react6.default.createElement("div", { className: "gal-cover-picker" }, /* @__PURE__ */ import_react6.default.createElement("label", null, l("\u5C01\u9762"), /* @__PURE__ */ import_react6.default.createElement("select", { value, onChange: (event) => onChange(event.target.value) }, /* @__PURE__ */ import_react6.default.createElement("option", { value: "" }, l("\u6309\u7528\u9014\u81EA\u52A8\u9009\u62E9")), covers.map(({ id, label }) => /* @__PURE__ */ import_react6.default.createElement("option", { key: id, value: id }, l(label))))), /* @__PURE__ */ import_react6.default.createElement(ResourceCover, { resource }));
}
function withResourceCover(metadata, cover) {
  const { cover: previous, ...rest } = metadata ?? {};
  return cover ? { ...rest, cover } : rest;
}

// src/client/mcp-wizard.jsx
var import_react8 = __toESM(require("react"), 1);

// src/client/modal.jsx
var import_react7 = __toESM(require("react"), 1);
function Modal({
  children,
  onClose,
  confirmation = false,
  variant = ""
}) {
  const root = (0, import_react7.useRef)(null);
  const close = (0, import_react7.useRef)(onClose);
  close.current = onClose;
  (0, import_react7.useEffect)(() => {
    const overlay = root.current;
    const dialog = overlay.querySelector(
      '[role="dialog"], [role="alertdialog"]'
    );
    const previous = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    if (variant === "paper-detail") document.body.style.overflow = "hidden";
    const focusable = () => [
      ...dialog.querySelectorAll(
        'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), summary, [tabindex="0"]'
      )
    ].filter((el) => el.getClientRects().length && el.type !== "file");
    const initial2 = dialog.querySelector(
      '[autofocus], input:not([type="file"]):not(:disabled)'
    ) || focusable()[0] || dialog;
    initial2.focus();
    function handleKey(event) {
      const overlays = document.querySelectorAll("[data-gallery-modal]");
      if (overlays[overlays.length - 1] !== overlay) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close.current?.();
      }
      if (event.key === "Tab") {
        const controls = focusable();
        const first = controls[0], last = controls[controls.length - 1];
        if (!first) {
          event.preventDefault();
          dialog.focus();
        } else if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      if (variant === "paper-detail")
        document.body.style.overflow = oldOverflow;
      if (previous?.isConnected) previous.focus();
    };
  }, []);
  return /* @__PURE__ */ import_react7.default.createElement(
    "div",
    {
      ref: root,
      "data-gallery-modal": true,
      onMouseDown: variant === "paper-detail" ? (event) => {
        if (event.target === event.currentTarget) close.current?.();
      } : void 0,
      className: confirmation ? "gal-overlay gal-confirm-overlay" : variant === "paper-detail" ? "gal-overlay gal-paper-detail-overlay" : "gal-overlay"
    },
    children
  );
}

// src/client/mcp-wizard.jsx
var steps = ["\u57FA\u672C\u4FE1\u606F", "\u8FDE\u63A5\u914D\u7F6E\u4E0E\u6D4B\u8BD5", "\u68C0\u67E5\u4FDD\u5B58"];
var parseLines = (value) => value.split("\n").map((x) => x.trim()).filter(Boolean);
function McpWizard({ resource, onClose, onSave, onCheck }) {
  const l = useGalleryText();
  const [cover, setCover] = (0, import_react8.useState)(resource?.metadata?.cover ?? "");
  const saved = resource?.metadata?.mcp || {};
  const [step, setStep] = (0, import_react8.useState)(0), [name, setName] = (0, import_react8.useState)(resource?.name || ""), [description, setDescription] = (0, import_react8.useState)(resource?.description || ""), [serverName, setServerName] = (0, import_react8.useState)(
    () => saved.serverName || createResourceIdentifier("mcp")
  ), [transport, setTransport] = (0, import_react8.useState)(saved.transport || "stdio"), [command, setCommand] = (0, import_react8.useState)(saved.command || ""), [args, setArgs] = (0, import_react8.useState)((saved.args || []).join("\n")), [cwd, setCwd] = (0, import_react8.useState)(saved.cwd || ""), [url, setUrl] = (0, import_react8.useState)(saved.url || ""), [authType, setAuthType] = (0, import_react8.useState)(
    saved.authType || (saved.credentialKeys?.length || Object.keys(saved.envRefs || {}).length ? "headers" : "none")
  ), [token, setToken] = (0, import_react8.useState)(""), [entries, setEntries] = (0, import_react8.useState)(
    () => [
      .../* @__PURE__ */ new Set([
        ...saved.credentialKeys || [],
        ...Object.keys(saved.envRefs || {})
      ])
    ].filter(
      (key) => !(saved.authType === "bearer" && key.toLowerCase() === "authorization")
    ).map((key) => ({
      key,
      value: "",
      saved: resource?.mcpCredentialKeys?.includes(key) || false
    }))
  ), [tags, setTags] = (0, import_react8.useState)((resource?.tags || []).join(", ")), [testResult, setTestResult] = (0, import_react8.useState)(
    Object.keys(saved.envRefs || {}).length ? null : resource?.metadata?.mcpVerification ?? null
  ), [error, setError] = (0, import_react8.useState)(""), [busy, setBusy] = (0, import_react8.useState)(false);
  const heading = (0, import_react8.useRef)(null);
  (0, import_react8.useEffect)(() => {
    heading.current?.focus();
  }, [step]);
  const validName = !!name.trim() && name.length <= 160 && !!description.trim();
  const validServer = /^[A-Za-z0-9_-]{1,32}$/.test(serverName);
  const tokenSaved = resource?.mcpCredentialKeys?.includes("Authorization") || false;
  const directEntries = transport === "streamable-http" && authType === "none" ? [] : transport === "streamable-http" && authType === "bearer" ? [{ key: "Authorization", value: token, saved: tokenSaved }] : entries.filter((entry) => entry.key.trim() || entry.value);
  const dirty = useDraftChanges({ name, description, serverName, transport, command, args, cwd, url, authType, credentials: directEntries.map(({ key, value }) => ({ key, value })), tags, cover });
  const requestClose = () => onClose(dirty);
  const validCredentials = directEntries.every(
    (entry) => (transport === "stdio" ? /^[A-Za-z_][A-Za-z0-9_]*$/.test(entry.key.trim()) : /^[A-Za-z0-9!#$%&'*+.^_`|~-]+$/.test(entry.key.trim())) && (entry.value.trim() || entry.saved)
  ) && new Set(
    directEntries.map(
      (entry) => transport === "stdio" ? entry.key.trim() : entry.key.trim().toLowerCase()
    )
  ).size === directEntries.length;
  const validConnection = validServer && validCredentials && (transport === "stdio" ? !!command.trim() : /^https?:\/\/[^\s/]+/.test(url));
  function credentialValues() {
    return Object.fromEntries(
      directEntries.filter((entry) => entry.value).map((entry) => [
        entry.key.trim(),
        transport === "streamable-http" && authType === "bearer" ? `Bearer ${entry.value.trim().replace(/^Bearer\s+/i, "")}` : entry.value
      ])
    );
  }
  function config() {
    return {
      serverName,
      transport,
      envRefs: {},
      credentialKeys: directEntries.map((entry) => entry.key.trim()),
      ...transport === "streamable-http" ? { authType } : {},
      ...transport === "stdio" ? { command, args: parseLines(args), cwd } : { url }
    };
  }
  function editEntry(index, key, value) {
    setEntries(
      (rows) => rows.map(
        (entry, i) => i === index ? {
          ...entry,
          [key]: value,
          ...key === "key" ? { saved: false } : {}
        } : entry
      )
    );
    setTestResult(null);
  }
  function change(setter) {
    return (e) => {
      setter(e.target.value);
      setTestResult(null);
    };
  }
  const parsedTags = [
    ...new Set(
      tags.split(/[,，]/).map((x) => x.trim()).filter(Boolean)
    )
  ];
  async function check4() {
    setBusy(true);
    setError("");
    try {
      const result = await onCheck({
        ...config(),
        credentials: credentialValues(),
        ...resource?.id ? { resourceId: resource.id } : {}
      });
      setTestResult({ ...result, checkedAt: (/* @__PURE__ */ new Date()).toISOString() });
    } catch (e) {
      setTestResult(null);
      setError(e?.rpcError?.message || e.message || String(e));
    } finally {
      setBusy(false);
    }
  }
  async function save() {
    setBusy(true);
    setError("");
    try {
      const data = config();
      await onSave({
        type: "mcp",
        mcpCredentials: credentialValues(),
        name: name.trim(),
        description: description.trim(),
        tags: parsedTags,
        metadata: {
          ...withResourceCover(resource?.metadata, cover),
          mcp: data,
          mcpVerification: testResult ? { checkedAt: testResult.checkedAt } : null
        },
        references: resource?.references || [],
        files: [
          {
            path: "mcp.json",
            encoding: "utf8",
            content: JSON.stringify(data, null, 2) + "\n"
          }
        ]
      });
    } catch (e) {
      setError(e?.rpcError?.message || e.message || String(e));
      setBusy(false);
    }
  }
  return /* @__PURE__ */ import_react8.default.createElement(Modal, { onClose: () => !busy && requestClose() }, /* @__PURE__ */ import_react8.default.createElement(
    "section",
    {
      className: "gal-dialog gal-skill-wizard",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": resource ? l("\u7F16\u8F91 MCP") : l("\u65B0\u5EFA MCP"),
      tabIndex: -1
    },
    /* @__PURE__ */ import_react8.default.createElement("header", { className: "gal-dialog-head" }, /* @__PURE__ */ import_react8.default.createElement("h2", null, /* @__PURE__ */ import_react8.default.createElement(Glyph, { name: "mcp" }), " ", resource ? l("\u7F16\u8F91 MCP") : l("\u65B0\u5EFA MCP")), /* @__PURE__ */ import_react8.default.createElement("button", { "aria-label": l("\u5173\u95ED\u7F16\u8F91"), disabled: busy, onClick: requestClose }, /* @__PURE__ */ import_react8.default.createElement(Glyph, { name: "close" }))),
    /* @__PURE__ */ import_react8.default.createElement("nav", { className: "gal-skill-steps gal-three-steps", "aria-label": l("\u521B\u5EFA\u8FDB\u5EA6") }, steps.map((title, i) => /* @__PURE__ */ import_react8.default.createElement(
      "button",
      {
        key: title,
        "aria-current": step === i ? "step" : void 0,
        disabled: busy || i > 0 && !validName || i > 1 && !validConnection,
        onClick: () => setStep(i)
      },
      /* @__PURE__ */ import_react8.default.createElement("span", null, i < step ? "\u2713" : i + 1),
      l(title)
    ))),
    /* @__PURE__ */ import_react8.default.createElement("div", { className: "gal-dialog-body gal-skill-layout" }, /* @__PURE__ */ import_react8.default.createElement("main", null, /* @__PURE__ */ import_react8.default.createElement("h3", { ref: heading, tabIndex: -1 }, l(steps[step])), step === 0 && /* @__PURE__ */ import_react8.default.createElement(
      ResourceBasics,
      {
        name,
        onName: setName,
        description,
        onDescription: setDescription,
        identifier: serverName,
        onIdentifier: (value) => {
          setServerName(value);
          setTestResult(null);
        },
        identifierMax: 32,
        busy
      }
    ), step === 1 && /* @__PURE__ */ import_react8.default.createElement("div", { className: "gal-skill-fields" }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "gal-mcp-transport" }, /* @__PURE__ */ import_react8.default.createElement(
      "button",
      {
        "aria-pressed": transport === "stdio",
        onClick: () => {
          setTransport("stdio");
          setTestResult(null);
        }
      },
      /* @__PURE__ */ import_react8.default.createElement(Glyph, { name: "settings" }),
      l(" \u672C\u5730\u8FDB\u7A0B")
    ), /* @__PURE__ */ import_react8.default.createElement(
      "button",
      {
        "aria-pressed": transport === "streamable-http",
        onClick: () => {
          setTransport("streamable-http");
          setTestResult(null);
        }
      },
      /* @__PURE__ */ import_react8.default.createElement(Glyph, { name: "link" }),
      l(" \u8FDC\u7A0B HTTP")
    )), transport === "stdio" ? /* @__PURE__ */ import_react8.default.createElement(import_react8.default.Fragment, null, /* @__PURE__ */ import_react8.default.createElement("label", null, l("\u542F\u52A8\u547D\u4EE4"), /* @__PURE__ */ import_react8.default.createElement(
      "input",
      {
        "aria-label": l("\u542F\u52A8\u547D\u4EE4"),
        value: command,
        onChange: change(setCommand),
        placeholder: "npx"
      }
    )), /* @__PURE__ */ import_react8.default.createElement("label", null, l("\u53C2\u6570\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09"), /* @__PURE__ */ import_react8.default.createElement(
      "textarea",
      {
        "aria-label": l("\u542F\u52A8\u53C2\u6570"),
        rows: 4,
        value: args,
        onChange: change(setArgs),
        placeholder: "-y\\n@modelcontextprotocol/server-filesystem"
      }
    )), /* @__PURE__ */ import_react8.default.createElement("label", null, l("\u5DE5\u4F5C\u76EE\u5F55\uFF08\u9009\u586B\uFF09"), /* @__PURE__ */ import_react8.default.createElement(
      "input",
      {
        "aria-label": l("\u5DE5\u4F5C\u76EE\u5F55"),
        value: cwd,
        onChange: change(setCwd),
        placeholder: l("\u7559\u7A7A\u4F7F\u7528 DSH \u9ED8\u8BA4\u76EE\u5F55")
      }
    ))) : /* @__PURE__ */ import_react8.default.createElement("label", null, l("Streamable HTTP \u5730\u5740"), /* @__PURE__ */ import_react8.default.createElement(
      "input",
      {
        "aria-label": l("MCP \u5730\u5740"),
        type: "url",
        value: url,
        onChange: change(setUrl),
        placeholder: "https://example.com/mcp"
      }
    )), Object.keys(saved.envRefs || {}).length > 0 && /* @__PURE__ */ import_react8.default.createElement("p", { role: "note" }, l("\u6B64\u8D44\u6E90\u539F\u6765\u5F15\u7528\u5BBF\u4E3B\u73AF\u5883\u53D8\u91CF\u3002\u5B57\u6BB5\u540D\u5DF2\u4FDD\u7559\uFF0C\u8BF7\u586B\u5199\u5B9E\u9645\u8BA4\u8BC1\u503C\u540E\u4FDD\u5B58\uFF0C\u6216\u79FB\u9664\u4E0D\u518D\u4F7F\u7528\u7684\u5B57\u6BB5\u3002")), /* @__PURE__ */ import_react8.default.createElement(import_react8.default.Fragment, null, transport === "streamable-http" && /* @__PURE__ */ import_react8.default.createElement("label", null, l("\u8BA4\u8BC1\u65B9\u5F0F"), /* @__PURE__ */ import_react8.default.createElement(
      "select",
      {
        "aria-label": l("HTTP \u8BA4\u8BC1\u65B9\u5F0F"),
        value: authType,
        disabled: busy,
        onChange: change(setAuthType)
      },
      /* @__PURE__ */ import_react8.default.createElement("option", { value: "none" }, l("\u65E0\u9700\u8BA4\u8BC1")),
      /* @__PURE__ */ import_react8.default.createElement("option", { value: "bearer" }, "Bearer Token"),
      /* @__PURE__ */ import_react8.default.createElement("option", { value: "headers" }, l("\u81EA\u5B9A\u4E49\u8BF7\u6C42\u5934 / API Key"))
    )), transport === "streamable-http" && authType === "bearer" ? /* @__PURE__ */ import_react8.default.createElement("label", null, "Token", /* @__PURE__ */ import_react8.default.createElement(
      "input",
      {
        "aria-label": "Bearer Token",
        type: "password",
        autoComplete: "new-password",
        value: token,
        disabled: busy,
        onChange: change(setToken),
        placeholder: tokenSaved ? l("\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u7EE7\u7EED\u4F7F\u7528\uFF1B\u586B\u5199\u53EF\u66FF\u6362") : l("\u7C98\u8D34 Token\uFF0C\u65E0\u9700\u586B\u5199 Bearer \u524D\u7F00")
      }
    ), tokenSaved && /* @__PURE__ */ import_react8.default.createElement("small", null, l("\u5DF2\u4FDD\u5B58 Token\uFF0C\u539F\u503C\u4E0D\u56DE\u663E\u3002"))) : (transport === "stdio" || authType === "headers") && /* @__PURE__ */ import_react8.default.createElement("div", { className: "gal-mcp-credentials" }, /* @__PURE__ */ import_react8.default.createElement("p", null, transport === "stdio" ? l("\u586B\u5199\u670D\u52A1\u8FDB\u7A0B\u9700\u8981\u7684\u73AF\u5883\u53D8\u91CF\u53CA\u5176\u5B9E\u9645\u503C\u3002") : l("\u586B\u5199\u8BF7\u6C42\u5934\u540D\u79F0\u53CA\u5176\u5B8C\u6574\u503C\uFF0C\u4F8B\u5982 X-API-Key\u3002")), entries.map((entry, index) => /* @__PURE__ */ import_react8.default.createElement("div", { className: "gal-mcp-credential-row", key: index }, /* @__PURE__ */ import_react8.default.createElement("label", null, transport === "stdio" ? l("\u53D8\u91CF\u540D") : l("\u8BF7\u6C42\u5934\u540D\u79F0"), /* @__PURE__ */ import_react8.default.createElement(
      "input",
      {
        "aria-label": l("\u8BA4\u8BC1\u5B57\u6BB5 {0}", index + 1),
        autoComplete: "off",
        value: entry.key,
        disabled: busy,
        onChange: (e) => editEntry(index, "key", e.target.value),
        placeholder: transport === "stdio" ? "API_KEY" : "X-API-Key"
      }
    )), /* @__PURE__ */ import_react8.default.createElement("label", null, l("\u503C"), /* @__PURE__ */ import_react8.default.createElement(
      "input",
      {
        "aria-label": l("\u8BA4\u8BC1\u503C {0}", index + 1),
        type: "password",
        autoComplete: "new-password",
        value: entry.value,
        disabled: busy,
        onChange: (e) => editEntry(index, "value", e.target.value),
        placeholder: entry.saved ? l("\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u4FDD\u7559") : l("\u586B\u5199\u5B9E\u9645\u503C")
      }
    )), /* @__PURE__ */ import_react8.default.createElement(
      "button",
      {
        type: "button",
        disabled: busy,
        "aria-label": l("\u5220\u9664\u8BA4\u8BC1\u5B57\u6BB5 {0}", index + 1),
        onClick: () => {
          setEntries(
            (rows) => rows.filter((_, i) => i !== index)
          );
          setTestResult(null);
        }
      },
      /* @__PURE__ */ import_react8.default.createElement(Glyph, { name: "trash", size: 16 })
    ))), /* @__PURE__ */ import_react8.default.createElement(
      "button",
      {
        type: "button",
        disabled: busy || entries.length >= 32,
        onClick: () => {
          setEntries((rows) => [
            ...rows,
            { key: "", value: "", saved: false }
          ]);
          setTestResult(null);
        }
      },
      /* @__PURE__ */ import_react8.default.createElement(Glyph, { name: "plus", size: 16 }),
      l("\u6DFB\u52A0"),
      transport === "stdio" ? l("\u73AF\u5883\u53D8\u91CF") : l("\u8BF7\u6C42\u5934")
    )), /* @__PURE__ */ import_react8.default.createElement("p", null, l("\u8BA4\u8BC1\u503C\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D DSH \u4E3B\u673A\uFF0C\u4E0D\u663E\u793A\u5728\u8D44\u6E90\u6587\u4EF6\u3001\u5BFC\u51FA\u5305\u548C\u6A21\u578B\u63D0\u793A\u8BCD\u4E2D\u3002\u7F16\u8F91\u65F6\u7559\u7A7A\u4FDD\u7559\u5DF2\u4FDD\u5B58\u7684\u503C\uFF0C\u5220\u9664\u5B57\u6BB5\u6216\u5173\u95ED\u8BA4\u8BC1\u5C06\u5728\u4FDD\u5B58\u540E\u79FB\u9664\u3002"))), /* @__PURE__ */ import_react8.default.createElement("p", null, l("\u8FDE\u63A5\u6D4B\u8BD5\u4F1A\u5C1D\u8BD5\u542F\u52A8\u6216\u8BBF\u95EE\u8BE5\u670D\u52A1\uFF0C\u5E76\u8BFB\u53D6\u5B83\u63D0\u4F9B\u7684\u5DE5\u5177\u3002\u5B8C\u6210\u540E\u4F1A\u65AD\u5F00\u6D4B\u8BD5\u8FDE\u63A5\u3002")), /* @__PURE__ */ import_react8.default.createElement(
      "button",
      {
        className: "gal-primary",
        disabled: busy || !validConnection,
        onClick: check4
      },
      /* @__PURE__ */ import_react8.default.createElement(Glyph, { name: "refresh" }),
      busy ? l("\u68C0\u67E5\u4E2D\u2026") : l("\u68C0\u67E5\u8FDE\u63A5")
    ), testResult && /* @__PURE__ */ import_react8.default.createElement("div", { className: "gal-mcp-result", role: "status" }, /* @__PURE__ */ import_react8.default.createElement("strong", null, l("\u2713 \u8FDE\u63A5\u6210\u529F"), testResult.tools && l(" \xB7 {0} \u4E2A\u5DE5\u5177", testResult.tools.length)), testResult.tools?.map((tool) => /* @__PURE__ */ import_react8.default.createElement("p", { key: tool.name }, /* @__PURE__ */ import_react8.default.createElement(Glyph, { name: "mcp", size: 15 }), /* @__PURE__ */ import_react8.default.createElement("b", null, tool.name), tool.description && /* @__PURE__ */ import_react8.default.createElement("span", null, tool.description)))), /* @__PURE__ */ import_react8.default.createElement("p", null, l("\u4E5F\u53EF\u4EE5\u8DF3\u8FC7\u68C0\u67E5\uFF0C\u4FDD\u5B58\u4E3A\u5F85\u9A8C\u8BC1\u914D\u7F6E\u3002"))), step === 2 && /* @__PURE__ */ import_react8.default.createElement("div", { className: "gal-skill-fields" }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "gal-skill-summary" }, /* @__PURE__ */ import_react8.default.createElement(Glyph, { name: "mcp", size: 36 }), /* @__PURE__ */ import_react8.default.createElement("h2", null, name), /* @__PURE__ */ import_react8.default.createElement("p", null, description), /* @__PURE__ */ import_react8.default.createElement("span", null, serverName, " \xB7", " ", transport === "stdio" ? l("\u672C\u5730\u8FDB\u7A0B") : l("\u8FDC\u7A0B HTTP"))), /* @__PURE__ */ import_react8.default.createElement(
      ResourceCoverPicker,
      {
        resource: {
          type: "mcp",
          name,
          description,
          tags: tags.split(/[,，]/),
          cover
        },
        onChange: setCover
      }
    ), /* @__PURE__ */ import_react8.default.createElement("label", null, l("\u6807\u7B7E\uFF08\u9009\u586B\uFF09"), /* @__PURE__ */ import_react8.default.createElement(
      "input",
      {
        "aria-label": l("\u6807\u7B7E"),
        value: tags,
        onChange: (e) => setTags(e.target.value),
        placeholder: l("\u4F8B\u5982\uFF1A\u6587\u4EF6\uFF0C\u641C\u7D22")
      }
    )), /* @__PURE__ */ import_react8.default.createElement("p", null, testResult ? l("\u2713 \u5DF2\u901A\u8FC7\u8FDE\u63A5\u6D4B\u8BD5") : l("\u672A\u9A8C\u8BC1 \xB7 \u4FDD\u5B58\u540E\u53EF\u91CD\u65B0\u68C0\u67E5\u8FDE\u63A5")), /* @__PURE__ */ import_react8.default.createElement("details", null, /* @__PURE__ */ import_react8.default.createElement("summary", null, l("\u67E5\u770B mcp.json")), /* @__PURE__ */ import_react8.default.createElement("pre", { className: "gal-skill-preview" }, (() => {
      try {
        return JSON.stringify(config(), null, 2);
      } catch {
        return l("\u8BF7\u68C0\u67E5\u8BA4\u8BC1\u4FE1\u606F\u683C\u5F0F");
      }
    })()))), error && /* @__PURE__ */ import_react8.default.createElement("p", { role: "alert", className: "gal-error" }, l(error))), /* @__PURE__ */ import_react8.default.createElement("details", { open: true, className: "gal-skill-tree" }, /* @__PURE__ */ import_react8.default.createElement("summary", null, l("\u6587\u4EF6\u7ED3\u6784")), /* @__PURE__ */ import_react8.default.createElement("strong", null, /* @__PURE__ */ import_react8.default.createElement(Glyph, { name: "folder" }), " ", serverName || "my-mcp", "/"), /* @__PURE__ */ import_react8.default.createElement("div", null, /* @__PURE__ */ import_react8.default.createElement(Glyph, { name: "file" }), " mcp.json"))),
    /* @__PURE__ */ import_react8.default.createElement("footer", { className: "gal-skill-footer" }, /* @__PURE__ */ import_react8.default.createElement(
      "button",
      {
        disabled: busy,
        onClick: step ? () => setStep(step - 1) : requestClose
      },
      step ? l("\u4E0A\u4E00\u6B65") : l("\u53D6\u6D88")
    ), step < 2 ? /* @__PURE__ */ import_react8.default.createElement(
      "button",
      {
        className: "gal-primary",
        disabled: busy || step === 0 && !validName || step === 1 && !validConnection,
        onClick: () => setStep(step + 1)
      },
      l("\u4E0B\u4E00\u6B65 "),
      /* @__PURE__ */ import_react8.default.createElement(Glyph, { name: "arrow" })
    ) : /* @__PURE__ */ import_react8.default.createElement(
      "button",
      {
        className: "gal-primary",
        disabled: busy || parsedTags.length > 20 || parsedTags.some((x) => x.length > 40),
        onClick: save
      },
      busy ? l("\u4FDD\u5B58\u4E2D\u2026") : l("\u4FDD\u5B58 MCP")
    ))
  ));
}

// src/client/workflow-handoff-settings.jsx
var import_react9 = __toESM(require("react"), 1);
var lines = (value) => value.split("\n");
function WorkflowHandoffSettings({ task, tasks, onChange }) {
  const l = useGalleryText(), handoff = task.handoff || {};
  const output = handoff.outputFields !== void 0;
  const ordinary = !task.checkpoint && task.kind !== "archive";
  const [schemaText, setSchemaText] = (0, import_react9.useState)(
    () => handoff.outputSchema ? JSON.stringify(handoff.outputSchema, null, 2) : ""
  );
  const [schemaError, setSchemaError] = (0, import_react9.useState)("");
  const patch = (value) => onChange({ handoff: { ...handoff, ...value } });
  const sources = tasks.filter(
    (row) => task.dependencies.includes(row.id) && row.handoff?.outputFields !== void 0
  );
  const setInput = (source, fields) => patch({
    inputs: [
      ...(handoff.inputs || []).filter((input) => input.source !== source),
      { source, fields }
    ]
  });
  return /* @__PURE__ */ import_react9.default.createElement(
    "section",
    {
      className: "gal-flow-loop-settings",
      "aria-label": l("\u8D44\u6599\u4E0E JSON \u4EA4\u63A5")
    },
    /* @__PURE__ */ import_react9.default.createElement("h4", null, l("\u8D44\u6599\u4E0E JSON \u4EA4\u63A5")),
    /* @__PURE__ */ import_react9.default.createElement("label", null, l("\u8282\u70B9\u53C2\u8003\u8D44\u6599\uFF08\u6BCF\u884C\u4E00\u6761\uFF09"), /* @__PURE__ */ import_react9.default.createElement(
      "textarea",
      {
        "aria-label": l("\u8282\u70B9\u53C2\u8003\u8D44\u6599\uFF08\u6BCF\u884C\u4E00\u6761\uFF09"),
        rows: 3,
        value: (handoff.references || []).join("\n"),
        onBlur: () => patch({
          references: (handoff.references || []).map((value) => value.trim()).filter(Boolean)
        }),
        onChange: (event) => patch({ references: lines(event.target.value) })
      }
    )),
    ordinary && /* @__PURE__ */ import_react9.default.createElement(import_react9.default.Fragment, null, /* @__PURE__ */ import_react9.default.createElement("label", { className: "gal-flow-check" }, /* @__PURE__ */ import_react9.default.createElement(
      "input",
      {
        type: "checkbox",
        checked: handoff.directOnly === true,
        onChange: (event) => patch({ directOnly: event.target.checked || void 0 })
      }
    ), l("\u6D3E\u5DE5\u65F6\u4EC5\u4F20\u76F4\u63A5\u4E0A\u6E38\u7ED3\u679C\uFF08TeamFlow dev\uFF09")), /* @__PURE__ */ import_react9.default.createElement("label", { className: "gal-flow-check" }, /* @__PURE__ */ import_react9.default.createElement(
      "input",
      {
        type: "checkbox",
        "aria-label": l("\u8981\u6C42 JSON \u8F93\u51FA"),
        checked: output,
        onChange: (event) => {
          patch({
            outputFields: event.target.checked ? [] : void 0,
            outputSchema: void 0
          });
          setSchemaText("");
          setSchemaError("");
        }
      }
    ), l("\u8981\u6C42 JSON \u8F93\u51FA")), output && /* @__PURE__ */ import_react9.default.createElement(import_react9.default.Fragment, null, /* @__PURE__ */ import_react9.default.createElement("label", null, l("\u8F93\u51FA\u5B57\u6BB5\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09"), /* @__PURE__ */ import_react9.default.createElement(
      "textarea",
      {
        "aria-label": l("\u8F93\u51FA\u5B57\u6BB5\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09"),
        rows: 3,
        value: handoff.outputFields.join("\n"),
        onBlur: () => {
          const fields = handoff.outputFields.map((value) => value.trim()).filter(Boolean);
          const schema4 = handoff.outputSchema;
          const next = schema4 && typeof schema4 === "object" ? {
            ...schema4,
            properties: Object.fromEntries(
              Object.entries(schema4.properties || {}).filter(
                ([name]) => fields.includes(name)
              )
            ),
            required: fields
          } : schema4;
          patch({ outputFields: fields, outputSchema: next });
          if (next && typeof next === "object")
            setSchemaText(JSON.stringify(next, null, 2));
        },
        onChange: (event) => {
          const fields = lines(event.target.value);
          const schema4 = handoff.outputSchema;
          patch({
            outputFields: fields,
            ...schema4 && typeof schema4 === "object" ? {
              outputSchema: {
                ...schema4,
                properties: Object.fromEntries(
                  Object.entries(schema4.properties || {}).filter(
                    ([name]) => fields.includes(name)
                  )
                ),
                required: fields
              }
            } : {}
          });
          if (schema4 && typeof schema4 === "object")
            setSchemaText(
              JSON.stringify(
                {
                  ...schema4,
                  properties: Object.fromEntries(
                    Object.entries(schema4.properties || {}).filter(
                      ([name]) => fields.includes(name)
                    )
                  ),
                  required: fields
                },
                null,
                2
              )
            );
        }
      }
    )), /* @__PURE__ */ import_react9.default.createElement("p", null, l(
      "\u7559\u7A7A\u8868\u793A\u63D0\u4EA4 JSON \u5BF9\u8C61\uFF0C\u4E0D\u9650\u5B9A\u5B57\u6BB5\uFF1B\u5B57\u6BB5\u540D\u53EF\u7528\u4E8E\u4E0B\u6E38\u4EA4\u63A5\u3002"
    )), /* @__PURE__ */ import_react9.default.createElement("label", null, l("\u8F93\u51FA\u7C7B\u578B\u914D\u7F6E\uFF08JSON Schema\uFF0C\u53EF\u9009\uFF09"), /* @__PURE__ */ import_react9.default.createElement(
      "textarea",
      {
        "aria-label": l("\u8F93\u51FA\u7C7B\u578B\u914D\u7F6E\uFF08JSON Schema\uFF0C\u53EF\u9009\uFF09"),
        rows: 5,
        value: schemaText,
        onChange: (event) => {
          const text3 = event.target.value;
          setSchemaText(text3);
          try {
            const schema4 = text3.trim() ? JSON.parse(text3) : void 0;
            patch({ outputSchema: schema4 });
            setSchemaError("");
          } catch {
            patch({ outputSchema: text3 });
            setSchemaError(l("\u8BF7\u8F93\u5165\u6709\u6548\u7684 JSON \u7C7B\u578B\u914D\u7F6E"));
          }
        },
        placeholder: '{"type":"object","properties":{"summary":{"type":"string"}}}'
      }
    )), /* @__PURE__ */ import_react9.default.createElement("p", null, l(
      "\u652F\u6301\u5B57\u7B26\u4E32\u3001\u6570\u5B57\u3001\u6574\u6570\u3001\u5E03\u5C14\u3001null\u3001\u5BF9\u8C61\u548C\u6570\u7EC4\uFF0C\u53EF\u5D4C\u5957\u914D\u7F6E properties\u3001required \u548C items\u3002"
    )), schemaError && /* @__PURE__ */ import_react9.default.createElement("p", { role: "status", className: "gal-error" }, schemaError))),
    sources.length > 0 && /* @__PURE__ */ import_react9.default.createElement("h4", null, l("\u63A5\u6536\u4E0A\u6E38 JSON \u5B57\u6BB5")),
    sources.map((source) => {
      const selected = handoff.inputs?.find(
        (input) => input.source === source.id
      );
      return /* @__PURE__ */ import_react9.default.createElement("fieldset", { key: source.id, className: "gal-flow-route-outcome" }, /* @__PURE__ */ import_react9.default.createElement("legend", null, source.subject), /* @__PURE__ */ import_react9.default.createElement("label", { className: "gal-flow-check" }, /* @__PURE__ */ import_react9.default.createElement(
        "input",
        {
          type: "checkbox",
          "aria-label": l("\u63A5\u6536 \xB7 {0}", source.subject),
          checked: Boolean(selected),
          onChange: (event) => event.target.checked ? setInput(source.id, []) : patch({
            inputs: (handoff.inputs || []).filter(
              (input) => input.source !== source.id
            )
          })
        }
      ), l("\u63A5\u6536\u6B64\u6765\u6E90")), selected && /* @__PURE__ */ import_react9.default.createElement(import_react9.default.Fragment, null, /* @__PURE__ */ import_react9.default.createElement("p", null, l("\u4E0D\u52FE\u9009\u5177\u4F53\u5B57\u6BB5\u8868\u793A\u63A5\u6536\u5B8C\u6574 JSON \u5BF9\u8C61\u3002")), source.handoff.outputFields.map((field) => /* @__PURE__ */ import_react9.default.createElement("label", { className: "gal-flow-check", key: field }, /* @__PURE__ */ import_react9.default.createElement(
        "input",
        {
          type: "checkbox",
          "aria-label": l(
            "\u63A5\u6536\u5B57\u6BB5 \xB7 {0} \xB7 {1}",
            source.subject,
            field
          ),
          checked: selected.fields.includes(field),
          onChange: (event) => setInput(
            source.id,
            event.target.checked ? [...selected.fields, field] : selected.fields.filter((name) => name !== field)
          )
        }
      ), field))));
    }),
    !!handoff.inputs?.length && /* @__PURE__ */ import_react9.default.createElement("button", { type: "button", onClick: () => patch({ inputs: [] }) }, l("\u6E05\u9664\u8F93\u5165\u6620\u5C04"))
  );
}

// src/client/workflow-metric-settings.jsx
var import_react10 = __toESM(require("react"), 1);
function WorkflowMetricSettings({ loop, body, tasks, onChange }) {
  const l = useGalleryText();
  const rule = loop.metric;
  const candidates = tasks.filter(
    (task) => body.includes(task.id) && !loop.rejectTaskIds?.includes(task.id) && !task.checkpoint && task.kind !== "archive"
  );
  const source = candidates.find((task) => task.id === rule?.sourceId);
  const fields = source?.handoff?.outputFields;
  const field = rule?.field.trim();
  const type = source?.handoff?.outputSchema?.properties?.[field]?.type;
  const incompatible = fields?.length && !fields.includes(field) || type && !["number", "integer"].includes(type);
  const patch = (changes) => onChange({ ...rule, ...changes });
  return /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement("label", { className: "gal-flow-check" }, /* @__PURE__ */ import_react10.default.createElement(
    "input",
    {
      type: "checkbox",
      checked: !!rule,
      disabled: !rule && !candidates.length,
      onChange: (event) => onChange(
        event.target.checked ? {
          sourceId: candidates[0].id,
          field: "",
          op: "gte",
          target: void 0
        } : void 0
      )
    }
  ), l("\u6309\u6307\u6807\u81EA\u52A8\u5224\u65AD\uFF08TeamFlow dev\uFF09")), rule && /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement("p", null, l(
    "\u8FBE\u6807\u81EA\u52A8\u901A\u8FC7\uFF0C\u672A\u8FBE\u6807\u81EA\u52A8\u8FD4\u5DE5\u3002\u6570\u636E\u7F3A\u5931\u3001\u68C0\u67E5\u5931\u8D25\u6216\u8FDE\u7EED\u672A\u6539\u5584\u8FBE\u5230\u4E0A\u9650\u65F6\uFF0C\u8F6C\u4E3A\u6240\u9009\u5BA1\u6838\u65B9\u5F0F\u3002"
  )), /* @__PURE__ */ import_react10.default.createElement("label", null, l("\u6307\u6807\u6765\u6E90"), /* @__PURE__ */ import_react10.default.createElement(
    "select",
    {
      value: source?.id || "",
      onChange: (event) => patch({ sourceId: event.target.value })
    },
    !source && /* @__PURE__ */ import_react10.default.createElement("option", { value: "" }, l("\u8BF7\u9009\u62E9\u9996\u8F6E\u6267\u884C\u8282\u70B9")),
    candidates.map((task) => /* @__PURE__ */ import_react10.default.createElement("option", { key: task.id, value: task.id }, task.subject, " (", task.id, ")"))
  )), /* @__PURE__ */ import_react10.default.createElement("label", null, l("\u9876\u5C42 JSON \u6570\u503C\u5B57\u6BB5"), /* @__PURE__ */ import_react10.default.createElement(
    "input",
    {
      maxLength: 128,
      value: rule.field,
      onChange: (event) => patch({ field: event.target.value })
    }
  )), !!field && !!incompatible && /* @__PURE__ */ import_react10.default.createElement("p", { className: "gal-flow-input-warning", role: "status" }, l("\u8BE5\u5B57\u6BB5\u4E0E\u6765\u6E90\u8282\u70B9\u7684 JSON \u8F93\u51FA\u58F0\u660E\u4E0D\u7B26\uFF0CTeamFlow \u5C06\u8F6C\u5165\u5BA1\u6838\u3002")), /* @__PURE__ */ import_react10.default.createElement("label", null, l("\u6BD4\u8F83\u6761\u4EF6"), /* @__PURE__ */ import_react10.default.createElement(
    "select",
    {
      value: rule.op,
      onChange: (event) => patch({ op: event.target.value })
    },
    /* @__PURE__ */ import_react10.default.createElement("option", { value: "lt" }, "<"),
    /* @__PURE__ */ import_react10.default.createElement("option", { value: "lte" }, "\u2264"),
    /* @__PURE__ */ import_react10.default.createElement("option", { value: "gt" }, ">"),
    /* @__PURE__ */ import_react10.default.createElement("option", { value: "gte" }, "\u2265")
  )), /* @__PURE__ */ import_react10.default.createElement("label", null, l("\u76EE\u6807\u503C"), /* @__PURE__ */ import_react10.default.createElement(
    "input",
    {
      type: "number",
      step: "any",
      value: rule.target ?? "",
      onChange: (event) => patch({
        target: event.target.value === "" ? void 0 : event.target.valueAsNumber
      })
    }
  )), /* @__PURE__ */ import_react10.default.createElement("label", null, l("\u8FDE\u7EED\u672A\u6539\u5584\u8F6E\u6570\uFF08\u53EF\u9009\uFF0C1\u201319\uFF09"), /* @__PURE__ */ import_react10.default.createElement(
    "input",
    {
      type: "number",
      min: 1,
      max: 19,
      value: rule.patience ?? "",
      onChange: (event) => patch({
        patience: event.target.value === "" ? void 0 : event.target.valueAsNumber
      })
    }
  ))));
}

// src/client/workflow-routing-settings.jsx
var import_react11 = __toESM(require("react"), 1);
function WorkflowRoutingSettings({ task, tasks, onChange }) {
  const l = useGalleryText();
  const route = task.dynamicRoute;
  const ordinary = !task.checkpoint && task.kind !== "archive";
  const outgoing = tasks.filter((row) => row.dependencies.includes(task.id));
  const upstream = tasks.filter(
    (row) => task.dependencies.includes(row.id) && !row.dynamicRoute
  );
  const updateOutcome = (id, patch) => onChange({
    dynamicRoute: {
      ...route,
      outcomes: route.outcomes.map(
        (row) => row.id === id ? { ...row, ...patch } : row
      )
    }
  });
  return /* @__PURE__ */ import_react11.default.createElement(import_react11.default.Fragment, null, ordinary && /* @__PURE__ */ import_react11.default.createElement("section", { className: "gal-flow-loop-settings", "aria-label": l("\u52A8\u6001\u5206\u652F") }, /* @__PURE__ */ import_react11.default.createElement("label", { className: "gal-flow-check" }, /* @__PURE__ */ import_react11.default.createElement(
    "input",
    {
      type: "checkbox",
      "aria-label": l("\u542F\u7528\u52A8\u6001\u5206\u652F"),
      checked: Boolean(route),
      onChange: (event) => onChange({
        dynamicRoute: event.target.checked ? {
          mode: "agent",
          outcomes: [1, 2].map((index) => ({
            id: `state_${index}`,
            label: l("\u72B6\u6001 {0}", index),
            condition: "",
            targets: index === 1 ? outgoing.map((row) => row.id) : []
          }))
        } : void 0
      })
    }
  ), l("\u52A8\u6001\u5206\u652F")), /* @__PURE__ */ import_react11.default.createElement("p", null, l(
    "\u5B8C\u6210\u4EFB\u52A1\u540E\u6309\u6761\u4EF6\u9009\u62E9\u72B6\u6001\uFF1B\u9ED8\u8BA4\u5355\u9009\uFF0C\u5F00\u542F\u591A\u9009\u540E\u53EF\u540C\u65F6\u6267\u884C\u591A\u4E2A\u7B26\u5408\u6761\u4EF6\u7684\u5206\u652F\u3002"
  )), route && /* @__PURE__ */ import_react11.default.createElement(import_react11.default.Fragment, null, /* @__PURE__ */ import_react11.default.createElement("label", null, l("\u72B6\u6001\u9009\u62E9\u65B9\u5F0F"), /* @__PURE__ */ import_react11.default.createElement(
    "select",
    {
      "aria-label": l("\u72B6\u6001\u9009\u62E9\u65B9\u5F0F"),
      value: route.mode,
      onChange: (event) => onChange({
        dynamicRoute: { ...route, mode: event.target.value }
      })
    },
    /* @__PURE__ */ import_react11.default.createElement("option", { value: "agent" }, l("Agent \u5224\u65AD")),
    /* @__PURE__ */ import_react11.default.createElement("option", { value: "human" }, l("\u4EBA\u5DE5\u9009\u62E9"))
  )), /* @__PURE__ */ import_react11.default.createElement("label", { className: "gal-flow-check" }, /* @__PURE__ */ import_react11.default.createElement(
    "input",
    {
      type: "checkbox",
      "aria-label": l("\u5141\u8BB8\u9009\u62E9\u591A\u4E2A\u72B6\u6001"),
      checked: route.multiple === true,
      onChange: (event) => onChange({
        dynamicRoute: {
          ...route,
          multiple: event.target.checked
        }
      })
    }
  ), l("\u5141\u8BB8\u9009\u62E9\u591A\u4E2A\u72B6\u6001")), route.multiple && /* @__PURE__ */ import_react11.default.createElement("p", null, l(
    "\u6240\u6709\u6761\u4EF6\u5747\u4E0D\u5339\u914D\u65F6\uFF0C\u7531 TeamFlow \u7B49\u5F85\u4EBA\u5DE5\u6216 Captain \u8865\u5145\u9009\u62E9\u3002"
  )), route.outcomes.map((outcome, index) => /* @__PURE__ */ import_react11.default.createElement("fieldset", { key: outcome.id, className: "gal-flow-route-outcome" }, /* @__PURE__ */ import_react11.default.createElement("legend", null, l("\u72B6\u6001 {0}", index + 1)), /* @__PURE__ */ import_react11.default.createElement("label", null, l("\u72B6\u6001\u540D\u79F0"), /* @__PURE__ */ import_react11.default.createElement(
    "input",
    {
      "aria-label": l("\u72B6\u6001 {0} \u540D\u79F0", index + 1),
      maxLength: 80,
      value: outcome.label,
      onChange: (event) => updateOutcome(outcome.id, { label: event.target.value })
    }
  )), /* @__PURE__ */ import_react11.default.createElement("label", null, l("\u5224\u65AD\u6761\u4EF6"), /* @__PURE__ */ import_react11.default.createElement(
    "textarea",
    {
      "aria-label": l("\u72B6\u6001 {0} \u5224\u65AD\u6761\u4EF6", index + 1),
      maxLength: 2e3,
      rows: 2,
      value: outcome.condition,
      onChange: (event) => updateOutcome(outcome.id, {
        condition: event.target.value
      })
    }
  )), /* @__PURE__ */ import_react11.default.createElement("p", null, l("\u540E\u7EED\u8282\u70B9")), outgoing.map((row) => /* @__PURE__ */ import_react11.default.createElement("label", { className: "gal-flow-check", key: row.id }, /* @__PURE__ */ import_react11.default.createElement(
    "input",
    {
      type: "checkbox",
      "aria-label": l("\u72B6\u6001 {0} \u2192 {1}", index + 1, row.subject),
      checked: outcome.targets.includes(row.id),
      onChange: (event) => updateOutcome(outcome.id, {
        targets: event.target.checked ? [...outcome.targets, row.id] : outcome.targets.filter((id) => id !== row.id)
      })
    }
  ), row.subject)), !outcome.targets.length && /* @__PURE__ */ import_react11.default.createElement("p", null, l("\u9009\u4E2D\u6B64\u72B6\u6001\u65F6\u7ED3\u675F\u8BE5\u8DEF\u5F84")), /* @__PURE__ */ import_react11.default.createElement(
    "button",
    {
      type: "button",
      disabled: route.outcomes.length <= 2,
      onClick: () => onChange({
        dynamicRoute: {
          ...route,
          outcomes: route.outcomes.filter(
            (row) => row.id !== outcome.id
          )
        }
      })
    },
    l("\u5220\u9664\u72B6\u6001")
  ))), /* @__PURE__ */ import_react11.default.createElement(
    "button",
    {
      type: "button",
      disabled: route.outcomes.length >= 12,
      onClick: () => {
        let index = 1;
        while (route.outcomes.some((row) => row.id === `state_${index}`))
          index++;
        onChange({
          dynamicRoute: {
            ...route,
            outcomes: [
              ...route.outcomes,
              {
                id: `state_${index}`,
                label: l("\u72B6\u6001 {0}", index),
                condition: "",
                targets: []
              }
            ]
          }
        });
      }
    },
    l("\u6DFB\u52A0\u72B6\u6001")
  ), /* @__PURE__ */ import_react11.default.createElement("p", null, l(
    "\u4ECE\u8282\u70B9\u53F3\u4FA7\u5BF9\u5E94\u72B6\u6001\u7684\u5706\u70B9\u62D6\u7EBF\uFF0C\u4E5F\u53EF\u4E3A\u5DF2\u6709\u8FDE\u7EBF\u52FE\u9009\u72B6\u6001\u3002\u6BCF\u6761\u540E\u7EED\u8FDE\u7EBF\u81F3\u5C11\u5C5E\u4E8E\u4E00\u4E2A\u72B6\u6001\u3002"
  )))), (upstream.length > 0 || task.routeJoin?.length > 0) && /* @__PURE__ */ import_react11.default.createElement("section", { className: "gal-flow-loop-settings", "aria-label": l("\u5206\u652F\u6C47\u5408") }, /* @__PURE__ */ import_react11.default.createElement("h4", null, l("\u5206\u652F\u6C47\u5408")), /* @__PURE__ */ import_react11.default.createElement("p", null, l(
    "\u52FE\u9009\u53C2\u4E0E\u6C47\u5408\u7684\u4E0A\u6E38\u3002\u82E5\u540C\u4E00\u4E2A\u52A8\u6001\u8DEF\u7531\u65E2\u76F4\u8FBE\u6B64\u8282\u70B9\uFF0C\u4E5F\u7ECF\u7531\u5DF2\u52FE\u9009\u7684\u8282\u70B9\u62B5\u8FBE\uFF0C\u5219\u4E24\u6761\u8DEF\u5F84\u4E00\u8D77\u6C47\u5408\uFF0C\u53EA\u7B49\u5F85\u5B9E\u9645\u542F\u7528\u7684\u8DEF\u5F84\u3002"
  )), upstream.map((row) => /* @__PURE__ */ import_react11.default.createElement("label", { className: "gal-flow-check", key: row.id }, /* @__PURE__ */ import_react11.default.createElement(
    "input",
    {
      type: "checkbox",
      "aria-label": l("\u6C47\u5408 \xB7 {0}", row.subject),
      checked: Boolean(task.routeJoin?.includes(row.id)),
      onChange: (event) => onChange({
        routeJoin: event.target.checked ? [...task.routeJoin || [], row.id] : task.routeJoin.filter((id) => id !== row.id)
      })
    }
  ), row.subject))));
}

// src/workflow-loops.mjs
var check = (ok, message) => {
  if (!ok)
    throw Object.assign(new Error(message), {
      status: 400,
      code: "INVALID_WORKFLOW"
    });
};
function workflowNodeKind(task, loops = []) {
  return task.kind === "archive" ? "archive" : task.checkpoint ? task.checkpointKind === "gate" || loops.some((loop) => loop.gateId === task.id) ? "gate" : "human" : "task";
}
function workflowAncestors(tasks, id) {
  const found = /* @__PURE__ */ new Set();
  const visit3 = (id2) => {
    if (found.has(id2)) return;
    found.add(id2);
    tasks.find((t) => t.id === id2)?.dependencies.forEach(visit3);
  };
  tasks.find((t) => t.id === id)?.dependencies.forEach(visit3);
  return found;
}
function assertWorkflowDag(tasks) {
  const ids = new Set(tasks.map((t) => t.id)), done = /* @__PURE__ */ new Set(), visiting = /* @__PURE__ */ new Set();
  const visit3 = (id) => {
    check(!visiting.has(id), "\u666E\u901A\u4F9D\u8D56\u4E0D\u80FD\u5F62\u6210\u5FAA\u73AF\uFF0C\u8BF7\u4F7F\u7528\u95E8\u63A7 REJECT \u8FD4\u56DE\u7EBF");
    if (done.has(id)) return;
    check(ids.has(id), "\u8282\u70B9\u4F9D\u8D56\u7F3A\u5931");
    visiting.add(id);
    tasks.find((t) => t.id === id).dependencies.forEach(visit3);
    visiting.delete(id);
    done.add(id);
  };
  tasks.forEach((t) => {
    check(
      new Set(t.dependencies).size === t.dependencies.length,
      "\u8282\u70B9\u4F9D\u8D56\u91CD\u590D"
    );
    visit3(t.id);
  });
}
function workflowLoopBody(tasks, { gateId, entryId, rejectTaskIds = [] }, ancestors = workflowAncestors(tasks, gateId)) {
  check(ancestors.has(entryId), "\u5FAA\u73AF\u5165\u53E3\u5FC5\u987B\u4F4D\u4E8E\u95E8\u63A7\u4E0A\u6E38");
  const body = /* @__PURE__ */ new Set([entryId]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const t of tasks)
      if (ancestors.has(t.id) && !body.has(t.id) && t.dependencies.some((id) => body.has(id))) {
        body.add(t.id);
        changed = true;
      }
  }
  for (const id of rejectTaskIds) {
    check(id !== gateId && !ancestors.has(id), "\u9000\u56DE\u4EFB\u52A1\u4E0D\u80FD\u540C\u65F6\u4F4D\u4E8E\u9996\u8F6E\u8DEF\u5F84");
    check(
      tasks.some((task) => task.id === id),
      "\u9000\u56DE\u8DEF\u5F84\u4E2D\u7684\u4EFB\u52A1\u4E0D\u5B58\u5728"
    );
    body.add(id);
  }
  return [...body];
}
function workflowLoopsWithoutExternalEntry(tasks, loops = []) {
  const taskIds = new Set(tasks.map((task) => task.id));
  return loops.filter((loop) => {
    if (!loop.entryId) return false;
    const ancestors = workflowAncestors(tasks, loop.gateId);
    if (!ancestors.has(loop.entryId)) return false;
    const rejectTasks = new Set(loop.rejectTaskIds);
    const firstRound = workflowLoopBody(tasks, {
      gateId: loop.gateId,
      entryId: loop.entryId
    }, ancestors);
    const internal = /* @__PURE__ */ new Set([loop.gateId, ...firstRound, ...rejectTasks]);
    return !tasks.some(
      (task) => task.id !== loop.gateId && internal.has(task.id) && !rejectTasks.has(task.id) && task.dependencies.some((id) => taskIds.has(id) && !internal.has(id))
    );
  });
}
function parseLoopMetric(raw) {
  check(
    raw && typeof raw.sourceId === "string" && raw.sourceId.trim() && typeof raw.field === "string" && raw.field.trim() && raw.field.length <= 128 && ["lt", "lte", "gt", "gte"].includes(raw.op) && Number.isFinite(raw.target) && (raw.patience === void 0 || Number.isInteger(raw.patience) && raw.patience >= 1 && raw.patience <= 19),
    "\u8BF7\u6307\u5B9A\u6307\u6807\u6765\u6E90\u3001JSON \u5B57\u6BB5\u3001\u6BD4\u8F83\u6761\u4EF6\u548C\u6709\u6548\u6570\u503C\uFF0C\u8FDE\u7EED\u672A\u6539\u5584\u8F6E\u6570\u4E3A 1\u201319"
  );
  return {
    sourceId: raw.sourceId,
    field: raw.field.trim(),
    op: raw.op,
    target: raw.target,
    ...raw.patience === void 0 ? {} : { patience: raw.patience }
  };
}
function validateWorkflowLoops(value, tasks, members, { draft = false, requireExecutionSetup = false } = {}) {
  if (value === void 0) return void 0;
  check(Array.isArray(value) && value.length <= 256, "\u6700\u591A\u914D\u7F6E 256 \u4E2A\u5FAA\u73AF");
  const occupied = /* @__PURE__ */ new Set();
  const loops = value.map((raw) => {
    check(
      raw && typeof raw === "object" && typeof raw.gateId === "string" && typeof raw.entryId === "string" && ["human", "ai"].includes(raw.mode),
      "\u8BF7\u914D\u7F6E\u5FAA\u73AF\u5165\u53E3\u3001\u95E8\u63A7\u548C\u5BA1\u6838\u65B9\u5F0F"
    );
    const maxRounds = Number(raw.maxRounds);
    check(
      Number.isSafeInteger(maxRounds) && maxRounds >= 1 && maxRounds <= 20,
      "\u8F6E\u6B21\u4E0A\u9650\u5FC5\u987B\u4E3A 1\u201320\uFF0C\u5305\u542B\u9996\u6B21\u6267\u884C"
    );
    const returns = raw.rejectTaskIds;
    check(
      returns === void 0 || Array.isArray(returns) && returns.length <= 31 && returns.every((id) => typeof id === "string" && id) && new Set(returns).size === returns.length,
      "\u9000\u56DE\u8DEF\u5F84\u4E2D\u7684\u4EFB\u52A1\u65E0\u6548\u6216\u91CD\u590D"
    );
    const loop = {
      gateId: raw.gateId,
      entryId: raw.entryId,
      mode: raw.mode,
      maxRounds,
      ...raw.metric === void 0 ? {} : { metric: parseLoopMetric(raw.metric) },
      ...raw.rejectToEntry === true || returns?.length ? { rejectToEntry: true } : {},
      ...returns?.length ? {
        rejectTaskIds: [...returns],
        ...raw.rejectDag === true ? { rejectDag: true } : {}
      } : {},
      ...typeof raw.reviewer === "string" && raw.reviewer.trim() ? { reviewer: raw.reviewer.trim() } : {}
    };
    const gate = tasks.find((t) => t.id === loop.gateId);
    check(
      gate?.checkpoint && gate.checkpointKind !== "acceptance",
      "\u5FAA\u73AF\u9700\u8981\u72EC\u7ACB\u95E8\u63A7\uFF0C\u9A8C\u6536\u8282\u70B9\u4E0D\u80FD\u4F5C\u4E3A\u5FAA\u73AF\u95E8\u63A7"
    );
    const ancestors = workflowAncestors(tasks, gate.id);
    const connected = !!loop.entryId && ancestors.has(loop.entryId);
    check(draft || connected, "\u5FAA\u73AF\u5165\u53E3\u5FC5\u987B\u4F4D\u4E8E\u95E8\u63A7\u4E0A\u6E38");
    const entry = tasks.find((t) => t.id === loop.entryId);
    check(
      !loop.entryId || entry && !entry.checkpoint && entry.kind !== "archive",
      "\u8BF7\u9009\u62E9\u6709\u6548\u7684\u5FAA\u73AF\u5165\u53E3\u4EFB\u52A1"
    );
    const body = new Set(
      connected ? workflowLoopBody(tasks, loop, ancestors) : [loop.entryId, ...returns || []].filter(Boolean)
    );
    check(body.size <= 512 && !body.has(gate.id), "\u5FAA\u73AF\u533A\u57DF\u65E0\u6548");
    check(draft || body.size <= 32, "\u5355\u4E2A\u5FAA\u73AF\u6700\u591A 32 \u4E2A\u6267\u884C\u8282\u70B9\uFF0C\u8BF7\u62C6\u5206\u6D41\u7A0B");
    if (loop.metric) {
      const source = tasks.find((task) => task.id === loop.metric.sourceId);
      check(
        source && !source.checkpoint && source.kind !== "archive" && !returns?.includes(source.id) && (!connected || body.has(source.id)),
        "\u6307\u6807\u6765\u6E90\u5FC5\u987B\u662F\u5FAA\u73AF\u9996\u8F6E\u7684\u6267\u884C\u8282\u70B9"
      );
    }
    for (const id of [...body, gate.id]) {
      check(!occupied.has(id), "\u4E0D\u652F\u6301\u5D4C\u5957\u6216\u5171\u4EAB\u8282\u70B9\u7684\u5FAA\u73AF");
      occupied.add(id);
    }
    const returnIds = loop.rejectTaskIds || [];
    check(!returnIds.includes(loop.entryId), "\u9000\u56DE\u4EFB\u52A1\u4E0D\u80FD\u540C\u65F6\u4F4D\u4E8E\u9996\u8F6E\u8DEF\u5F84");
    for (const id of body) {
      const task = tasks.find((t) => t.id === id);
      check(
        task && !task.checkpoint && task.kind !== "archive",
        "\u5FAA\u73AF\u4E0E\u9000\u56DE\u8DEF\u5F84\u5FC5\u987B\u7531\u666E\u901A\u6267\u884C\u4EFB\u52A1\u7EC4\u6210"
      );
      if (requireExecutionSetup)
        check(
          task.assignee && members.some((m) => m.name === task.assignee),
          "\u8BF7\u5148\u4E3A\u5FAA\u73AF\u5185\u4EFB\u52A1\u6307\u5B9A\u6709\u6548\u8D1F\u8D23\u4EBA"
        );
      const index = returnIds.indexOf(id);
      if (index >= 0) {
        check(!ancestors.has(id), "\u9000\u56DE\u4EFB\u52A1\u4E0D\u80FD\u540C\u65F6\u4F4D\u4E8E\u9996\u8F6E\u8DEF\u5F84");
        if (draft && !connected) continue;
        const earlier = loop.rejectDag ? returnIds : returnIds.slice(0, index);
        const later = loop.rejectDag ? returnIds : returnIds.slice(index + 1);
        check(
          task.dependencies.every(
            (dep) => earlier.includes(dep) || ancestors.has(dep) && !body.has(dep)
          ) && !tasks.some(
            (other) => other.dependencies.includes(id) && !later.includes(other.id)
          ),
          "\u9000\u56DE\u4EFB\u52A1\u53EA\u80FD\u4F9D\u8D56\u9996\u8F6E\u5916\u90E8\u8F93\u5165\u6216\u540C\u4E00\u8DEF\u5F84\u4E2D\u7684\u4EFB\u52A1\uFF0C\u8F93\u51FA\u4E0D\u80FD\u7ED5\u8FC7\u95E8\u63A7"
        );
      } else if (connected) {
        check(
          !tasks.some(
            (t) => !body.has(t.id) && t.id !== gate.id && t.dependencies.includes(id)
          ),
          "\u5FAA\u73AF\u5185\u7684\u8F93\u51FA\u5FC5\u987B\u7ECF\u8FC7\u95E8\u63A7\u624D\u80FD\u8FDE\u63A5\u73AF\u5916"
        );
      }
    }
    if (loop.mode === "ai" && requireExecutionSetup) {
      check(
        loop.reviewer && members.some((m) => m.name === loop.reviewer),
        "\u8BF7\u9009\u62E9\u6709\u6548\u7684 AI \u5BA1\u6838\u6210\u5458"
      );
      check(
        !tasks.some((t) => body.has(t.id) && t.assignee === loop.reviewer),
        "AI \u5BA1\u6838\u6210\u5458\u4E0D\u80FD\u8D1F\u8D23\u5FAA\u73AF\u5185\u4EFB\u52A1\uFF0C\u8BF7\u9009\u62E9\u72EC\u7ACB\u5BA1\u6838\u6210\u5458"
      );
    }
    return loop;
  });
  return loops.length ? loops : void 0;
}

// src/workflow-routing.mjs
var check2 = (ok, message) => {
  if (!ok)
    throw Object.assign(new Error(message), {
      status: 400,
      code: "INVALID_WORKFLOW"
    });
};
var text = (value, max) => typeof value === "string" && !!value.trim() && value.length <= max;
var record = (value) => value && typeof value === "object" && !Array.isArray(value);
function parseWorkflowRoute(value) {
  const message = "\u52A8\u6001\u8DEF\u7531\u9700\u8981 2\u201312 \u4E2A\u8F93\u51FA\u72B6\u6001\uFF0C\u6BCF\u9879\u987B\u586B\u5199\u540D\u79F0\u3001\u5224\u65AD\u6761\u4EF6\u548C\u6709\u6548\u53BB\u5411\uFF1B\u540C\u540D\u72B6\u6001\u7684\u5224\u65AD\u6761\u4EF6\u987B\u4E0D\u540C";
  check2(
    record(value) && ["agent", "human"].includes(value.mode) && (value.multiple === void 0 || typeof value.multiple === "boolean"),
    message
  );
  check2(
    Array.isArray(value.outcomes) && value.outcomes.length >= 2 && value.outcomes.length <= 12,
    message
  );
  check2(
    value.outcomes.every(
      (outcome) => record(outcome) && text(outcome.id, 80) && /^[a-zA-Z0-9_-]+$/.test(outcome.id) && text(outcome.label, 80) && text(outcome.condition, 2e3) && Array.isArray(outcome.targets) && outcome.targets.length <= 100 && outcome.targets.every((id) => text(id, 160)) && new Set(outcome.targets).size === outcome.targets.length
    ),
    message
  );
  check2(
    new Set(value.outcomes.map((outcome) => outcome.id)).size === value.outcomes.length && new Set(
      value.outcomes.map(
        (outcome) => JSON.stringify([outcome.label.trim(), outcome.condition.trim()])
      )
    ).size === value.outcomes.length,
    message
  );
  return {
    mode: value.mode,
    ...value.multiple ? { multiple: true } : {},
    outcomes: value.outcomes.map(({ id, label, condition, targets }) => ({
      id,
      label: label.trim(),
      condition: condition.trim(),
      targets: [...targets]
    }))
  };
}
function validateWorkflowRouting(tasks, loops = []) {
  const byId = new Map(tasks.map((task) => [task.id, task]));
  const routed = /* @__PURE__ */ new Set();
  for (const task of tasks) {
    check2(
      !task.routeJoin?.some(
        (id) => !task.dependencies.includes(id) || byId.get(id)?.dynamicRoute
      ),
      "\u5206\u652F\u6C47\u5408\u53EA\u80FD\u9009\u62E9\u5F53\u524D\u8282\u70B9\u7684\u666E\u901A\u4E0A\u6E38\u8FDE\u7EBF"
    );
    if (!task.dynamicRoute) continue;
    routed.add(task.id);
    check2(
      !task.checkpoint && task.kind !== "archive",
      "\u53EA\u6709\u666E\u901A\u6267\u884C\u4EFB\u52A1\u53EF\u4EE5\u8BBE\u7F6E\u52A8\u6001\u8DEF\u7531"
    );
    const targets = new Set(
      task.dynamicRoute.outcomes.flatMap((outcome) => outcome.targets)
    );
    const outgoing = tasks.filter(
      (target) => target.dependencies.includes(task.id)
    );
    check2(
      targets.size === outgoing.length && outgoing.every((target) => targets.has(target.id)),
      "\u8BF7\u5728\u52A8\u6001\u8DEF\u7531\u8BBE\u7F6E\u4E2D\u4E3A\u6BCF\u6761\u540E\u7EED\u8FDE\u7EBF\u6307\u5B9A\u8F93\u51FA\u72B6\u6001"
    );
  }
  if (!routed.size || !loops.length) return;
  let grew = true;
  while (grew) {
    grew = false;
    for (const task of tasks)
      if (!routed.has(task.id) && task.dependencies.some((id) => routed.has(id))) {
        routed.add(task.id);
        grew = true;
      }
  }
  for (const loop of loops) {
    const body = loop.entryId && workflowAncestors(tasks, loop.gateId).has(loop.entryId) ? workflowLoopBody(tasks, loop) : [loop.entryId, ...loop.rejectTaskIds || []];
    const internal = /* @__PURE__ */ new Set([loop.gateId, ...body]);
    for (const id of internal) {
      const task = byId.get(id);
      check2(!task?.dynamicRoute, "\u52A8\u6001\u8DEF\u7531\u8BF7\u653E\u5728\u5FAA\u73AF\u5916");
      check2(
        !loop.rejectTaskIds?.includes(id) || !task?.dependencies.some(
          (dep) => !internal.has(dep) && routed.has(dep)
        ),
        "\u52A8\u6001\u8DEF\u7531\u8DEF\u5F84\u987B\u63A5\u5165\u5FAA\u73AF\u7684\u9996\u8F6E\u6267\u884C\u8DEF\u5F84"
      );
    }
  }
}
function workflowRouteJoinInputs(task, tasksById) {
  const joined = new Set(task.routeJoin);
  const directRoutes = task.dependencies.filter(
    (id) => tasksById.get(id)?.dynamicRoute
  );
  if (!joined.size || !directRoutes.length) return joined;
  const visited = /* @__PURE__ */ new Set();
  const pending = [...joined];
  while (pending.length) {
    const id = pending.pop();
    if (visited.has(id)) continue;
    visited.add(id);
    pending.push(...tasksById.get(id)?.dependencies ?? []);
  }
  for (const id of directRoutes) if (visited.has(id)) joined.add(id);
  return joined;
}
function reconcileWorkflowRouting(tasks) {
  const byId = new Map(tasks.map((task) => [task.id, task]));
  return tasks.map((task) => ({
    ...task,
    ...task.handoff?.inputs ? {
      handoff: {
        ...task.handoff,
        inputs: task.handoff.inputs.filter(
          (input) => task.dependencies.includes(input.source)
        )
      }
    } : {},
    ...task.dynamicRoute ? {
      dynamicRoute: {
        ...task.dynamicRoute,
        outcomes: task.dynamicRoute.outcomes.map((outcome) => ({
          ...outcome,
          targets: outcome.targets.filter(
            (id) => byId.get(id)?.dependencies.includes(task.id)
          )
        }))
      }
    } : {},
    ...task.routeJoin ? {
      routeJoin: task.routeJoin.filter(
        (id) => task.dependencies.includes(id) && !byId.get(id)?.dynamicRoute
      )
    } : {}
  }));
}
function disconnectWorkflowRoute(tasks, from, to, outcomeId) {
  const next = tasks.map(
    (task) => task.id === from && task.dynamicRoute && outcomeId ? {
      ...task,
      dynamicRoute: {
        ...task.dynamicRoute,
        outcomes: task.dynamicRoute.outcomes.map(
          (outcome) => outcome.id === outcomeId ? {
            ...outcome,
            targets: outcome.targets.filter((id) => id !== to)
          } : outcome
        )
      }
    } : task
  );
  const keepDependency = outcomeId && next.find((task) => task.id === from)?.dynamicRoute?.outcomes.some((outcome) => outcome.targets.includes(to));
  return reconcileWorkflowRouting(
    next.map(
      (task) => task.id === to && !keepDependency ? {
        ...task,
        dependencies: task.dependencies.filter((id) => id !== from)
      } : task
    )
  );
}
function workflowRouteLabel(outcome, route) {
  return route?.outcomes.some(
    (other) => other.id !== outcome.id && other.label.trim() === outcome.label.trim()
  ) ? `${outcome.label} \xB7 ${outcome.condition}` : outcome.label;
}

// src/client/workflow-wizard.jsx
var import_react12 = __toESM(require("react"), 1);

// src/client/workflow-connections.mjs
var plain = (task) => task && !task.checkpoint && task.kind !== "archive";
var fail = (message) => {
  throw new Error(message);
};
function configureRejectTarget(tasks, loops = [], gateId, targetId) {
  const gate = tasks.find((t) => t.id === gateId), target = tasks.find((t) => t.id === targetId);
  if (!gate?.checkpoint || gate.checkpointKind === "acceptance" || !plain(target))
    fail("REJECT \u53EA\u80FD\u8FDE\u63A5\u666E\u901A\u4EFB\u52A1");
  const previous = loops.find((loop) => loop.gateId === gateId);
  const next = {
    gateId,
    entryId: "",
    mode: gate.reviewMode || "human",
    maxRounds: 3,
    rejectToEntry: true,
    ...previous
  };
  if (workflowAncestors(tasks, gateId).has(targetId)) {
    next.entryId = targetId;
    next.rejectTaskIds = (next.rejectTaskIds || []).filter(
      (id) => id !== targetId
    );
  } else {
    next.rejectTaskIds = [
      .../* @__PURE__ */ new Set([...next.rejectTaskIds || [], targetId])
    ];
    next.rejectDag = previous?.rejectTaskIds?.length && !previous.rejectDag ? void 0 : true;
    next.rejectToEntry = true;
  }
  const result = [...loops.filter((loop) => loop.gateId !== gateId), next];
  validateWorkflowLoops(result, tasks, [], { draft: true });
  return result;
}
function connectWorkflowNodes(tasks, loops = [], from, to) {
  if (!tasks.some((t) => t.id === from) || !tasks.some((t) => t.id === to) || from === to)
    fail("\u8BF7\u9009\u62E9\u4E24\u4E2A\u4E0D\u540C\u7684\u4EFB\u52A1\u8282\u70B9");
  const branch = loops.find((loop) => loop.rejectTaskIds?.includes(from));
  let nextLoops = loops;
  if (branch && to === branch.entryId) return { tasks, loops };
  if (branch && !branch.rejectTaskIds.includes(to))
    nextLoops = configureRejectTarget(tasks, loops, branch.gateId, to);
  const next = tasks.map(
    (task) => task.id === to ? { ...task, dependencies: [.../* @__PURE__ */ new Set([...task.dependencies, from])] } : task
  );
  assertWorkflowDag(next);
  validateWorkflowLoops(nextLoops, next, [], { draft: true });
  return { tasks: next, loops: nextLoops };
}
function removeRejectTask(tasks, loops, gateId, id) {
  const loop = loops.find((loop2) => loop2.gateId === gateId);
  const branch = new Set(loop?.rejectTaskIds || []);
  return {
    tasks: tasks.map((t) => ({
      ...t,
      dependencies: t.dependencies.filter(
        (dep) => !(t.id === id && branch.has(dep) || branch.has(t.id) && dep === id)
      )
    })),
    loops: loops.map(
      (l) => l.gateId === gateId ? {
        ...l,
        rejectTaskIds: (l.rejectTaskIds || []).filter(
          (value) => value !== id
        )
      } : l
    )
  };
}
function workflowRejectEdges(tasks, loop) {
  const ids = loop.rejectTaskIds || [], selected = new Set(ids), edges = [];
  if (!ids.length)
    return loop.entryId ? [
      {
        from: loop.gateId,
        to: loop.entryId,
        kind: "return",
        gateId: loop.gateId
      }
    ] : [];
  if (!loop.rejectDag) {
    edges.push({
      from: loop.gateId,
      to: ids[0],
      kind: "reject-start",
      gateId: loop.gateId
    });
    for (let i = 1; i < ids.length; i++)
      if (!tasks.find((t) => t.id === ids[i])?.dependencies.includes(ids[i - 1]))
        edges.push({
          from: ids[i - 1],
          to: ids[i],
          kind: "reject-order",
          gateId: loop.gateId
        });
    if (loop.entryId)
      edges.push({
        from: ids.at(-1),
        to: loop.entryId,
        kind: "reject-end",
        gateId: loop.gateId
      });
    return edges;
  }
  for (const id of ids) {
    if (!tasks.find((t) => t.id === id)?.dependencies.some((dep) => selected.has(dep)))
      edges.push({
        from: loop.gateId,
        to: id,
        kind: "reject-start",
        gateId: loop.gateId
      });
    if (loop.entryId && !tasks.some((t) => selected.has(t.id) && t.dependencies.includes(id)))
      edges.push({
        from: id,
        to: loop.entryId,
        kind: "reject-end",
        gateId: loop.gateId
      });
  }
  return edges;
}

// src/workflow-handoff.mjs
var check3 = (ok, message) => {
  if (!ok)
    throw Object.assign(new Error(message), {
      status: 400,
      code: "INVALID_WORKFLOW"
    });
};
var object = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
var MAX_WORKFLOW_AGENTS_MD = 32768;
function workflowReferences(value) {
  check3(
    Array.isArray(value) && value.length <= 100 && value.every(
      (item) => typeof item === "string" && item.trim() && item.length <= 2048
    ),
    "\u53C2\u8003\u8D44\u6599\u6216\u5B57\u6BB5\u5217\u8868\u683C\u5F0F\u65E0\u6548"
  );
  return [...new Set(value.map((item) => item.trim()))];
}
var fieldPath = (path, name) => /^[A-Za-z_$][\w$]*$/.test(name) ? path + "." + name : path + "[" + JSON.stringify(name) + "]";
function parseWorkflowFieldSchema(raw, path = "$") {
  check3(object(raw), path + " \u9700\u8981 JSON Schema \u5BF9\u8C61");
  const type = raw.type;
  check3(
    type === void 0 || [
      "string",
      "number",
      "integer",
      "boolean",
      "null",
      "object",
      "array"
    ].includes(type),
    path + " \u5B57\u6BB5\u7C7B\u578B\u65E0\u6548"
  );
  const keys = [
    "type",
    ...type === "object" ? ["properties", "required"] : [],
    ...type === "array" ? ["items"] : []
  ];
  for (const key of Object.keys(raw))
    check3(keys.includes(key), fieldPath(path, key) + " \u4E0D\u662F\u652F\u6301\u7684\u7C7B\u578B\u914D\u7F6E");
  const result = type === void 0 ? {} : { type };
  if (raw.properties !== void 0) {
    check3(object(raw.properties), path + ".properties \u9700\u8981\u5BF9\u8C61");
    result.properties = Object.fromEntries(
      Object.entries(raw.properties).map(([name, child]) => [
        name,
        parseWorkflowFieldSchema(child, fieldPath(path, name))
      ])
    );
  }
  if (raw.required !== void 0) {
    check3(
      Array.isArray(raw.required) && raw.required.every((name) => typeof name === "string") && new Set(raw.required).size === raw.required.length,
      path + ".required \u9700\u8981\u4E92\u4E0D\u91CD\u590D\u7684\u5B57\u6BB5\u540D"
    );
    result.required = [...raw.required];
  }
  if (raw.items !== void 0)
    result.items = parseWorkflowFieldSchema(raw.items, path + "[]");
  return result;
}
function parseWorkflowHandoff(raw) {
  check3(object(raw), "\u4EA4\u63A5\u914D\u7F6E\u5FC5\u987B\u662F\u5BF9\u8C61");
  const config = {};
  if (raw.directOnly === true) config.directOnly = true;
  if (raw.outputFields !== void 0)
    config.outputFields = workflowReferences(raw.outputFields);
  if (raw.outputSchema !== void 0) {
    const schema4 = parseWorkflowFieldSchema(raw.outputSchema);
    check3(schema4.type === "object", "JSON \u8F93\u51FA\u7684\u9876\u5C42\u7C7B\u578B\u5FC5\u987B\u662F object");
    const fields = config.outputFields ?? workflowReferences(
      schema4.required ?? Object.keys(schema4.properties ?? {})
    );
    check3(
      !Object.keys(schema4.properties ?? {}).some(
        (name) => !fields.includes(name)
      ) && !schema4.required?.some((name) => !fields.includes(name)),
      "\u9876\u5C42\u7C7B\u578B\u914D\u7F6E\u4E2D\u5305\u542B\u672A\u58F0\u660E\u7684\u8F93\u51FA\u5B57\u6BB5"
    );
    config.outputFields = fields;
    const typed = fields.filter(
      (name) => Object.hasOwn(schema4.properties ?? {}, name) && schema4.properties[name].type !== void 0
    );
    if (typed.length)
      config.outputSchema = {
        type: "object",
        properties: Object.fromEntries(
          typed.map((name) => [name, schema4.properties[name]])
        ),
        required: [...fields]
      };
  }
  if (raw.references !== void 0)
    config.references = workflowReferences(raw.references);
  if (raw.inputs !== void 0) {
    check3(
      Array.isArray(raw.inputs) && raw.inputs.length <= 1e3,
      "\u8F93\u5165\u914D\u7F6E\u65E0\u6548"
    );
    config.inputs = raw.inputs.map((entry) => {
      check3(
        object(entry) && typeof entry.source === "string" && "fields" in entry,
        "\u4EA4\u63A5\u6765\u6E90\u6216\u5B57\u6BB5\u65E0\u6548"
      );
      return { source: entry.source, fields: workflowReferences(entry.fields) };
    });
    check3(
      new Set(config.inputs.map((input) => input.source)).size === config.inputs.length,
      "\u4EA4\u63A5\u6765\u6E90\u91CD\u590D"
    );
  }
  return config;
}
function validateWorkflowHandoffs(tasks) {
  const byId = new Map(tasks.map((task) => [task.id, task]));
  for (const task of tasks) {
    check3(
      !task.handoff?.outputFields || !task.checkpoint && task.kind !== "archive",
      "\u53EA\u6709\u6267\u884C\u4EFB\u52A1\u53EF\u4EE5\u8981\u6C42 JSON \u8F93\u51FA"
    );
    for (const input of task.handoff?.inputs ?? []) {
      const fields = byId.get(input.source)?.handoff?.outputFields;
      check3(
        task.dependencies.includes(input.source) && fields && input.fields.every((field) => fields.includes(field)),
        "\u8BF7\u4E3A JSON \u4EA4\u63A5\u9009\u62E9\u5DF2\u8FDE\u63A5\u7684\u6765\u6E90\u548C\u5DF2\u58F0\u660E\u5B57\u6BB5"
      );
    }
  }
}

// src/workflow-template.mjs
function demand(ok, status, code, message) {
  if (!ok) throw Object.assign(new Error(message), { status, code });
}
var object2 = (v, label) => {
  demand(
    v && typeof v === "object" && !Array.isArray(v),
    400,
    "INVALID_WORKFLOW",
    `${label} \u683C\u5F0F\u65E0\u6548`
  );
  return v;
};
var text2 = (v, label, max, required = false) => {
  demand(
    typeof v === "string" && v.length <= max && (!required || v.trim()),
    400,
    "INVALID_WORKFLOW",
    `${label} \u4E0D\u80FD\u4E3A\u7A7A\u6216\u8D85\u8FC7 ${max} \u5B57\u7B26`
  );
  return v.trim();
};
var array = (v, label, max) => {
  demand(
    Array.isArray(v) && v.length <= max,
    400,
    "INVALID_WORKFLOW",
    `${label} \u683C\u5F0F\u65E0\u6548\u6216\u8FC7\u957F`
  );
  return v;
};
var MAX_WORKFLOW_TEXT_LENGTH = 256e3;
var MAX_WORKFLOW_MEMBERS = 64;
var MAX_WORKFLOW_TASKS = 512;
var MAX_WORKFLOW_DEPENDENCIES = MAX_WORKFLOW_TASKS - 1;
function validateWorkflowTemplate(input, options = {}) {
  const v = object2(input, "\u6A21\u677F");
  const members = array(v.members, "\u6210\u5458", MAX_WORKFLOW_MEMBERS).map((raw) => {
    const m = object2(raw, "\u6210\u5458");
    const access = {};
    for (const key of ["gallerySkill", "galleryMcp"]) {
      if (m[key] === void 0) continue;
      demand(
        typeof m[key] === "boolean",
        400,
        "INVALID_WORKFLOW",
        `${key} \u5FC5\u987B\u662F\u5E03\u5C14\u503C`
      );
      access[key] = m[key];
    }
    return {
      ...access,
      name: text2(m.name, "\u6210\u5458\u540D\u79F0", 80, true),
      summary: text2(m.summary, "\u7B80\u4ECB", MAX_WORKFLOW_TEXT_LENGTH),
      role: text2(m.role, "\u89D2\u8272", MAX_WORKFLOW_TEXT_LENGTH),
      executionPrompt: text2(
        m.executionPrompt,
        "\u6267\u884C\u6307\u4EE4",
        MAX_WORKFLOW_TEXT_LENGTH
      )
    };
  });
  demand(
    members.every(
      (m) => /^[\p{L}\p{N}_-]+$/u.test(m.name) && m.name.toLowerCase() !== "captain"
    ) && new Set(members.map((m) => m.name.toLowerCase())).size === members.length,
    400,
    "INVALID_WORKFLOW",
    "\u6210\u5458\u540D\u79F0\u91CD\u590D\u6216\u65E0\u6548"
  );
  const tasks = array(v.tasks, "\u8282\u70B9", MAX_WORKFLOW_TASKS).map((raw) => {
    const t = object2(raw, "\u8282\u70B9"), g = object2(t.general, "\u4EFB\u52A1\u8981\u6C42");
    const id = text2(t.id, "\u8282\u70B9 ID", 80, true);
    demand(
      /^[a-zA-Z0-9_-]+$/.test(id) && typeof t.checkpoint === "boolean",
      400,
      "INVALID_WORKFLOW",
      "\u8282\u70B9 ID \u6216\u7C7B\u578B\u65E0\u6548"
    );
    demand(
      !/^t\d+$/.test(id) || Number.isSafeInteger(Number(id.slice(1))) && Number(id.slice(1)) < Number.MAX_SAFE_INTEGER,
      400,
      "INVALID_WORKFLOW",
      "\u8282\u70B9\u5E8F\u53F7\u8D85\u51FA\u8303\u56F4"
    );
    demand(
      t.reviewMode === void 0 || t.checkpoint && ["human", "ai"].includes(t.reviewMode),
      400,
      "INVALID_WORKFLOW",
      "\u6A21\u677F\u5BA1\u6838\u65B9\u5F0F\u65E0\u6548"
    );
    demand(
      t.checkpointKind === void 0 || t.checkpoint && ["gate", "acceptance"].includes(t.checkpointKind),
      400,
      "INVALID_WORKFLOW",
      "\u6A21\u677F\u5BA1\u6838\u8282\u70B9\u7C7B\u578B\u65E0\u6548"
    );
    demand(
      t.kind === void 0 || ["work", "archive"].includes(t.kind),
      400,
      "INVALID_WORKFLOW",
      "\u6A21\u677F\u4EFB\u52A1\u7C7B\u578B\u65E0\u6548"
    );
    let archive;
    if (t.kind === "archive") {
      demand(
        !t.checkpoint && !t.assignee,
        400,
        "INVALID_WORKFLOW",
        "\u5F52\u6863\u8282\u70B9\u4E0D\u80FD\u8BBE\u7F6E\u8D1F\u8D23\u4EBA\u6216\u95E8\u63A7"
      );
      const config = t.archive === void 0 ? {} : object2(t.archive, "\u5F52\u6863\u914D\u7F6E");
      demand(
        config.copyFiles === void 0 || typeof config.copyFiles === "boolean",
        400,
        "INVALID_WORKFLOW",
        "copyFiles \u5FC5\u987B\u662F\u5E03\u5C14\u503C"
      );
      archive = {
        copyFiles: config.copyFiles === true,
        paths: [
          ...new Set(
            array(config.paths ?? [], "\u5F52\u6863\u8DEF\u5F84", 100).map(
              (p) => text2(p, "\u5F52\u6863\u8DEF\u5F84", 1e3, true)
            )
          )
        ]
      };
    }
    return {
      ...t.handoff === void 0 ? {} : { handoff: parseWorkflowHandoff(t.handoff) },
      ...t.dynamicRoute === void 0 ? {} : { dynamicRoute: parseWorkflowRoute(t.dynamicRoute) },
      ...t.routeJoin === void 0 ? {} : {
        routeJoin: [
          ...new Set(
            array(t.routeJoin, "\u5206\u652F\u6C47\u5408", MAX_WORKFLOW_DEPENDENCIES).map(
              (id2) => text2(id2, "\u6C47\u5408\u4E0A\u6E38 ID", 80, true)
            )
          )
        ]
      },
      id,
      subject: text2(t.subject, "\u8282\u70B9\u540D\u79F0", 200, true),
      assignee: text2(t.assignee, "\u8D1F\u8D23\u4EBA", 80),
      dependencies: array(
        t.dependencies,
        "\u4F9D\u8D56",
        MAX_WORKFLOW_DEPENDENCIES
      ).map((d) => text2(d, "\u4F9D\u8D56 ID", 80, true)),
      checkpoint: t.checkpoint,
      ...t.checkpointKind ? { checkpointKind: t.checkpointKind } : {},
      ...t.reviewMode ? { reviewMode: t.reviewMode } : {},
      ...archive ? { kind: "archive", archive } : {},
      general: {
        requirements: text2(
          g.requirements,
          "\u4EFB\u52A1\u8981\u6C42",
          MAX_WORKFLOW_TEXT_LENGTH
        ),
        deliverables: text2(g.deliverables, "\u4EA4\u4ED8\u7269", MAX_WORKFLOW_TEXT_LENGTH),
        acceptance: text2(g.acceptance, "\u9A8C\u6536\u6807\u51C6", MAX_WORKFLOW_TEXT_LENGTH)
      }
    };
  });
  demand(
    tasks.length > 0 && new Set(tasks.map((t) => t.id)).size === tasks.length,
    400,
    "INVALID_WORKFLOW",
    `\u9700\u8981 1\u2013${MAX_WORKFLOW_TASKS} \u4E2A\u4E0D\u540C\u7684\u8282\u70B9`
  );
  const ids = new Set(tasks.map((t) => t.id)), names2 = new Set(members.map((m) => m.name));
  for (const t of tasks) {
    demand(
      !(t.checkpoint && t.assignee) && (!t.assignee || t.assignee === "captain" || names2.has(t.assignee)),
      400,
      "INVALID_WORKFLOW",
      "\u8282\u70B9\u8D1F\u8D23\u4EBA\u4E0D\u5B58\u5728\u6216\u4EBA\u5DE5\u8282\u70B9\u5206\u914D\u4E86\u8D1F\u8D23\u4EBA"
    );
    demand(
      t.dependencies.every((id) => ids.has(id)) && new Set(t.dependencies).size === t.dependencies.length,
      400,
      "INVALID_WORKFLOW",
      "\u8282\u70B9\u4F9D\u8D56\u7F3A\u5931\u6216\u91CD\u590D"
    );
  }
  validateWorkflowHandoffs(tasks);
  assertWorkflowDag(tasks);
  const loops = validateWorkflowLoops(v.loops, tasks, members, options);
  validateWorkflowRouting(tasks, loops);
  const positions = {};
  for (const [key, raw] of Object.entries(
    object2(v.positions ?? {}, "\u753B\u5E03\u4F4D\u7F6E")
  )) {
    const p = object2(raw, "\u4F4D\u7F6E");
    demand(
      key.startsWith("task:") && ids.has(key.slice(5)) && ["x", "y"].every(
        (k) => typeof p[k] === "number" && Number.isFinite(p[k]) && Math.abs(p[k]) <= 1e4
      ),
      400,
      "INVALID_WORKFLOW",
      "\u753B\u5E03\u4F4D\u7F6E\u65E0\u6548"
    );
    positions[key] = { x: p.x, y: p.y };
  }
  if (v.agentsMd !== void 0)
    demand(
      typeof v.agentsMd === "string" && v.agentsMd.length <= MAX_WORKFLOW_AGENTS_MD,
      400,
      "INVALID_WORKFLOW",
      "AGENTS.md \u5FC5\u987B\u662F 32768 \u5B57\u7B26\u4EE5\u5185\u7684 Markdown"
    );
  return {
    ...v.agentsMd === void 0 ? {} : { agentsMd: v.agentsMd },
    ...v.references === void 0 ? {} : { references: workflowReferences(v.references) },
    name: text2(v.name, "\u540D\u79F0", 120, true),
    description: text2(v.description, "\u63CF\u8FF0", 2e3),
    inputs: text2(v.inputs, "\u8F93\u5165", 4e3),
    tags: [
      ...new Set(
        array(v.tags, "\u6807\u7B7E", 12).map((t) => text2(t, "\u6807\u7B7E", 40, true))
      )
    ],
    members,
    tasks,
    positions,
    ...loops ? { loops } : {}
  };
}
function workflowFromResource(resource, options = {}) {
  const file = resource.files?.find(
    (f) => f.path === "workflow.json" && f.encoding === "utf8"
  );
  demand(file, 400, "INVALID_WORKFLOW", "\u7F3A\u5C11 workflow.json");
  let definition;
  try {
    definition = JSON.parse(file.content);
  } catch {
    demand(false, 400, "INVALID_WORKFLOW", "workflow.json \u4E0D\u662F\u6709\u6548 JSON");
  }
  return validateWorkflowTemplate(definition, options);
}
function workflowRegistrationInfo(resource) {
  if (resource?.type !== "workflow") return {};
  try {
    const { tasks, loops } = workflowFromResource(resource, { draft: true });
    return {
      gatesWithoutInput: workflowLoopsWithoutExternalEntry(tasks, loops).map(
        (loop) => tasks.find((task) => task.id === loop.gateId).subject
      ),
      needsDev: !!loops?.some((loop) => loop.metric) || tasks.some((task) => task.handoff?.directOnly)
    };
  } catch {
    return {};
  }
}
function workflowTemplateIssues(definition) {
  const issues = [];
  try {
    validateWorkflowTemplate(definition);
  } catch (error) {
    issues.push(error.message);
  }
  if (definition.tasks.some((t) => !t.general.requirements.trim()))
    issues.push("\u8BF7\u586B\u5199\u6BCF\u4E2A\u8282\u70B9\u7684\u901A\u7528\u4EFB\u52A1\u8981\u6C42\u6216\u901A\u7528\u68C0\u67E5\u8981\u6C42");
  return issues;
}
function workflowCanvasPositions(tasks, canvas = {}, fallback = {}) {
  const entries = tasks.flatMap(({ id }) => {
    const point = canvas[id] ?? fallback[`task:${id}`];
    return Number.isFinite(point?.x) && Number.isFinite(point?.y) ? [[id, point]] : [];
  });
  const scale = 1e4 / Math.max(
    1e4,
    ...entries.flatMap(([, p]) => [Math.abs(p.x), Math.abs(p.y)])
  );
  return Object.fromEntries(
    entries.map(([id, p]) => [
      `task:${id}`,
      { x: p.x * scale, y: p.y * scale }
    ])
  );
}

// src/client/workflow-wizard.jsx
var nodeWidth = 220;
var nodeHeight = 110;
var portY = nodeHeight / 2;
var nodeTypes = [["agent", "Agent"], ["task", "\u4EFB\u52A1"], ["gate", "\u95E8\u63A7"], ["human", "\u9A8C\u6536"], ["archive", "\u5F52\u6863"]];
var nodeLabel = (kind) => ({ task: "\u4EFB\u52A1\u8282\u70B9", gate: "\u95E8\u63A7\u5224\u65AD", human: "\u9A8C\u6536\u8282\u70B9", archive: "\u6210\u679C\u5F52\u6863" })[kind];
var memberInitial = (member) => [...member.snapshot?.name || member.label || "A"][0].toUpperCase();
var nodeIcon = (kind) => ({ agent: "agent", task: "file", gate: "workflow", human: "user", archive: "download" })[kind];
var portPoint = (position, side, height = nodeHeight) => side === "reject" ? { x: position.x + nodeWidth / 2, y: position.y + height } : { x: position.x + (side === "out" ? nodeWidth : 0), y: position.y + height / 2 };
var galleryAccess = [
  ["gallerySkill", "\u5141\u8BB8\u4F7F\u7528 Gallery Skill"],
  ["galleryMcp", "\u5141\u8BB8\u4F7F\u7528 Gallery MCP"]
];
function initial(resource) {
  let definition;
  try {
    definition = JSON.parse(
      resource.files.find((f) => f.path === "workflow.json").content
    );
  } catch {
    definition = {
      name: "",
      description: "",
      tags: [],
      inputs: "",
      members: [],
      tasks: [],
      positions: {}
    };
  }
  const saved = resource?.metadata?.workflowCanvas;
  const agents = saved?.agents?.map((a) => ({
    ...a,
    snapshot: definition.members.find(
      (m) => m.name === (a.memberName || a.id)
    )
  })).map((a) => ({
    ...a,
    gallerySkill: a.snapshot?.gallerySkill,
    galleryMcp: a.snapshot?.galleryMcp
  })) || definition.members.map((m, i) => ({
    id: m.name,
    label: m.name,
    resourceId: "",
    snapshot: m,
    gallerySkill: m.gallerySkill,
    galleryMcp: m.galleryMcp,
    skills: [],
    mcps: [],
    position: { x: 40, y: 70 + i * 155 }
  }));
  return {
    definition: {
      ...definition,
      loops: definition.loops?.map((loop) => ({ ...loop, reviewer: agents.find((a) => (a.memberName || a.id) === loop.reviewer)?.id || loop.reviewer })),
      tasks: definition.tasks.map((t) => ({
        ...t,
        assignee: saved ? agents.find((a) => (a.memberName || a.id) === t.assignee)?.id || t.assignee : t.assignee
      }))
    },
    agents,
    positions: saved?.taskPositions || Object.fromEntries(
      definition.tasks.map((t, i) => [
        t.id,
        definition.positions?.[`task:${t.id}`] || {
          x: 380 + i % 3 * 270,
          y: 80 + Math.floor(i / 3) * 180
        }
      ])
    )
  };
}
function WorkflowWizard({
  resource,
  importedResource,
  onClose,
  onSave,
  onList,
  onGet,
  onExtract
}) {
  const l = useGalleryText();
  const source = resource ?? importedResource;
  const [cover, setCover] = (0, import_react12.useState)(source?.metadata?.cover ?? "");
  const [fullscreen, setFullscreen] = (0, import_react12.useState)(false);
  const editor = (0, import_react12.useRef)(null), pan = (0, import_react12.useRef)(null), zoomValue = (0, import_react12.useRef)(1), cameraRef = (0, import_react12.useRef)({ x: 0, y: 0 }), boxDrag = (0, import_react12.useRef)(null);
  const [camera, setCamera] = (0, import_react12.useState)({ x: 0, y: 0 });
  const [selection, setSelection] = (0, import_react12.useState)([]), [marquee, setMarquee] = (0, import_react12.useState)(null);
  function cameraTo(value) {
    cameraRef.current = value;
    setCamera(value);
  }
  const arrow = (0, import_react12.useId)();
  const [start] = (0, import_react12.useState)(() => initial(source));
  const [draft, setDraft] = (0, import_react12.useState)(start.definition), [agents, setAgents] = (0, import_react12.useState)(start.agents), [positions, setPositions] = (0, import_react12.useState)(start.positions);
  const loopsMissingInput = (0, import_react12.useMemo)(
    () => new Set(workflowLoopsWithoutExternalEntry(draft.tasks, draft.loops).map((loop) => loop.gateId)),
    [draft.tasks, draft.loops]
  );
  const joinInputs = (0, import_react12.useMemo)(() => {
    const tasksById = new Map(draft.tasks.map((task2) => [task2.id, task2]));
    return new Map(draft.tasks.filter((task2) => task2.routeJoin?.length).map((task2) => [task2.id, workflowRouteJoinInputs(task2, tasksById)]));
  }, [draft.tasks]);
  const dirty = useDraftChanges({ draft, agents, positions, cover }, Boolean(importedResource));
  const [contextMenu, setContextMenu] = (0, import_react12.useState)(null);
  const connection = (0, import_react12.useRef)(null);
  const [wire, setWire] = (0, import_react12.useState)(null);
  const [catalog, setCatalog] = (0, import_react12.useState)([]);
  const [selected, setSelected] = (0, import_react12.useState)(null), [linkFrom, setLinkFrom] = (0, import_react12.useState)(null), [zoom, setZoom] = (0, import_react12.useState)(1);
  const [error, setError] = (0, import_react12.useState)(""), [loading, setLoading] = (0, import_react12.useState)(true), [busy, setBusy] = (0, import_react12.useState)(false);
  const drag = (0, import_react12.useRef)(null), board = (0, import_react12.useRef)(null), view = (0, import_react12.useRef)(null), pendingAgent = (0, import_react12.useRef)(0);
  (0, import_react12.useEffect)(() => {
    let live = true;
    onList("agent").then((entries) => {
      if (live) setCatalog(entries);
    }).catch((e) => {
      if (live) setError(e.message || String(e));
    }).finally(() => {
      if (live) setLoading(false);
    });
    return () => {
      live = false;
      pendingAgent.current++;
    };
  }, []);
  function zoomAt(next, x, y) {
    const viewport = view.current;
    next = Math.max(0.25, Math.min(2, Math.round(next * 100) / 100));
    if (!viewport || next === zoomValue.current) return;
    const ratio = next / zoomValue.current;
    const old = cameraRef.current;
    cameraTo({ x: x - (x - old.x) * ratio, y: y - (y - old.y) * ratio });
    zoomValue.current = next;
    setZoom(next);
  }
  function fitView() {
    const points = Object.values(positions);
    if (!points.length || !view.current) {
      cameraTo({ x: 0, y: 0 });
      zoomValue.current = 1;
      setZoom(1);
      return;
    }
    const minX = Math.min(...points.map((p) => p.x)), minY = Math.min(...points.map((p) => p.y));
    const maxX = Math.max(...points.map((p) => p.x + nodeWidth)), maxY = Math.max(...Object.entries(positions).map(([id, p]) => p.y + heightFor(id)));
    const z = Math.max(
      0.25,
      Math.min(
        1,
        (view.current.clientWidth - 60) / (maxX - minX),
        (view.current.clientHeight - 60) / (maxY - minY)
      )
    );
    zoomValue.current = z;
    setZoom(z);
    cameraTo({ x: 30 - minX * z, y: 30 - minY * z });
  }
  (0, import_react12.useEffect)(() => {
    fitView();
  }, []);
  function worldPoint(event) {
    const r = view.current.getBoundingClientRect();
    return {
      x: (event.clientX - r.left - cameraRef.current.x) / zoomValue.current,
      y: (event.clientY - r.top - cameraRef.current.y) / zoomValue.current
    };
  }
  (0, import_react12.useEffect)(() => {
    const viewport = view.current;
    const wheel = (event) => {
      event.preventDefault();
      const r = viewport.getBoundingClientRect();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1);
      zoomAt(
        zoomValue.current * Math.exp(-delta * 15e-4),
        event.clientX - r.left,
        event.clientY - r.top
      );
    };
    viewport.addEventListener("wheel", wheel, { passive: false });
    return () => viewport.removeEventListener("wheel", wheel);
  }, []);
  (0, import_react12.useEffect)(() => {
    const change = () => setFullscreen(document.fullscreenElement === editor.current);
    document.addEventListener("fullscreenchange", change);
    return () => document.removeEventListener("fullscreenchange", change);
  }, []);
  async function toggleFullscreen() {
    if (fullscreen) {
      if (document.fullscreenElement === editor.current)
        await document.exitFullscreen();
      setFullscreen(false);
    } else {
      try {
        if (editor.current.requestFullscreen)
          await editor.current.requestFullscreen();
      } catch {
      }
      setFullscreen(true);
    }
  }
  const task = draft.tasks.find(
    (t) => selected?.kind === "task" && t.id === selected.id
  );
  const agent = agents.find(
    (a) => selected?.kind === "agent" && a.id === selected.id
  );
  const update = (patch) => setDraft((d) => ({ ...d, ...patch, ...patch.tasks ? { tasks: reconcileWorkflowRouting(patch.tasks) } : {} }));
  const updateTask = (patch) => setDraft((d) => ({
    ...d,
    tasks: reconcileWorkflowRouting(d.tasks.map(
      (t) => t.id === selected.id ? { ...t, ...patch } : t
    ))
  }));
  const updateAgent = (patch) => setAgents(
    (rows) => rows.map((a) => a.id === selected.id ? { ...a, ...patch } : a)
  );
  const selectedKind = task ? workflowNodeKind(task, draft.loops) : null;
  const selectedLoop = task && draft.loops?.find((loop) => loop.gateId === task.id);
  function setLoop(gateId, patch) {
    setDraft((d) => {
      const gate = d.tasks.find((t) => t.id === gateId);
      const previous = d.loops?.find((loop) => loop.gateId === gateId);
      const next = { gateId, entryId: "", mode: gate?.reviewMode || "human", maxRounds: 3, rejectToEntry: previous ? Boolean(previous.rejectToEntry) : true, ...previous, ...patch };
      return { ...d, loops: [...(d.loops || []).filter((loop) => loop.gateId !== gateId), next] };
    });
  }
  function setReturn(gateId, entryId) {
    if (!entryId) {
      setLoop(gateId, { entryId: "" });
      return;
    }
    try {
      update({ loops: configureRejectTarget(draft.tasks, draft.loops, gateId, entryId) });
    } catch (error2) {
      setError(l(error2.message));
      return;
    }
    setSelected({ kind: "task", id: gateId });
    setSelection([gateId]);
    setError("");
  }
  let loopBody = [], loopIssue = "";
  if (selectedLoop) {
    try {
      loopBody = workflowLoopBody(draft.tasks, selectedLoop);
      validateWorkflowLoops(draft.loops, draft.tasks, agents.map((a) => ({ name: a.id })), { requireExecutionSetup: true });
    } catch (error2) {
      loopIssue = error2.message;
    }
  }
  function add(kind, point) {
    if (busy) return;
    setError("");
    const position = point || {
      x: (60 - cameraRef.current.x) / zoomValue.current + (draft.tasks.length + agents.length) % 3 * 40,
      y: (70 - cameraRef.current.y) / zoomValue.current + (draft.tasks.length + agents.length) % 4 * 45
    };
    if (kind === "agent") {
      if (agents.length >= MAX_WORKFLOW_MEMBERS) return setError(l("\u6700\u591A\u6DFB\u52A0 {0} \u4E2A Agent", MAX_WORKFLOW_MEMBERS));
      const id = createResourceIdentifier("a");
      setAgents((rows) => [
        ...rows,
        {
          id,
          label: l("\u9009\u62E9 Agent"),
          resourceId: "",
          skills: [],
          mcps: [],
          gallerySkill: false,
          galleryMcp: false,
          position
        }
      ]);
      setSelected({ kind: "agent", id });
      setSelection([]);
    } else {
      if (draft.tasks.length >= MAX_WORKFLOW_TASKS)
        return setError(l("\u6700\u591A\u6DFB\u52A0 {0} \u4E2A\u6D41\u7A0B\u8282\u70B9", MAX_WORKFLOW_TASKS));
      const id = createResourceIdentifier("t");
      update({
        tasks: [
          ...draft.tasks,
          {
            id,
            subject: kind === "human" ? l("\u9A8C\u6536\u786E\u8BA4") : kind === "gate" ? l("\u5BA1\u6838\u5224\u65AD") : kind === "archive" ? l("\u6210\u679C\u5F52\u6863") : l("\u65B0\u4EFB\u52A1"),
            assignee: "",
            dependencies: [],
            checkpoint: kind === "human" || kind === "gate",
            ...["human", "gate"].includes(kind) ? { checkpointKind: kind === "gate" ? "gate" : "acceptance", reviewMode: "human" } : {},
            ...kind === "archive" ? { kind: "archive", archive: { copyFiles: false, paths: [] } } : {},
            general: { requirements: kind === "archive" ? l("\u6574\u7406\u5E76\u5F52\u6863\u4E0A\u6E38\u4EFB\u52A1\u7684\u6210\u679C\u548C\u8BC1\u636E\u3002") : "", deliverables: "", acceptance: "" }
          }
        ]
      });
      setPositions((p) => ({ ...p, [id]: position }));
      setSelected({ kind: "task", id });
      setSelection([id]);
    }
  }
  function pointerDown(event, kind, id) {
    if (event.button !== 0 || busy || event.target.closest(".gal-flow-ports"))
      return;
    event.stopPropagation();
    let ids = selection.includes(id) ? selection : [id];
    if (event.shiftKey) {
      ids = selection.includes(id) ? selection.filter((value) => value !== id) : [...selection, id];
      setSelection(ids);
      setSelected(
        ids.length === 1 ? {
          kind: agents.some((a) => a.id === ids[0]) ? "agent" : "task",
          id: ids[0]
        } : null
      );
      return;
    }
    setSelection(ids);
    setSelected(ids.length === 1 ? { kind, id } : null);
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      ids,
      positions: { ...positions }
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function move(event) {
    if (!drag.current) return;
    const d = drag.current, dx = (event.clientX - d.x) / zoomValue.current, dy = (event.clientY - d.y) / zoomValue.current;
    const point = (id) => ({
      x: Math.round(d.positions[id].x + dx),
      y: Math.round(d.positions[id].y + dy)
    });
    setPositions(
      (p) => Object.fromEntries(
        Object.entries(p).map(([id, value]) => [
          id,
          d.ids.includes(id) ? point(id) : value
        ])
      )
    );
  }
  function endGesture(event) {
    pan.current = null;
    boxDrag.current = null;
    setMarquee(null);
    event.currentTarget.classList.remove("gal-flow-panning");
  }
  function connect(to, from = linkFrom, outcomeId) {
    if (!from)
      return setError(l("\u4ECE\u524D\u7F6E\u8282\u70B9\u7684\u8F93\u51FA\u5706\u70B9\u62D6\u52A8\u5230\u540E\u7EED\u8282\u70B9\u7684\u8F93\u5165\u5706\u70B9"));
    try {
      const next = connectWorkflowNodes(draft.tasks, draft.loops, from, to);
      if (outcomeId) next.tasks = next.tasks.map((row) => row.id === from && row.dynamicRoute ? { ...row, dynamicRoute: { ...row.dynamicRoute, outcomes: row.dynamicRoute.outcomes.map((outcome) => outcome.id === outcomeId ? { ...outcome, targets: [.../* @__PURE__ */ new Set([...outcome.targets, to])] } : outcome) } } : row);
      update(next);
      setError("");
      setLinkFrom(null);
    } catch (e) {
      setError(e.message);
    }
  }
  function startWire(event, id, side, outcomeId) {
    if (event.button !== 0 || busy) return;
    event.preventDefault();
    event.stopPropagation();
    connection.current = { id, side, outcomeId };
    setLinkFrom(id);
    setWire(worldPoint(event));
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function wireTarget(event, start2) {
    if (!start2) return null;
    const port = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-flow-port]");
    if (!port || !view.current?.contains(port)) return null;
    const { flowPort, node } = port.dataset;
    const compatible = start2.side === "in" ? ["out", "reject"].includes(flowPort) : flowPort === "in";
    return compatible && node !== start2.id ? port.dataset : null;
  }
  function moveWire(event) {
    const start2 = connection.current;
    if (!start2) return;
    const target = wireTarget(event, start2);
    const position = positions[target?.node];
    setWire(position ? {
      ...wirePoint(target.node, target.flowPort, target.outcome),
      target: target.node,
      side: target.flowPort
    } : worldPoint(event));
  }
  function finishWire(event) {
    const start2 = connection.current;
    const target = wireTarget(event, start2);
    if (target) {
      if (start2.side === "reject" || target.flowPort === "reject") {
        setReturn(start2.side === "reject" ? start2.id : target.node, start2.side === "reject" ? target.node : start2.id);
      } else connect(start2.side === "out" ? target.node : start2.id, start2.side === "out" ? start2.id : target.node, start2.side === "out" ? start2.outcomeId : target.outcome);
    }
    connection.current = null;
    setWire(null);
    setLinkFrom(null);
  }
  async function extractMember() {
    const id = agent.id;
    setBusy(true);
    setError("");
    try {
      const result = await onExtract(agent.resourceId);
      setAgents(
        (rows) => rows.map((a) => a.id === id ? { ...a, snapshot: result } : a)
      );
    } catch (e) {
      setError(e?.rpcError?.message || e.message || String(e));
    } finally {
      setBusy(false);
    }
  }
  async function chooseAgent(id) {
    const ticket = ++pendingAgent.current, nodeId = selected.id;
    if (!id) {
      updateAgent({ resourceId: "", label: l("\u9009\u62E9 Agent"), snapshot: null });
      return;
    }
    setBusy(true);
    setError("");
    try {
      const row = await onGet(id);
      if (ticket !== pendingAgent.current) return;
      setAgents(
        (rows) => rows.map(
          (a) => a.id === nodeId ? {
            ...a,
            resourceId: id,
            label: row.name,
            snapshot: {
              name: row.metadata?.agent?.slug || row.name.replace(/[^\p{L}\p{N}_-]/gu, "-").slice(0, 80) || nodeId,
              summary: row.description,
              role: row.name,
              executionPrompt: row.files.find((f) => f.path === "AGENT.md")?.content || ""
            },
            resourceDigest: row.digest
          } : a
        )
      );
    } catch (e) {
      setError(e.message || String(e));
    } finally {
      if (ticket === pendingAgent.current) setBusy(false);
    }
  }
  function remove(ids = selection) {
    if (busy) return;
    if (!Array.isArray(ids)) ids = selection;
    const deleted = new Set(ids);
    setAgents((rows) => rows.filter((a) => !deleted.has(a.id)));
    setDraft((d) => ({
      ...d,
      loops: d.loops?.filter((loop) => !deleted.has(loop.gateId)).map((loop) => ({ ...loop, ...deleted.has(loop.entryId) ? { entryId: "" } : {}, rejectTaskIds: loop.rejectTaskIds?.filter((id) => !deleted.has(id)), ...deleted.has(loop.reviewer) ? { reviewer: void 0 } : {} })),
      tasks: reconcileWorkflowRouting(d.tasks.filter((t) => !deleted.has(t.id)).map((t) => ({
        ...t,
        assignee: deleted.has(t.assignee) ? "" : t.assignee,
        dependencies: t.dependencies.filter((id) => !deleted.has(id))
      })))
    }));
    setPositions(
      (p) => Object.fromEntries(Object.entries(p).filter(([id]) => !deleted.has(id)))
    );
    if (deleted.has(linkFrom)) {
      setLinkFrom(null);
      setWire(null);
      connection.current = null;
    }
    setSelected(null);
    setSelection([]);
    setContextMenu(null);
    view.current?.focus({ preventScroll: true });
  }
  (0, import_react12.useEffect)(() => {
    const key = (event) => {
      if (!editor.current?.contains(event.target)) return;
      if (event.key === "Escape" && contextMenu) {
        event.preventDefault();
        event.stopImmediatePropagation();
        setContextMenu(null);
        return;
      }
      if (event.key !== "Delete" || event.isComposing || event.target.closest(
        'input,textarea,select,[contenteditable="true"]'
      ) || !selection.length && selected?.kind !== "agent" || busy)
        return;
      const overlays = document.querySelectorAll("[data-gallery-modal]");
      if (overlays.length && !overlays[overlays.length - 1].contains(editor.current))
        return;
      event.preventDefault();
      remove(selected?.kind === "agent" ? [selected.id] : selection);
    };
    const outside = (event) => {
      if (!event.target.closest(".gal-flow-context-menu")) setContextMenu(null);
    };
    document.addEventListener("keydown", key, true);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", key, true);
      document.removeEventListener("pointerdown", outside);
    };
  }, [contextMenu, selection, selected, busy, linkFrom]);
  async function save() {
    setError("");
    try {
      if (agents.some((a) => !a.resourceId && !a.snapshot))
        throw Error(l("\u8BF7\u4E3A\u6BCF\u4E2A\u6210\u5458\u9009\u62E9\u8D44\u6E90\u5E93\u4E2D\u7684 Agent"));
      const value = validateWorkflowTemplate({
        ...draft,
        loops: draft.loops?.map((loop) => ({ ...loop, reviewer: agents.find((a) => a.id === loop.reviewer)?.snapshot?.name || loop.reviewer })),
        members: agents.map((a) => ({ ...a.snapshot, gallerySkill: a.gallerySkill, galleryMcp: a.galleryMcp })),
        tasks: draft.tasks.map((t) => ({
          ...t,
          ...t.kind === "archive" ? { archive: { ...t.archive, paths: (t.archive?.paths || []).map((p) => p.trim()).filter(Boolean) } } : {},
          assignee: t.assignee ? agents.find((a) => a.id === t.assignee)?.snapshot?.name || t.assignee : ""
        })),
        positions: workflowCanvasPositions(draft.tasks, positions, draft.positions)
      }, { draft: true });
      setBusy(true);
      await onSave({
        type: "workflow",
        name: value.name,
        description: value.description,
        tags: value.tags,
        files: [
          {
            path: "workflow.json",
            encoding: "utf8",
            content: JSON.stringify(value, null, 2) + "\n"
          }
        ],
        metadata: {
          ...withResourceCover(source?.metadata, cover),
          format: "dsh-teamflow-template-v1",
          workflowCanvas: {
            version: 1,
            draft: workflowTemplateIssues(value).length > 0,
            taskPositions: positions,
            agents: agents.map(({ snapshot, ...node }) => ({
              ...node,
              memberName: snapshot?.name
            }))
          }
        },
        references: source?.references || []
      });
    } catch (e) {
      setError(e?.rpcError?.message || e.message || String(e));
      setBusy(false);
    }
  }
  const taskActor = (task2) => task2.assignee || draft.loops?.find((loop) => loop.gateId === task2.id && loop.mode === "ai")?.reviewer;
  function heightFor(id) {
    return Math.max(nodeHeight, ((draft.tasks.find((row) => row.id === id)?.dynamicRoute?.outcomes.length || 0) + 1) * 22);
  }
  function wirePoint(id, side, outcomeId) {
    const point = portPoint(positions[id], side, heightFor(id));
    const outcomes = draft.tasks.find((row) => row.id === id)?.dynamicRoute?.outcomes;
    const index = outcomes?.findIndex((row) => row.id === outcomeId) ?? -1;
    return side === "out" && index >= 0 ? { ...point, y: positions[id].y + (index + 1) * heightFor(id) / (outcomes.length + 1) } : point;
  }
  function edge(from, to, key, { fromId, toId, returning = false, edgeKind, gateId, outcomeId }) {
    if (!from || !to) return null;
    const outcomes = returning ? [] : draft.tasks.find((row) => row.id === fromId)?.dynamicRoute?.outcomes.filter((row) => row.targets.includes(toId) && (!outcomeId || row.id === outcomeId)) || [];
    const routeLabel = outcomes?.map((row) => workflowRouteLabel(row, draft.tasks.find((task2) => task2.id === fromId)?.dynamicRoute)).join(" / ");
    const start2 = wirePoint(fromId, "out", outcomes?.[0]?.id);
    const end = wirePoint(toId, "in");
    const bottom = returning && draft.tasks.find((t) => t.id === fromId)?.checkpoint;
    const path = bottom ? `M${from.x + nodeWidth / 2},${from.y + nodeHeight} C${from.x + nodeWidth / 2},${Math.max(from.y, to.y) + nodeHeight + 100} ${to.x - 80},${Math.max(from.y, to.y) + nodeHeight + 100} ${to.x},${end.y}` : `M${start2.x},${start2.y} C${start2.x + 70},${start2.y} ${to.x - 70},${end.y} ${to.x},${end.y}`;
    const pass = !returning && workflowNodeKind(draft.tasks.find((t) => t.id === fromId) || {}, draft.loops) === "gate";
    const joining = !returning && joinInputs.get(toId)?.has(fromId);
    const edgeClass = returning ? "gal-flow-reject-edge" : routeLabel ? "gal-flow-route-edge" : pass ? "gal-flow-pass-edge" : "";
    const edgeLabel = returning ? l("REJECT \xB7 \u8FD4\u5DE5") : [routeLabel || (pass ? "PASS" : ""), joining ? l("\u5206\u652F\u6C47\u5408") : ""].filter(Boolean).join(" \xB7 ");
    return /* @__PURE__ */ import_react12.default.createElement("g", { key }, /* @__PURE__ */ import_react12.default.createElement(
      "path",
      {
        className: joining ? `${edgeClass} gal-flow-join-edge` : edgeClass,
        markerEnd: `url(#${arrow})`,
        d: path
      }
    ), edgeLabel && /* @__PURE__ */ import_react12.default.createElement("text", { className: returning ? "gal-flow-reject-label" : "gal-flow-pass-label", x: returning ? (from.x + to.x) / 2 : (from.x + nodeWidth + to.x) / 2, y: bottom ? Math.max(from.y, to.y) + nodeHeight + 70 : (from.y + to.y) / 2 + portY - 10 }, edgeLabel), /* @__PURE__ */ import_react12.default.createElement(
      "path",
      {
        className: "gal-flow-edge-hit",
        d: path,
        "data-edge-return": returning ? "true" : void 0,
        "data-edge-kind": edgeKind,
        "data-edge-gate": gateId,
        "data-edge-from": fromId,
        "data-edge-to": toId,
        "data-edge-outcome": outcomeId
      }
    ));
  }
  return /* @__PURE__ */ import_react12.default.createElement(
    Modal,
    {
      onClose: () => {
        if (fullscreen) {
          void toggleFullscreen();
          return;
        }
        if (!busy) onClose(dirty);
      }
    },
    /* @__PURE__ */ import_react12.default.createElement(
      "section",
      {
        ref: editor,
        className: `gal-dialog gal-flow-editor ${fullscreen ? "gal-flow-fullscreen" : ""}`,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": resource ? l("\u7F16\u8F91 Workflow") : l("\u65B0\u5EFA Workflow"),
        tabIndex: -1
      },
      /* @__PURE__ */ import_react12.default.createElement("header", { className: "gal-dialog-head" }, /* @__PURE__ */ import_react12.default.createElement("h2", null, /* @__PURE__ */ import_react12.default.createElement(Glyph, { name: "workflow" }), l(" Workflow \u753B\u5E03")), /* @__PURE__ */ import_react12.default.createElement("span", { className: "gal-flow-status" }, l("\u53EF\u4FDD\u5B58\u8349\u7A3F \xB7 \u8865\u5168\u540E\u6CE8\u518C\u5230 TeamFlow")), /* @__PURE__ */ import_react12.default.createElement(
        "button",
        {
          "aria-label": l("\u5173\u95ED\u7F16\u8F91"),
          disabled: busy,
          onClick: async () => {
            if (fullscreen) await toggleFullscreen();
            onClose(dirty);
          }
        },
        /* @__PURE__ */ import_react12.default.createElement(Glyph, { name: "close" })
      )),
      /* @__PURE__ */ import_react12.default.createElement("div", { className: "gal-flow-toolbar" }, /* @__PURE__ */ import_react12.default.createElement("div", null, nodeTypes.map(([kind, label]) => /* @__PURE__ */ import_react12.default.createElement(
        "button",
        {
          key: kind,
          disabled: busy,
          draggable: !busy && kind !== "agent",
          onDragStart: (e) => e.dataTransfer.setData("application/gallery-node", kind),
          onClick: () => add(kind)
        },
        /* @__PURE__ */ import_react12.default.createElement(
          Glyph,
          {
            name: nodeIcon(kind)
          }
        ),
        kind === "agent" ? l("\u6DFB\u52A0Agent\u6210\u5458") : l("\u6DFB\u52A0{0}\u8282\u70B9", l(label))
      ))), /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u7F29\u653E"), /* @__PURE__ */ import_react12.default.createElement(
        "select",
        {
          "aria-label": l("\u753B\u5E03\u7F29\u653E"),
          value: zoom,
          onChange: (e) => zoomAt(
            Number(e.target.value),
            view.current.clientWidth / 2,
            view.current.clientHeight / 2
          )
        },
        [.../* @__PURE__ */ new Set([0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, zoom])].sort((a, b) => a - b).map((z) => /* @__PURE__ */ import_react12.default.createElement("option", { key: z, value: z }, Math.round(z * 100), "%"))
      )), /* @__PURE__ */ import_react12.default.createElement(
        "button",
        {
          onClick: () => {
            setSelected(null);
            setSelection([]);
          }
        },
        l("\u6D41\u7A0B\u4FE1\u606F")
      ), /* @__PURE__ */ import_react12.default.createElement(
        "button",
        {
          onClick: () => {
            fitView();
          }
        },
        l("\u91CD\u7F6E\u89C6\u56FE")
      ), /* @__PURE__ */ import_react12.default.createElement(
        "button",
        {
          "aria-label": fullscreen ? l("\u9000\u51FA\u5168\u5C4F") : l("\u5168\u5C4F\u753B\u5E03"),
          onClick: toggleFullscreen
        },
        fullscreen ? l("\u9000\u51FA\u5168\u5C4F") : l("\u5168\u5C4F\u753B\u5E03")
      )),
      error && /* @__PURE__ */ import_react12.default.createElement("p", { role: "alert", className: "gal-flow-error" }, l(error), /* @__PURE__ */ import_react12.default.createElement("button", { "aria-label": l("\u5173\u95ED\u9519\u8BEF"), onClick: () => setError("") }, /* @__PURE__ */ import_react12.default.createElement(Glyph, { name: "close" }))),
      /* @__PURE__ */ import_react12.default.createElement("div", { className: "gal-flow-body" }, /* @__PURE__ */ import_react12.default.createElement("aside", { className: "gal-flow-roster", "aria-label": l("Agent \u6210\u5458\u5217\u8868") }, /* @__PURE__ */ import_react12.default.createElement("header", null, /* @__PURE__ */ import_react12.default.createElement("strong", null, l("Agent \u6210\u5458")), /* @__PURE__ */ import_react12.default.createElement("span", null, agents.length)), /* @__PURE__ */ import_react12.default.createElement("div", { className: "gal-flow-roster-list" }, agents.map((a) => {
        const owned = draft.tasks.filter((t) => taskActor(t) === a.id);
        const active = selected?.kind === "agent" && selected.id === a.id;
        return /* @__PURE__ */ import_react12.default.createElement(
          "button",
          {
            key: a.id,
            type: "button",
            className: "gal-flow-member",
            "data-flow-member": a.id,
            "aria-pressed": active,
            "aria-label": l("\u7F16\u8F91 Agent \xB7 {0}", a.label),
            title: a.snapshot?.summary || a.label,
            onClick: () => {
              setSelected({ kind: "agent", id: a.id });
              setSelection([]);
            }
          },
          /* @__PURE__ */ import_react12.default.createElement("span", { className: "gal-flow-avatar", "aria-hidden": "true" }, memberInitial(a)),
          /* @__PURE__ */ import_react12.default.createElement("span", { className: "gal-flow-member-copy" }, /* @__PURE__ */ import_react12.default.createElement("strong", null, a.label), /* @__PURE__ */ import_react12.default.createElement("small", null, a.snapshot?.summary || l("\u9009\u62E9\u8D44\u6E90\u5E76\u914D\u7F6E\u6210\u5458")), /* @__PURE__ */ import_react12.default.createElement("span", { className: "gal-flow-member-meta" }, /* @__PURE__ */ import_react12.default.createElement("span", null, owned.length, l(" \u4E2A\u8282\u70B9")), /* @__PURE__ */ import_react12.default.createElement("span", { title: `Skill ${a.gallerySkill === false ? l("\u5173\u95ED") : l("\u5F00\u542F")}`, "aria-label": `Skill ${a.gallerySkill === false ? l("\u5173\u95ED") : l("\u5F00\u542F")}`, "data-enabled": a.gallerySkill !== false }, /* @__PURE__ */ import_react12.default.createElement(Glyph, { name: "skill", size: 12 })), /* @__PURE__ */ import_react12.default.createElement("span", { title: `MCP ${a.galleryMcp === false ? l("\u5173\u95ED") : l("\u5F00\u542F")}`, "aria-label": `MCP ${a.galleryMcp === false ? l("\u5173\u95ED") : l("\u5F00\u542F")}`, "data-enabled": a.galleryMcp !== false }, /* @__PURE__ */ import_react12.default.createElement(Glyph, { name: "mcp", size: 12 }))))
        );
      }), !agents.length && /* @__PURE__ */ import_react12.default.createElement("p", null, l("\u6DFB\u52A0\u6210\u5458\uFF0C\u518D\u4E3A\u4EFB\u52A1\u5206\u914D\u8D1F\u8D23\u4EBA\u3002")))), /* @__PURE__ */ import_react12.default.createElement(
        "div",
        {
          className: "gal-flow-view",
          ref: view,
          tabIndex: 0,
          onContextMenu: (e) => e.preventDefault(),
          style: {
            "--gal-flow-node-width": `${nodeWidth}px`,
            "--gal-flow-node-height": `${nodeHeight}px`,
            backgroundPosition: `${camera.x}px ${camera.y}px`,
            backgroundSize: `${22 * zoom}px ${22 * zoom}px`
          },
          onPointerDown: (e) => {
            if (e.button === 2) {
              e.preventDefault();
              pan.current = {
                x: e.clientX,
                y: e.clientY,
                startX: cameraRef.current.x,
                startY: cameraRef.current.y,
                nodeId: e.target.closest("[data-flow-node]")?.dataset.flowNode,
                edge: e.target.closest("[data-edge-from]")?.dataset,
                moved: false
              };
              e.currentTarget.classList.add("gal-flow-panning");
            } else if (e.button === 0 && !e.target.closest(".gal-flow-node")) {
              const point = worldPoint(e);
              boxDrag.current = { point, base: e.shiftKey ? selection : [] };
              setSelected(null);
              if (!e.shiftKey) setSelection([]);
            } else return;
            e.currentTarget.setPointerCapture(e.pointerId);
          },
          onPointerMove: (e) => {
            if (pan.current) {
              const p = pan.current;
              if (Math.hypot(e.clientX - p.x, e.clientY - p.y) > 4) {
                p.moved = true;
              }
              if (!p.moved) return;
              cameraTo({
                x: p.startX + e.clientX - p.x,
                y: p.startY + e.clientY - p.y
              });
            } else if (boxDrag.current) {
              const current = worldPoint(e), start2 = boxDrag.current.point;
              const r = {
                x: Math.min(start2.x, current.x),
                y: Math.min(start2.y, current.y),
                width: Math.abs(start2.x - current.x),
                height: Math.abs(start2.y - current.y)
              };
              setMarquee(r);
              const nodes = [
                ...Object.entries(positions).map(([id, p]) => ({ id, p }))
              ];
              setSelection([
                .../* @__PURE__ */ new Set([
                  ...boxDrag.current.base,
                  ...nodes.filter(
                    ({ id, p }) => p.x < r.x + r.width && p.x + nodeWidth > r.x && p.y < r.y + r.height && p.y + heightFor(id) > r.y
                  ).map((n) => n.id)
                ])
              ]);
            }
          },
          onPointerUp: (e) => {
            const gesture = pan.current;
            endGesture(e);
            if (busy || e.button !== 2 || !gesture || gesture.moved || Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) > 4) return;
            const id = gesture.nodeId;
            const ids = id ? selection.includes(id) ? selection : [id] : [];
            if (id) {
              setSelection(ids);
              setSelected(
                ids.length === 1 ? {
                  kind: agents.some((a) => a.id === id) ? "agent" : "task",
                  id
                } : null
              );
            }
            setContextMenu({
              x: Math.max(8, Math.min(e.clientX, window.innerWidth - 215)),
              y: Math.max(8, Math.min(e.clientY, window.innerHeight - 165)),
              point: worldPoint(e),
              ids,
              edge: gesture.edge
            });
            view.current?.focus({ preventScroll: true });
          },
          onPointerCancel: endGesture,
          onLostPointerCapture: endGesture,
          onDragOver: (e) => e.preventDefault(),
          onDrop: (e) => {
            e.preventDefault();
            const kind = e.dataTransfer.getData("application/gallery-node");
            if (!nodeTypes.some(([type]) => type === kind)) return;
            add(kind, worldPoint(e));
          }
        },
        /* @__PURE__ */ import_react12.default.createElement("div", { style: { width: "100%", height: "100%" } }, /* @__PURE__ */ import_react12.default.createElement(
          "div",
          {
            className: "gal-flow-board",
            ref: board,
            style: {
              width: 1,
              height: 1,
              transform: `translate(${camera.x}px, ${camera.y}px) scale(${zoom})`
            }
          },
          /* @__PURE__ */ import_react12.default.createElement(
            "svg",
            {
              className: "gal-flow-edges",
              width: 1,
              height: 1,
              "aria-hidden": "true"
            },
            /* @__PURE__ */ import_react12.default.createElement("defs", null, /* @__PURE__ */ import_react12.default.createElement(
              "marker",
              {
                id: arrow,
                viewBox: "0 0 10 10",
                refX: "9",
                refY: "5",
                markerWidth: "7",
                markerHeight: "7",
                orient: "auto-start-reverse"
              },
              /* @__PURE__ */ import_react12.default.createElement(
                "polygon",
                {
                  points: "0 0, 10 5, 0 10",
                  fill: "var(--g-accent)"
                }
              )
            )),
            wire && connection.current && (() => {
              const from = connection.current.side !== "in" ? wirePoint(connection.current.id, connection.current.side, connection.current.outcomeId) : wire;
              const to = connection.current.side !== "in" ? wire : wirePoint(connection.current.id, "in");
              return /* @__PURE__ */ import_react12.default.createElement(
                "path",
                {
                  className: "gal-flow-wire-preview",
                  d: `M${from.x},${from.y} C${from.x + 70},${from.y} ${to.x - 70},${to.y} ${to.x},${to.y}`
                }
              );
            })(),
            draft.tasks.flatMap((t) => [
              ...t.dependencies.flatMap((id) => {
                const outcomes = draft.tasks.find((row) => row.id === id)?.dynamicRoute?.outcomes.filter((row) => row.targets.includes(t.id));
                return (outcomes?.length ? outcomes : [void 0]).map((outcome) => edge(positions[id], positions[t.id], `${id}:${t.id}:${outcome?.id || "dependency"}`, { fromId: id, toId: t.id, outcomeId: outcome?.id, returning: draft.loops?.some((loop) => loop.rejectTaskIds?.includes(id) && loop.rejectTaskIds.includes(t.id)) }));
              })
            ]),
            (draft.loops || []).flatMap((loop) => workflowRejectEdges(draft.tasks, loop).map(({ from, to, kind }) => edge(positions[from], positions[to], `reject:${loop.gateId}:${from}:${to}`, { fromId: from, toId: to, returning: true, edgeKind: kind, gateId: loop.gateId })))
          ),
          marquee && /* @__PURE__ */ import_react12.default.createElement(
            "div",
            {
              className: "gal-flow-marquee",
              style: {
                left: marquee.x,
                top: marquee.y,
                width: marquee.width,
                height: marquee.height
              }
            }
          ),
          [
            ...draft.tasks.map((t) => ({
              kind: "task",
              id: t.id,
              title: t.subject,
              position: positions[t.id],
              human: t.checkpoint,
              nodeType: workflowNodeKind(t, draft.loops),
              missingLoopInput: loopsMissingInput.has(t.id),
              subtitle: t.kind === "archive" ? t.archive?.copyFiles ? l("\u5F52\u6863\u6210\u679C\u4E0E\u6587\u4EF6") : l("\u5F52\u6863\u8BC1\u636E\u4E0E\u6458\u8981") : t.checkpoint ? (draft.loops?.find((loop) => loop.gateId === t.id)?.mode || t.reviewMode) === "ai" ? l("AI \u5BA1\u6838") : l("\u4EBA\u5DE5\u5BA1\u6838") : agents.find((a) => a.id === t.assignee)?.label || l("\u672A\u6307\u5B9A Agent")
            }))
          ].map((n) => /* @__PURE__ */ import_react12.default.createElement(
            "article",
            {
              className: `gal-flow-node ${n.kind} ${n.nodeType || ""} ${draft.loops?.some((loop) => loop.rejectTaskIds?.includes(n.id)) ? "gal-flow-reject-task" : ""} ${selection.includes(n.id) ? "selected" : ""}`,
              style: { left: n.position.x, top: n.position.y, height: heightFor(n.id) },
              key: n.id,
              "data-flow-node": n.id,
              "data-member-match": selected?.kind === "agent" && taskActor(draft.tasks.find((t) => t.id === n.id)) === selected.id ? "true" : void 0,
              onPointerDown: (e) => pointerDown(e, n.kind, n.id),
              onPointerMove: move,
              onPointerUp: () => {
                drag.current = null;
              },
              onPointerCancel: () => {
                drag.current = null;
              }
            },
            /* @__PURE__ */ import_react12.default.createElement(
              "button",
              {
                className: "gal-flow-grip",
                "aria-label": l("\u79FB\u52A8 {0}", n.title)
              },
              /* @__PURE__ */ import_react12.default.createElement(
                Glyph,
                {
                  name: nodeIcon(n.nodeType || n.kind)
                }
              ),
              draft.loops?.some((loop) => loop.rejectTaskIds?.includes(n.id)) ? l("\u4EC5\u9000\u56DE\u65F6\u6267\u884C") : draft.tasks.find((row) => row.id === n.id)?.dynamicRoute ? l("\u52A8\u6001\u5206\u652F") : n.kind === "agent" ? "AGENT" : l(nodeLabel(n.nodeType))
            ),
            /* @__PURE__ */ import_react12.default.createElement(
              "button",
              {
                className: "gal-flow-node-title",
                onClick: (e) => {
                  if (e.detail === 0) {
                    setSelection([n.id]);
                    setSelected({ kind: n.kind, id: n.id });
                  }
                }
              },
              n.title || l("\u672A\u547D\u540D\u8282\u70B9")
            ),
            agents.find((a) => a.id === taskActor(draft.tasks.find((t) => t.id === n.id))) ? (() => {
              const owner = agents.find((a) => a.id === taskActor(draft.tasks.find((t) => t.id === n.id)));
              return /* @__PURE__ */ import_react12.default.createElement(
                "button",
                {
                  type: "button",
                  className: "gal-flow-assignee",
                  "aria-label": l("\u7F16\u8F91\u8D1F\u8D23\u4EBA \xB7 {0}", owner.label),
                  title: owner.snapshot?.summary || owner.label,
                  onPointerDown: (e) => e.stopPropagation(),
                  onClick: () => {
                    setSelected({ kind: "agent", id: owner.id });
                    setSelection([]);
                  }
                },
                /* @__PURE__ */ import_react12.default.createElement("span", { className: "gal-flow-avatar", "aria-hidden": "true" }, memberInitial(owner)),
                /* @__PURE__ */ import_react12.default.createElement("span", null, owner.label),
                n.nodeType === "gate" && /* @__PURE__ */ import_react12.default.createElement("small", { className: n.missingLoopInput ? "gal-flow-input-warning" : void 0 }, l(n.missingLoopInput ? "\u7F3A\u5C11\u73AF\u5916\u8F93\u5165" : "\u5BA1\u6838"))
              );
            })() : n.missingLoopInput ? /* @__PURE__ */ import_react12.default.createElement("p", { className: "gal-flow-input-warning" }, l("\u7F3A\u5C11\u73AF\u5916\u8F93\u5165")) : /* @__PURE__ */ import_react12.default.createElement("p", null, n.subtitle),
            n.kind === "task" && /* @__PURE__ */ import_react12.default.createElement("div", { className: "gal-flow-ports" }, /* @__PURE__ */ import_react12.default.createElement(
              "button",
              {
                "aria-label": l("\u8FDE\u5165"),
                title: l("\u8F93\u5165\uFF1A\u8FDE\u63A5\u524D\u7F6E\u8282\u70B9"),
                className: "gal-flow-port-in",
                "data-flow-port": "in",
                "data-snap": wire?.target === n.id && wire.side === "in" ? "true" : void 0,
                "data-node": n.id,
                onPointerDown: (e) => startWire(e, n.id, "in"),
                onPointerMove: moveWire,
                onPointerUp: finishWire,
                onPointerCancel: () => {
                  connection.current = null;
                  setWire(null);
                  setLinkFrom(null);
                }
              },
              /* @__PURE__ */ import_react12.default.createElement("span", { className: "gal-sr-only" }, l("\u8FDE\u5165"))
            ), !draft.tasks.find((row) => row.id === n.id)?.dynamicRoute && /* @__PURE__ */ import_react12.default.createElement(
              "button",
              {
                "aria-label": l("\u8FDE\u51FA"),
                title: n.nodeType === "gate" ? l("PASS\uFF1A\u8FDE\u63A5\u901A\u8FC7\u540E\u6267\u884C\u7684\u8282\u70B9") : l("\u8F93\u51FA\uFF1A\u8FDE\u63A5\u540E\u7EED\u8282\u70B9"),
                className: "gal-flow-port-out",
                "aria-pressed": linkFrom === n.id,
                "data-flow-port": "out",
                "data-snap": wire?.target === n.id && wire.side === "out" ? "true" : void 0,
                "data-node": n.id,
                onPointerDown: (e) => startWire(e, n.id, "out"),
                onPointerMove: moveWire,
                onPointerUp: finishWire,
                onPointerCancel: () => {
                  connection.current = null;
                  setWire(null);
                  setLinkFrom(null);
                }
              },
              /* @__PURE__ */ import_react12.default.createElement("span", { className: "gal-sr-only" }, l("\u8FDE\u51FA"))
            ), draft.tasks.find((row) => row.id === n.id)?.dynamicRoute?.outcomes.map((outcome, index, outcomes) => /* @__PURE__ */ import_react12.default.createElement(
              "button",
              {
                key: outcome.id,
                className: "gal-flow-port-out gal-flow-port-route",
                style: { top: `${(index + 1) * 100 / (outcomes.length + 1)}%` },
                "aria-label": l("\u8FDE\u51FA \xB7 {0}", workflowRouteLabel(outcome, draft.tasks.find((row) => row.id === n.id)?.dynamicRoute)),
                title: workflowRouteLabel(outcome, draft.tasks.find((row) => row.id === n.id)?.dynamicRoute),
                "data-flow-port": "out",
                "data-node": n.id,
                "data-outcome": outcome.id,
                onPointerDown: (e) => startWire(e, n.id, "out", outcome.id),
                onPointerMove: moveWire,
                onPointerUp: finishWire,
                onPointerCancel: () => {
                  connection.current = null;
                  setWire(null);
                  setLinkFrom(null);
                }
              }
            )), n.nodeType === "gate" && /* @__PURE__ */ import_react12.default.createElement(
              "button",
              {
                className: "gal-flow-port-reject",
                "aria-label": l("REJECT \u8FD4\u56DE"),
                title: l("REJECT\uFF1A\u62D6\u5230\u5FAA\u73AF\u5165\u53E3\u6216\u9000\u56DE\u5206\u652F\u4EFB\u52A1\u7684\u8F93\u5165\u70B9"),
                "data-flow-port": "reject",
                "data-node": n.id,
                onPointerDown: (e) => startWire(e, n.id, "reject"),
                onPointerMove: moveWire,
                onPointerUp: finishWire,
                onPointerCancel: () => {
                  connection.current = null;
                  setWire(null);
                  setLinkFrom(null);
                }
              },
              /* @__PURE__ */ import_react12.default.createElement("span", null, "REJECT")
            ))
          ))
        ))
      ), /* @__PURE__ */ import_react12.default.createElement("aside", { className: "gal-flow-inspector" }, loading && /* @__PURE__ */ import_react12.default.createElement("p", { role: "status" }, l("\u6B63\u5728\u8BFB\u53D6\u8D44\u6E90\u5E93\u2026")), !task && !agent && /* @__PURE__ */ import_react12.default.createElement(import_react12.default.Fragment, null, selection.length > 1 && /* @__PURE__ */ import_react12.default.createElement("p", null, l("\u5DF2\u9009\u62E9 "), selection.length, " ", l("\u4E2A\u8282\u70B9\uFF0C\u62D6\u52A8\u4EFB\u4E00\u9009\u4E2D\u8282\u70B9\u53EF\u4E00\u8D77\u79FB\u52A8\u3002")), /* @__PURE__ */ import_react12.default.createElement("h3", null, l("\u6D41\u7A0B\u4FE1\u606F")), /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u6A21\u677F\u540D\u79F0"), /* @__PURE__ */ import_react12.default.createElement(
        "input",
        {
          "aria-label": l("\u6A21\u677F\u540D\u79F0"),
          maxLength: 120,
          value: draft.name,
          onChange: (e) => update({ name: e.target.value })
        }
      )), /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u9002\u7528\u8BF4\u660E"), /* @__PURE__ */ import_react12.default.createElement(
        "textarea",
        {
          rows: 3,
          maxLength: 2e3,
          value: draft.description,
          onChange: (e) => update({ description: e.target.value })
        }
      )), /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u5E94\u7528\u524D\u9700\u8981\u63D0\u4F9B\u7684\u4FE1\u606F"), /* @__PURE__ */ import_react12.default.createElement(
        "textarea",
        {
          maxLength: 4e3,
          value: draft.inputs,
          onChange: (e) => update({ inputs: e.target.value })
        }
      )), /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u6807\u7B7E\uFF08\u9017\u53F7\u5206\u9694\uFF09"), /* @__PURE__ */ import_react12.default.createElement(
        "input",
        {
          value: draft.tags.join(", "),
          onChange: (e) => update({
            tags: e.target.value.split(/[,，]/).map((x) => x.trim()).filter(Boolean)
          })
        }
      )), /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u5DE5\u4F5C\u6D41\u6307\u5F15\uFF08AGENTS.md\uFF09"), /* @__PURE__ */ import_react12.default.createElement("textarea", { "aria-label": l("\u5DE5\u4F5C\u6D41\u6307\u5F15\uFF08AGENTS.md\uFF09"), rows: 7, maxLength: 32768, value: draft.agentsMd || "", onChange: (event) => update({ agentsMd: event.target.value }) })), /* @__PURE__ */ import_react12.default.createElement("p", null, l("\u4EC5\u9002\u7528\u4E8E\u5F53\u524D\u5DE5\u4F5C\u6D41\uFF0C\u586B\u5199\u5171\u4EAB\u89C4\u5219\u548C\u5404\u89D2\u8272\u7EA6\u675F\uFF1B\u4E0D\u4FDD\u5B58\u6267\u884C\u5386\u53F2\u3002")), /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u5DE5\u4F5C\u6D41\u53C2\u8003\u8D44\u6599\uFF08\u6BCF\u884C\u4E00\u6761\uFF09"), /* @__PURE__ */ import_react12.default.createElement("textarea", { "aria-label": l("\u5DE5\u4F5C\u6D41\u53C2\u8003\u8D44\u6599\uFF08\u6BCF\u884C\u4E00\u6761\uFF09"), rows: 3, value: (draft.references || []).join("\n"), onChange: (event) => update({ references: event.target.value.split("\n") }), onBlur: () => update({ references: (draft.references || []).map((value) => value.trim()).filter(Boolean) }) })), /* @__PURE__ */ import_react12.default.createElement(ResourceCoverPicker, { resource: { ...draft, type: "workflow", cover }, onChange: setCover }), /* @__PURE__ */ import_react12.default.createElement("p", null, l("\u4ECE\u5DE6\u4FA7\u6210\u5458\u5217\u8868\u914D\u7F6E Agent\uFF0C\u70B9\u51FB\u4EFB\u52A1\u4E0A\u7684\u8D1F\u8D23\u4EBA\u4E5F\u53EF\u7F16\u8F91\u6210\u5458\u3002\u753B\u5E03\u8FDE\u7EBF\u8868\u793A\u4F9D\u8D56\u548C REJECT \u8FD4\u5DE5\u8DEF\u5F84\u3002"))), agent && /* @__PURE__ */ import_react12.default.createElement(import_react12.default.Fragment, null, /* @__PURE__ */ import_react12.default.createElement("h3", null, l("Agent \u6210\u5458")), /* @__PURE__ */ import_react12.default.createElement("p", null, l("\u914D\u7F6E\u957F\u671F\u804C\u8D23\u4E0E\u901A\u7528\u6307\u4EE4\uFF1B\u672C\u6B21\u8865\u5145\u6307\u4EE4\u5728\u5E94\u7528\u6A21\u677F\u65F6\u586B\u5199\u3002")), /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u8D44\u6E90\u5E93 Agent"), /* @__PURE__ */ import_react12.default.createElement(
        "select",
        {
          "aria-label": l("\u8D44\u6E90\u5E93 Agent"),
          value: agent.resourceId,
          disabled: busy || loading,
          onChange: (e) => chooseAgent(e.target.value)
        },
        /* @__PURE__ */ import_react12.default.createElement("option", { value: "" }, l("\u8BF7\u9009\u62E9 Agent")),
        agent.resourceId && !catalog.some((r) => r.id === agent.resourceId) && /* @__PURE__ */ import_react12.default.createElement("option", { value: agent.resourceId }, agent.label, l("\uFF08\u8D44\u6E90\u5DF2\u4E0D\u53EF\u7528\uFF09")),
        catalog.map((r) => /* @__PURE__ */ import_react12.default.createElement("option", { key: r.id, value: r.id }, r.name))
      )), !catalog.length && !loading && /* @__PURE__ */ import_react12.default.createElement("p", null, l("\u8D44\u6E90\u5E93\u6682\u65E0 Agent\uFF0C\u8BF7\u5148\u5728 Agent \u5206\u7C7B\u521B\u5EFA\u3002")), /* @__PURE__ */ import_react12.default.createElement(
        "button",
        {
          type: "button",
          disabled: busy || !agent.resourceId,
          onClick: extractMember
        },
        l("\u63D0\u53D6\u5B57\u6BB5")
      ), [
        ["name", l("\u540D\u79F0")],
        ["summary", l("\u804C\u8D23\u6982\u8FF0")],
        ["role", l("\u89D2\u8272\u804C\u8D23")],
        ["executionPrompt", l("\u901A\u7528\u6267\u884C\u6307\u4EE4 / PE")]
      ].map(([key, label]) => /* @__PURE__ */ import_react12.default.createElement("label", { key }, l(label), key === "name" ? /* @__PURE__ */ import_react12.default.createElement(
        "input",
        {
          "aria-label": `Agent ${l(label)}`,
          disabled: busy,
          maxLength: 80,
          value: agent.snapshot?.[key] || "",
          onChange: (e) => updateAgent({
            snapshot: {
              ...agent.snapshot,
              [key]: e.target.value
            }
          })
        }
      ) : /* @__PURE__ */ import_react12.default.createElement(
        "textarea",
        {
          "aria-label": `Agent ${l(label)}`,
          disabled: busy,
          rows: 3,
          maxLength: MAX_WORKFLOW_TEXT_LENGTH,
          value: agent.snapshot?.[key] || "",
          onChange: (e) => updateAgent({
            snapshot: {
              ...agent.snapshot,
              [key]: e.target.value
            }
          })
        }
      ))), galleryAccess.map(([key, label]) => /* @__PURE__ */ import_react12.default.createElement("label", { className: "gal-flow-check", key }, /* @__PURE__ */ import_react12.default.createElement(
        "input",
        {
          type: "checkbox",
          checked: agent[key] !== false,
          onChange: (e) => updateAgent({ [key]: e.target.checked })
        }
      ), l(label)))), task && /* @__PURE__ */ import_react12.default.createElement(import_react12.default.Fragment, null, /* @__PURE__ */ import_react12.default.createElement("h3", null, l(nodeLabel(selectedKind))), /* @__PURE__ */ import_react12.default.createElement("p", null, l("\u586B\u5199\u53EF\u590D\u7528\u7684\u901A\u7528\u8981\u6C42\uFF1B\u5177\u4F53\u9879\u76EE\u7684\u4EFB\u52A1\u8BF4\u660E\u5728\u5E94\u7528\u6A21\u677F\u540E\u751F\u6210\u3002")), /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u901A\u7528\u8282\u70B9\u540D\u79F0"), /* @__PURE__ */ import_react12.default.createElement(
        "input",
        {
          "aria-label": l("\u901A\u7528\u8282\u70B9\u540D\u79F0"),
          maxLength: 200,
          value: task.subject,
          onChange: (e) => updateTask({ subject: e.target.value })
        }
      )), /* @__PURE__ */ import_react12.default.createElement(WorkflowHandoffSettings, { key: task.id, task, tasks: draft.tasks, onChange: updateTask }), /* @__PURE__ */ import_react12.default.createElement(WorkflowRoutingSettings, { task, tasks: draft.tasks, onChange: updateTask }), task.checkpoint && /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u5BA1\u6838\u65B9\u5F0F"), /* @__PURE__ */ import_react12.default.createElement(
        "select",
        {
          "aria-label": l("\u5BA1\u6838\u65B9\u5F0F"),
          value: selectedLoop?.mode || task.reviewMode || "human",
          onChange: (e) => {
            updateTask({ reviewMode: e.target.value });
            if (selectedLoop) setLoop(task.id, { mode: e.target.value, ...e.target.value === "human" ? { reviewer: void 0 } : {} });
          }
        },
        /* @__PURE__ */ import_react12.default.createElement("option", { value: "human" }, l("\u4EBA\u5DE5\u5BA1\u6838")),
        /* @__PURE__ */ import_react12.default.createElement("option", { value: "ai" }, l("AI \u5BA1\u6838"))
      )), selectedKind === "gate" && /* @__PURE__ */ import_react12.default.createElement("section", { className: "gal-flow-loop-settings", "aria-label": l("\u95E8\u63A7\u8DEF\u5F84\u4E0E\u5FAA\u73AF") }, /* @__PURE__ */ import_react12.default.createElement("h4", null, l("PASS \xB7 \u901A\u8FC7\u540E\u7EE7\u7EED")), /* @__PURE__ */ import_react12.default.createElement("div", { className: "gal-flow-pass-targets" }, draft.tasks.filter((t) => t.id !== task.id && !selectedLoop?.rejectTaskIds?.includes(t.id) && !workflowAncestors(draft.tasks, task.id).has(t.id)).map((t) => /* @__PURE__ */ import_react12.default.createElement("label", { className: "gal-flow-check", key: t.id }, /* @__PURE__ */ import_react12.default.createElement("input", { type: "checkbox", checked: t.dependencies.includes(task.id), onChange: (e) => {
        if (e.target.checked) connect(t.id, task.id);
        else update({ tasks: draft.tasks.map((row) => row.id === t.id ? { ...row, dependencies: row.dependencies.filter((id) => id !== task.id) } : row) });
      } }), t.subject || l("\u672A\u547D\u540D\u8282\u70B9")))), !draft.tasks.some((t) => t.dependencies.includes(task.id)) && /* @__PURE__ */ import_react12.default.createElement("p", null, l("\u901A\u8FC7\u540E\u7ED3\u675F\u6B64\u8DEF\u5F84")), /* @__PURE__ */ import_react12.default.createElement("label", null, l("REJECT \xB7 \u8FD4\u56DE\u5165\u53E3"), /* @__PURE__ */ import_react12.default.createElement("select", { "aria-label": l("REJECT \u8FD4\u56DE\u5165\u53E3"), value: selectedLoop?.entryId || "", onChange: (e) => setLoop(task.id, { entryId: e.target.value }) }, /* @__PURE__ */ import_react12.default.createElement("option", { value: "" }, l("\u7A0D\u540E\u9009\u62E9\u8FD4\u56DE\u4EFB\u52A1")), draft.tasks.filter((t) => !t.checkpoint && t.kind !== "archive" && !selectedLoop?.rejectTaskIds?.includes(t.id)).map((t) => /* @__PURE__ */ import_react12.default.createElement("option", { key: t.id, value: t.id }, t.subject || l("\u672A\u547D\u540D\u8282\u70B9"))))), /* @__PURE__ */ import_react12.default.createElement("p", null, l("REJECT \u8FD4\u56DE\u5165\u53E3\u662F\u9000\u56DE\u540E\u91CD\u8DD1\u7684\u8D77\u70B9\uFF0C\u4E0D\u662F\u9996\u8F6E\u5916\u90E8\u8F93\u5165\u7684\u63A5\u5165\u70B9\u3002\u73AF\u5916\u4EFB\u52A1\u53EF\u8FDE\u63A5\u9996\u8F6E\u4EFB\u4E00\u6267\u884C\u4EFB\u52A1\uFF1B\u5206\u652F\u51B3\u7B56\u987B\u653E\u5728\u5FAA\u73AF\u5916\uFF0C\u4E0D\u80FD\u76F4\u63A5\u63A5\u5165\u4EC5\u9000\u56DE\u65F6\u6267\u884C\u7684\u4EFB\u52A1\u3002")), !selectedLoop && /* @__PURE__ */ import_react12.default.createElement("button", { type: "button", onClick: () => setLoop(task.id, {}) }, l("\u914D\u7F6E REJECT \u5206\u652F")), selectedLoop && /* @__PURE__ */ import_react12.default.createElement("fieldset", { className: "gal-flow-reject-settings" }, /* @__PURE__ */ import_react12.default.createElement("legend", null, l("REJECT \u540E\u6267\u884C\u7684\u4EFB\u52A1")), /* @__PURE__ */ import_react12.default.createElement("p", null, l("\u4EC5\u5728\u9000\u56DE\u65F6\u6267\u884C\uFF0C\u5B8C\u6210\u540E\u8FD4\u56DE REJECT \u8FD4\u56DE\u5165\u53E3\u3002\u9996\u8F6E\u5916\u90E8\u8F93\u5165\u5E94\u63A5\u5230\u6B63\u5E38\u6267\u884C\u8DEF\u5F84\u3002\u53EF\u4ECE REJECT \u70B9\u62D6\u7EBF\u5230\u4EFB\u52A1\uFF0C\u518D\u8FDE\u63A5\u5206\u652F\u5185\u4EFB\u52A1\u3002")), draft.tasks.filter((t) => !t.checkpoint && t.kind !== "archive" && !workflowAncestors(draft.tasks, task.id).has(t.id)).map((t) => /* @__PURE__ */ import_react12.default.createElement("label", { className: "gal-flow-check", key: t.id }, /* @__PURE__ */ import_react12.default.createElement("input", { type: "checkbox", checked: Boolean(selectedLoop.rejectTaskIds?.includes(t.id)), onChange: (e) => {
        if (e.target.checked) setReturn(task.id, t.id);
        else update(removeRejectTask(draft.tasks, draft.loops, task.id, t.id));
      } }), t.subject || l("\u672A\u547D\u540D\u8282\u70B9")))), selectedLoop && /* @__PURE__ */ import_react12.default.createElement(import_react12.default.Fragment, null, selectedLoop.mode === "ai" && /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u72EC\u7ACB\u5BA1\u6838 Agent"), /* @__PURE__ */ import_react12.default.createElement("select", { "aria-label": l("\u72EC\u7ACB\u5BA1\u6838 Agent"), value: selectedLoop.reviewer || "", onChange: (e) => setLoop(task.id, { reviewer: e.target.value }) }, /* @__PURE__ */ import_react12.default.createElement("option", { value: "" }, l("\u9009\u62E9\u72EC\u7ACB\u5BA1\u6838 Agent")), agents.map((a) => /* @__PURE__ */ import_react12.default.createElement("option", { key: a.id, value: a.id }, a.label)))), /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u8F6E\u6B21\u4E0A\u9650\uFF08\u5305\u542B\u9996\u6B21\uFF09"), /* @__PURE__ */ import_react12.default.createElement("input", { "aria-label": l("\u8F6E\u6B21\u4E0A\u9650\uFF08\u5305\u542B\u9996\u6B21\uFF09"), type: "number", min: 1, max: 20, value: selectedLoop.maxRounds, onChange: (e) => setLoop(task.id, { maxRounds: Number(e.target.value) }) })), /* @__PURE__ */ import_react12.default.createElement(WorkflowMetricSettings, { loop: selectedLoop, tasks: draft.tasks, body: loopBody, onChange: (metric) => setLoop(task.id, { metric }) }), /* @__PURE__ */ import_react12.default.createElement("label", { className: "gal-flow-check" }, /* @__PURE__ */ import_react12.default.createElement("input", { type: "checkbox", disabled: Boolean(selectedLoop.rejectTaskIds?.length), checked: Boolean(selectedLoop.rejectToEntry), onChange: (e) => setLoop(task.id, { rejectToEntry: e.target.checked }) }), l("\u9000\u56DE\u65F6\u4ECE\u5165\u53E3\u91CD\u8DD1")), !selectedLoop.rejectToEntry && /* @__PURE__ */ import_react12.default.createElement("p", null, l("\u5BA1\u6838\u65F6\u7531 TeamFlow \u6307\u5B9A\u8FD4\u5DE5\u4EFB\u52A1\u53CA\u5176\u4E0B\u6E38\u3002")), !!loopBody.length && /* @__PURE__ */ import_react12.default.createElement("p", null, l("\u5FAA\u73AF\u5185\u4EFB\u52A1\uFF1A"), loopBody.map((id) => draft.tasks.find((t) => t.id === id)?.subject).join(" \u2192 ")), loopsMissingInput.has(task.id) && /* @__PURE__ */ import_react12.default.createElement("p", { role: "status", className: "gal-flow-input-warning" }, l("\u542F\u52A8\u5FAA\u73AF\u524D\uFF0C\u8BF7\u4ECE\u73AF\u5916\u4EFB\u52A1\u8FDE\u5230\u9996\u8F6E\u6267\u884C\u8282\u70B9\u3002")), loopIssue && /* @__PURE__ */ import_react12.default.createElement("p", { role: "status", className: "gal-error" }, l(loopIssue)), /* @__PURE__ */ import_react12.default.createElement("button", { type: "button", onClick: () => update({ loops: (draft.loops || []).filter((loop) => loop.gateId !== task.id) }) }, l("\u5220\u9664 REJECT \u8FD4\u56DE\u7EBF")))), selectedKind === "archive" && /* @__PURE__ */ import_react12.default.createElement(import_react12.default.Fragment, null, /* @__PURE__ */ import_react12.default.createElement("label", { className: "gal-flow-check" }, /* @__PURE__ */ import_react12.default.createElement("input", { type: "checkbox", checked: Boolean(task.archive?.copyFiles), onChange: (e) => updateTask({ archive: { ...task.archive, copyFiles: e.target.checked } }) }), l("\u590D\u5236\u6210\u679C\u6587\u4EF6")), /* @__PURE__ */ import_react12.default.createElement("p", null, l("\u9ED8\u8BA4\u8BB0\u5F55\u8BC1\u636E\u548C\u6587\u4EF6\u6458\u8981\uFF1B\u5F00\u542F\u540E\u7531 TeamFlow \u6309\u5F52\u6863\u7B56\u7565\u590D\u5236\u6587\u4EF6\u3002")), /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u5F52\u6863\u8DEF\u5F84\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09"), /* @__PURE__ */ import_react12.default.createElement("textarea", { "aria-label": l("\u5F52\u6863\u8DEF\u5F84\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF09"), rows: 4, value: (task.archive?.paths || []).join("\n"), onChange: (e) => updateTask({ archive: { ...task.archive, paths: e.target.value.split("\n") } }), placeholder: l("\u7559\u7A7A\u4F7F\u7528\u4E0A\u6E38\u4EA4\u4ED8\u7269\u4E0E\u53D8\u66F4\u6587\u4EF6") }))), !task.checkpoint && task.kind !== "archive" && /* @__PURE__ */ import_react12.default.createElement("label", null, l("\u8D1F\u8D23 Agent"), /* @__PURE__ */ import_react12.default.createElement(
        "select",
        {
          "aria-label": l("\u8D1F\u8D23 Agent"),
          value: task.assignee,
          onChange: (e) => updateTask({ assignee: e.target.value })
        },
        /* @__PURE__ */ import_react12.default.createElement("option", { value: "" }, l("\u7531\u7A7A\u95F2\u6210\u5458\u9886\u53D6")),
        /* @__PURE__ */ import_react12.default.createElement("option", { value: "captain" }, l("Captain\uFF08\u4E3B\u4F1A\u8BDD\uFF09")),
        agents.map((a) => /* @__PURE__ */ import_react12.default.createElement("option", { key: a.id, value: a.id }, a.label))
      )), [
        [
          "requirements",
          l("\u901A\u7528\u4EFB\u52A1\u8981\u6C42")
        ],
        ["deliverables", l("\u901A\u7528\u4EA4\u4ED8\u7269")],
        ["acceptance", l("\u901A\u7528\u9A8C\u6536\u8981\u6C42")]
      ].map(([key, label]) => /* @__PURE__ */ import_react12.default.createElement("label", { key }, l(label), /* @__PURE__ */ import_react12.default.createElement(
        "textarea",
        {
          "aria-label": l(label),
          rows: 3,
          maxLength: MAX_WORKFLOW_TEXT_LENGTH,
          value: task.general[key],
          onChange: (e) => updateTask({
            general: { ...task.general, [key]: e.target.value }
          })
        }
      )))), (task || agent) && /* @__PURE__ */ import_react12.default.createElement("button", { className: "gal-delete", disabled: busy, onClick: () => remove(agent ? [agent.id] : selection) }, /* @__PURE__ */ import_react12.default.createElement(Glyph, { name: "trash" }), agent ? l("\u5220\u9664\u6210\u5458") : l("\u5220\u9664\u8282\u70B9")))),
      contextMenu && /* @__PURE__ */ import_react12.default.createElement(
        "div",
        {
          className: "gal-flow-context-menu",
          role: "group",
          "aria-label": l("\u753B\u5E03\u53F3\u952E\u83DC\u5355"),
          style: { left: contextMenu.x, top: contextMenu.y },
          onPointerDown: (e) => e.stopPropagation()
        },
        contextMenu.edge ? /* @__PURE__ */ import_react12.default.createElement("button", { onClick: () => {
          const { edgeFrom, edgeTo, edgeKind, edgeGate, edgeOutcome } = contextMenu.edge;
          if (edgeKind === "return" || edgeKind === "reject-end") {
            setLoop(edgeGate, { entryId: "" });
            setContextMenu(null);
            return;
          }
          if (edgeKind === "reject-start" || edgeKind === "reject-order") {
            update(removeRejectTask(draft.tasks, draft.loops, edgeGate, edgeTo));
            setContextMenu(null);
            return;
          }
          setDraft((value) => ({
            ...value,
            tasks: disconnectWorkflowRoute(value.tasks, edgeFrom, edgeTo, edgeOutcome)
          }));
          setContextMenu(null);
        } }, /* @__PURE__ */ import_react12.default.createElement(Glyph, { name: "trash" }), l("\u5220\u9664\u8FDE\u7EBF")) : contextMenu.ids.length ? /* @__PURE__ */ import_react12.default.createElement(
          "button",
          {
            className: "gal-delete",
            onClick: () => remove(contextMenu.ids)
          },
          /* @__PURE__ */ import_react12.default.createElement(Glyph, { name: "trash" }),
          contextMenu.ids.length > 1 ? l("\u5220\u9664 {0} \u4E2A\u8282\u70B9", contextMenu.ids.length) : l("\u5220\u9664\u8282\u70B9"),
          /* @__PURE__ */ import_react12.default.createElement("span", null, "Del")
        ) : nodeTypes.map(([kind, label]) => /* @__PURE__ */ import_react12.default.createElement(
          "button",
          {
            key: kind,
            onClick: () => {
              add(kind, contextMenu.point);
              setContextMenu(null);
            }
          },
          /* @__PURE__ */ import_react12.default.createElement(
            Glyph,
            {
              name: nodeIcon(kind)
            }
          ),
          kind === "agent" ? l("\u6DFB\u52A0Agent\u6210\u5458") : l("\u6DFB\u52A0{0}\u8282\u70B9", l(label))
        ))
      ),
      /* @__PURE__ */ import_react12.default.createElement("footer", { className: "gal-flow-footer" }, /* @__PURE__ */ import_react12.default.createElement("span", { "aria-live": "polite" }, linkFrom ? l("\u62D6\u52A8\u8FDE\u7EBF\uFF1A\u677E\u5F00\u5230\u53E6\u4E00\u8282\u70B9\u7684\u5706\u70B9") : l("{0} Agent \xB7 {1} \u6D41\u7A0B\u8282\u70B9 \xB7 {2} \u5FAA\u73AF", agents.length, draft.tasks.length, draft.loops?.length || 0)), linkFrom && /* @__PURE__ */ import_react12.default.createElement("button", { onClick: () => setLinkFrom(null) }, l("\u53D6\u6D88\u8FDE\u7EBF")), /* @__PURE__ */ import_react12.default.createElement(
        "button",
        {
          className: "gal-primary",
          disabled: busy || loading,
          onClick: save
        },
        busy ? l("\u4FDD\u5B58\u4E2D\u2026") : l("\u4FDD\u5B58 Workflow")
      ))
    )
  );
}

// src/client/agent-wizard.jsx
var import_react13 = __toESM(require("react"), 1);

// node_modules/yaml/browser/dist/nodes/identity.js
var ALIAS = Symbol.for("yaml.alias");
var DOC = Symbol.for("yaml.document");
var MAP = Symbol.for("yaml.map");
var PAIR = Symbol.for("yaml.pair");
var SCALAR = Symbol.for("yaml.scalar");
var SEQ = Symbol.for("yaml.seq");
var NODE_TYPE = Symbol.for("yaml.node.type");
var isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS;
var isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
var isMap = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
var isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
var isScalar = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR;
var isSeq = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
function isCollection(node) {
  if (node && typeof node === "object")
    switch (node[NODE_TYPE]) {
      case MAP:
      case SEQ:
        return true;
    }
  return false;
}
function isNode(node) {
  if (node && typeof node === "object")
    switch (node[NODE_TYPE]) {
      case ALIAS:
      case MAP:
      case SCALAR:
      case SEQ:
        return true;
    }
  return false;
}
var hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;

// node_modules/yaml/browser/dist/visit.js
var BREAK = Symbol("break visit");
var SKIP = Symbol("skip children");
var REMOVE = Symbol("remove node");
function visit(node, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node)) {
    const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
    if (cd === REMOVE)
      node.contents = null;
  } else
    visit_(null, node, visitor_, Object.freeze([]));
}
visit.BREAK = BREAK;
visit.SKIP = SKIP;
visit.REMOVE = REMOVE;
function visit_(key, node, visitor, path) {
  const ctrl = callVisitor(key, node, visitor, path);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path, ctrl);
    return visit_(key, ctrl, visitor, path);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node)) {
      path = Object.freeze(path.concat(node));
      for (let i = 0; i < node.items.length; ++i) {
        const ci = visit_(i, node.items[i], visitor, path);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node)) {
      path = Object.freeze(path.concat(node));
      const ck = visit_("key", node.key, visitor, path);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node.key = null;
      const cv = visit_("value", node.value, visitor, path);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node.value = null;
    }
  }
  return ctrl;
}
async function visitAsync(node, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node)) {
    const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
    if (cd === REMOVE)
      node.contents = null;
  } else
    await visitAsync_(null, node, visitor_, Object.freeze([]));
}
visitAsync.BREAK = BREAK;
visitAsync.SKIP = SKIP;
visitAsync.REMOVE = REMOVE;
async function visitAsync_(key, node, visitor, path) {
  const ctrl = await callVisitor(key, node, visitor, path);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path, ctrl);
    return visitAsync_(key, ctrl, visitor, path);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node)) {
      path = Object.freeze(path.concat(node));
      for (let i = 0; i < node.items.length; ++i) {
        const ci = await visitAsync_(i, node.items[i], visitor, path);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node)) {
      path = Object.freeze(path.concat(node));
      const ck = await visitAsync_("key", node.key, visitor, path);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node.key = null;
      const cv = await visitAsync_("value", node.value, visitor, path);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node.value = null;
    }
  }
  return ctrl;
}
function initVisitor(visitor) {
  if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
    return Object.assign({
      Alias: visitor.Node,
      Map: visitor.Node,
      Scalar: visitor.Node,
      Seq: visitor.Node
    }, visitor.Value && {
      Map: visitor.Value,
      Scalar: visitor.Value,
      Seq: visitor.Value
    }, visitor.Collection && {
      Map: visitor.Collection,
      Seq: visitor.Collection
    }, visitor);
  }
  return visitor;
}
function callVisitor(key, node, visitor, path) {
  if (typeof visitor === "function")
    return visitor(key, node, path);
  if (isMap(node))
    return visitor.Map?.(key, node, path);
  if (isSeq(node))
    return visitor.Seq?.(key, node, path);
  if (isPair(node))
    return visitor.Pair?.(key, node, path);
  if (isScalar(node))
    return visitor.Scalar?.(key, node, path);
  if (isAlias(node))
    return visitor.Alias?.(key, node, path);
  return void 0;
}
function replaceNode(key, path, node) {
  const parent = path[path.length - 1];
  if (isCollection(parent)) {
    parent.items[key] = node;
  } else if (isPair(parent)) {
    if (key === "key")
      parent.key = node;
    else
      parent.value = node;
  } else if (isDocument(parent)) {
    parent.contents = node;
  } else {
    const pt = isAlias(parent) ? "alias" : "scalar";
    throw new Error(`Cannot replace node with ${pt} parent`);
  }
}

// node_modules/yaml/browser/dist/doc/directives.js
var escapeChars = {
  "!": "%21",
  ",": "%2C",
  "[": "%5B",
  "]": "%5D",
  "{": "%7B",
  "}": "%7D"
};
var escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);
var Directives = class _Directives {
  constructor(yaml, tags) {
    this.docStart = null;
    this.docEnd = false;
    this.yaml = Object.assign({}, _Directives.defaultYaml, yaml);
    this.tags = Object.assign({}, _Directives.defaultTags, tags);
  }
  clone() {
    const copy = new _Directives(this.yaml, this.tags);
    copy.docStart = this.docStart;
    return copy;
  }
  /**
   * During parsing, get a Directives instance for the current document and
   * update the stream state according to the current version's spec.
   */
  atDocument() {
    const res = new _Directives(this.yaml, this.tags);
    switch (this.yaml.version) {
      case "1.1":
        this.atNextDocument = true;
        break;
      case "1.2":
        this.atNextDocument = false;
        this.yaml = {
          explicit: _Directives.defaultYaml.explicit,
          version: "1.2"
        };
        this.tags = Object.assign({}, _Directives.defaultTags);
        break;
    }
    return res;
  }
  /**
   * @param onError - May be called even if the action was successful
   * @returns `true` on success
   */
  add(line, onError) {
    if (this.atNextDocument) {
      this.yaml = { explicit: _Directives.defaultYaml.explicit, version: "1.1" };
      this.tags = Object.assign({}, _Directives.defaultTags);
      this.atNextDocument = false;
    }
    const parts = line.trim().split(/[ \t]+/);
    const name = parts.shift();
    switch (name) {
      case "%TAG": {
        if (parts.length !== 2) {
          onError(0, "%TAG directive should contain exactly two parts");
          if (parts.length < 2)
            return false;
        }
        const [handle, prefix] = parts;
        this.tags[handle] = prefix;
        return true;
      }
      case "%YAML": {
        this.yaml.explicit = true;
        if (parts.length !== 1) {
          onError(0, "%YAML directive should contain exactly one part");
          return false;
        }
        const [version] = parts;
        if (version === "1.1" || version === "1.2") {
          this.yaml.version = version;
          return true;
        } else {
          const isValid = /^\d+\.\d+$/.test(version);
          onError(6, `Unsupported YAML version ${version}`, isValid);
          return false;
        }
      }
      default:
        onError(0, `Unknown directive ${name}`, true);
        return false;
    }
  }
  /**
   * Resolves a tag, matching handles to those defined in %TAG directives.
   *
   * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
   *   `'!local'` tag, or `null` if unresolvable.
   */
  tagName(source, onError) {
    if (source === "!")
      return "!";
    if (source[0] !== "!") {
      onError(`Not a valid tag: ${source}`);
      return null;
    }
    if (source[1] === "<") {
      const verbatim = source.slice(2, -1);
      if (verbatim === "!" || verbatim === "!!") {
        onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
        return null;
      }
      if (source[source.length - 1] !== ">")
        onError("Verbatim tags must end with a >");
      return verbatim;
    }
    const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
    if (!suffix)
      onError(`The ${source} tag has no suffix`);
    const prefix = this.tags[handle];
    if (prefix) {
      try {
        return prefix + decodeURIComponent(suffix);
      } catch (error) {
        onError(String(error));
        return null;
      }
    }
    if (handle === "!")
      return source;
    onError(`Could not resolve tag: ${source}`);
    return null;
  }
  /**
   * Given a fully resolved tag, returns its printable string form,
   * taking into account current tag prefixes and defaults.
   */
  tagString(tag) {
    for (const [handle, prefix] of Object.entries(this.tags)) {
      if (tag.startsWith(prefix))
        return handle + escapeTagName(tag.substring(prefix.length));
    }
    return tag[0] === "!" ? tag : `!<${tag}>`;
  }
  toString(doc) {
    const lines2 = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
    const tagEntries = Object.entries(this.tags);
    let tagNames;
    if (doc && tagEntries.length > 0 && isNode(doc.contents)) {
      const tags = {};
      visit(doc.contents, (_key, node) => {
        if (isNode(node) && node.tag)
          tags[node.tag] = true;
      });
      tagNames = Object.keys(tags);
    } else
      tagNames = [];
    for (const [handle, prefix] of tagEntries) {
      if (handle === "!!" && prefix === "tag:yaml.org,2002:")
        continue;
      if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
        lines2.push(`%TAG ${handle} ${prefix}`);
    }
    return lines2.join("\n");
  }
};
Directives.defaultYaml = { explicit: false, version: "1.2" };
Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };

// node_modules/yaml/browser/dist/doc/anchors.js
function anchorIsValid(anchor) {
  if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
    const sa = JSON.stringify(anchor);
    const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
    throw new Error(msg);
  }
  return true;
}
function anchorNames(root) {
  const anchors = /* @__PURE__ */ new Set();
  visit(root, {
    Value(_key, node) {
      if (node.anchor)
        anchors.add(node.anchor);
    }
  });
  return anchors;
}
function findNewAnchor(prefix, exclude) {
  for (let i = 1; true; ++i) {
    const name = `${prefix}${i}`;
    if (!exclude.has(name))
      return name;
  }
}
function createNodeAnchors(doc, prefix) {
  const aliasObjects = [];
  const sourceObjects = /* @__PURE__ */ new Map();
  let prevAnchors = null;
  return {
    onAnchor: (source) => {
      aliasObjects.push(source);
      prevAnchors ?? (prevAnchors = anchorNames(doc));
      const anchor = findNewAnchor(prefix, prevAnchors);
      prevAnchors.add(anchor);
      return anchor;
    },
    /**
     * With circular references, the source node is only resolved after all
     * of its child nodes are. This is why anchors are set only after all of
     * the nodes have been created.
     */
    setAnchors: () => {
      for (const source of aliasObjects) {
        const ref = sourceObjects.get(source);
        if (typeof ref === "object" && ref.anchor && (isScalar(ref.node) || isCollection(ref.node))) {
          ref.node.anchor = ref.anchor;
        } else {
          const error = new Error("Failed to resolve repeated object (this should not happen)");
          error.source = source;
          throw error;
        }
      }
    },
    sourceObjects
  };
}

// node_modules/yaml/browser/dist/doc/applyReviver.js
function applyReviver(reviver, obj, key, val) {
  if (val && typeof val === "object") {
    if (Array.isArray(val)) {
      for (let i = 0, len = val.length; i < len; ++i) {
        const v0 = val[i];
        const v1 = applyReviver(reviver, val, String(i), v0);
        if (v1 === void 0)
          delete val[i];
        else if (v1 !== v0)
          val[i] = v1;
      }
    } else if (val instanceof Map) {
      for (const k of Array.from(val.keys())) {
        const v0 = val.get(k);
        const v1 = applyReviver(reviver, val, k, v0);
        if (v1 === void 0)
          val.delete(k);
        else if (v1 !== v0)
          val.set(k, v1);
      }
    } else if (val instanceof Set) {
      for (const v0 of Array.from(val)) {
        const v1 = applyReviver(reviver, val, v0, v0);
        if (v1 === void 0)
          val.delete(v0);
        else if (v1 !== v0) {
          val.delete(v0);
          val.add(v1);
        }
      }
    } else {
      for (const [k, v0] of Object.entries(val)) {
        const v1 = applyReviver(reviver, val, k, v0);
        if (v1 === void 0)
          delete val[k];
        else if (v1 !== v0)
          val[k] = v1;
      }
    }
  }
  return reviver.call(obj, key, val);
}

// node_modules/yaml/browser/dist/nodes/toJS.js
function toJS(value, arg, ctx) {
  if (Array.isArray(value))
    return value.map((v, i) => toJS(v, String(i), ctx));
  if (value && typeof value.toJSON === "function") {
    if (!ctx || !hasAnchor(value))
      return value.toJSON(arg, ctx);
    const data = { aliasCount: 0, count: 1, res: void 0 };
    ctx.anchors.set(value, data);
    ctx.onCreate = (res2) => {
      data.res = res2;
      delete ctx.onCreate;
    };
    const res = value.toJSON(arg, ctx);
    if (ctx.onCreate)
      ctx.onCreate(res);
    return res;
  }
  if (typeof value === "bigint" && !ctx?.keep)
    return Number(value);
  return value;
}

// node_modules/yaml/browser/dist/nodes/Node.js
var NodeBase = class {
  constructor(type) {
    Object.defineProperty(this, NODE_TYPE, { value: type });
  }
  /** Create a copy of this node.  */
  clone() {
    const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  /** A plain JavaScript representation of this node. */
  toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
    if (!isDocument(doc))
      throw new TypeError("A document argument is required");
    const ctx = {
      anchors: /* @__PURE__ */ new Map(),
      doc,
      keep: true,
      mapAsMap: mapAsMap === true,
      mapKeyWarned: false,
      maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
    };
    const res = toJS(this, "", ctx);
    if (typeof onAnchor === "function")
      for (const { count: count2, res: res2 } of ctx.anchors.values())
        onAnchor(res2, count2);
    return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
  }
};

// node_modules/yaml/browser/dist/nodes/Alias.js
var Alias = class extends NodeBase {
  constructor(source) {
    super(ALIAS);
    this.source = source;
    Object.defineProperty(this, "tag", {
      set() {
        throw new Error("Alias nodes cannot have tags");
      }
    });
  }
  /**
   * Resolve the value of this alias within `doc`, finding the last
   * instance of the `source` anchor before this node.
   */
  resolve(doc, ctx) {
    if (ctx?.maxAliasCount === 0)
      throw new ReferenceError("Alias resolution is disabled");
    let nodes;
    if (ctx?.aliasResolveCache) {
      nodes = ctx.aliasResolveCache;
    } else {
      nodes = [];
      visit(doc, {
        Node: (_key, node) => {
          if (isAlias(node) || hasAnchor(node))
            nodes.push(node);
        }
      });
      if (ctx)
        ctx.aliasResolveCache = nodes;
    }
    let found = void 0;
    for (const node of nodes) {
      if (node === this)
        break;
      if (node.anchor === this.source)
        found = node;
    }
    if (found && ctx) {
      const { anchors, doc: doc2, maxAliasCount } = ctx;
      let data = anchors.get(found);
      if (!data) {
        toJS(found, null, ctx);
        data = anchors.get(found);
      }
      if (data?.res === void 0) {
        const msg = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(msg);
      }
      if (maxAliasCount >= 0) {
        data.count += 1;
        if (data.aliasCount === 0)
          data.aliasCount = getAliasCount(doc2, found, anchors);
        if (data.count * data.aliasCount > maxAliasCount) {
          const msg = "Excessive alias count indicates a resource exhaustion attack";
          throw new ReferenceError(msg);
        }
      }
    }
    return found;
  }
  toJSON(_arg, ctx) {
    if (!ctx)
      return { source: this.source };
    const source = this.resolve(ctx.doc, ctx);
    if (!source) {
      const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
      throw new ReferenceError(msg);
    }
    return ctx.anchors.get(source).res;
  }
  toString(ctx, _onComment, _onChompKeep) {
    const src = `*${this.source}`;
    if (ctx) {
      anchorIsValid(this.source);
      if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
        const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new Error(msg);
      }
      if (ctx.implicitKey)
        return `${src} `;
    }
    return src;
  }
};
function getAliasCount(doc, node, anchors) {
  if (isAlias(node)) {
    const source = node.resolve(doc);
    const anchor = anchors && source && anchors.get(source);
    return anchor ? anchor.count * anchor.aliasCount : 0;
  } else if (isCollection(node)) {
    let count2 = 0;
    for (const item of node.items) {
      const c = getAliasCount(doc, item, anchors);
      if (c > count2)
        count2 = c;
    }
    return count2;
  } else if (isPair(node)) {
    const kc = getAliasCount(doc, node.key, anchors);
    const vc = getAliasCount(doc, node.value, anchors);
    return Math.max(kc, vc);
  }
  return 1;
}

// node_modules/yaml/browser/dist/nodes/Scalar.js
var isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";
var Scalar = class extends NodeBase {
  constructor(value) {
    super(SCALAR);
    this.value = value;
  }
  toJSON(arg, ctx) {
    return ctx?.keep ? this.value : toJS(this.value, arg, ctx);
  }
  toString() {
    return String(this.value);
  }
};
Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
Scalar.PLAIN = "PLAIN";
Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";

// node_modules/yaml/browser/dist/doc/createNode.js
var defaultTagPrefix = "tag:yaml.org,2002:";
function findTagObject(value, tagName, tags) {
  if (tagName) {
    const match = tags.filter((t) => t.tag === tagName);
    const tagObj = match.find((t) => !t.format) ?? match[0];
    if (!tagObj)
      throw new Error(`Tag ${tagName} not found`);
    return tagObj;
  }
  return tags.find((t) => t.identify?.(value) && !t.format);
}
function createNode(value, tagName, ctx) {
  if (isDocument(value))
    value = value.contents;
  if (isNode(value))
    return value;
  if (isPair(value)) {
    const map2 = ctx.schema[MAP].createNode?.(ctx.schema, null, ctx);
    map2.items.push(value);
    return map2;
  }
  if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) {
    value = value.valueOf();
  }
  const { aliasDuplicateObjects, onAnchor, onTagObj, schema: schema4, sourceObjects } = ctx;
  let ref = void 0;
  if (aliasDuplicateObjects && value && typeof value === "object") {
    ref = sourceObjects.get(value);
    if (ref) {
      ref.anchor ?? (ref.anchor = onAnchor(value));
      return new Alias(ref.anchor);
    } else {
      ref = { anchor: null, node: null };
      sourceObjects.set(value, ref);
    }
  }
  if (tagName?.startsWith("!!"))
    tagName = defaultTagPrefix + tagName.slice(2);
  let tagObj = findTagObject(value, tagName, schema4.tags);
  if (!tagObj) {
    if (value && typeof value.toJSON === "function") {
      value = value.toJSON();
    }
    if (!value || typeof value !== "object") {
      const node2 = new Scalar(value);
      if (ref)
        ref.node = node2;
      return node2;
    }
    tagObj = value instanceof Map ? schema4[MAP] : Symbol.iterator in Object(value) ? schema4[SEQ] : schema4[MAP];
  }
  if (onTagObj) {
    onTagObj(tagObj);
    delete ctx.onTagObj;
  }
  const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar(value);
  if (tagName)
    node.tag = tagName;
  else if (!tagObj.default)
    node.tag = tagObj.tag;
  if (ref)
    ref.node = node;
  return node;
}

// node_modules/yaml/browser/dist/nodes/Collection.js
function collectionFromPath(schema4, path, value) {
  let v = value;
  for (let i = path.length - 1; i >= 0; --i) {
    const k = path[i];
    if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
      const a = [];
      a[k] = v;
      v = a;
    } else {
      v = /* @__PURE__ */ new Map([[k, v]]);
    }
  }
  return createNode(v, void 0, {
    aliasDuplicateObjects: false,
    keepUndefined: false,
    onAnchor: () => {
      throw new Error("This should not happen, please report a bug.");
    },
    schema: schema4,
    sourceObjects: /* @__PURE__ */ new Map()
  });
}
var isEmptyPath = (path) => path == null || typeof path === "object" && !!path[Symbol.iterator]().next().done;
var Collection = class extends NodeBase {
  constructor(type, schema4) {
    super(type);
    Object.defineProperty(this, "schema", {
      value: schema4,
      configurable: true,
      enumerable: false,
      writable: true
    });
  }
  /**
   * Create a copy of this collection.
   *
   * @param schema - If defined, overwrites the original's schema
   */
  clone(schema4) {
    const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    if (schema4)
      copy.schema = schema4;
    copy.items = copy.items.map((it) => isNode(it) || isPair(it) ? it.clone(schema4) : it);
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  /**
   * Adds a value to the collection. For `!!map` and `!!omap` the value must
   * be a Pair instance or a `{ key, value }` object, which may not have a key
   * that already exists in the map.
   */
  addIn(path, value) {
    if (isEmptyPath(path))
      this.add(value);
    else {
      const [key, ...rest] = path;
      const node = this.get(key, true);
      if (isCollection(node))
        node.addIn(rest, value);
      else if (node === void 0 && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
  /**
   * Removes a value from the collection.
   * @returns `true` if the item was found and removed.
   */
  deleteIn(path) {
    const [key, ...rest] = path;
    if (rest.length === 0)
      return this.delete(key);
    const node = this.get(key, true);
    if (isCollection(node))
      return node.deleteIn(rest);
    else
      throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
  }
  /**
   * Returns item at `key`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  getIn(path, keepScalar) {
    const [key, ...rest] = path;
    const node = this.get(key, true);
    if (rest.length === 0)
      return !keepScalar && isScalar(node) ? node.value : node;
    else
      return isCollection(node) ? node.getIn(rest, keepScalar) : void 0;
  }
  hasAllNullValues(allowScalar) {
    return this.items.every((node) => {
      if (!isPair(node))
        return false;
      const n = node.value;
      return n == null || allowScalar && isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
    });
  }
  /**
   * Checks if the collection includes a value with the key `key`.
   */
  hasIn(path) {
    const [key, ...rest] = path;
    if (rest.length === 0)
      return this.has(key);
    const node = this.get(key, true);
    return isCollection(node) ? node.hasIn(rest) : false;
  }
  /**
   * Sets a value in this collection. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  setIn(path, value) {
    const [key, ...rest] = path;
    if (rest.length === 0) {
      this.set(key, value);
    } else {
      const node = this.get(key, true);
      if (isCollection(node))
        node.setIn(rest, value);
      else if (node === void 0 && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyComment.js
var stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
function indentComment(comment, indent) {
  if (/^\n+$/.test(comment))
    return comment.substring(1);
  return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
}
var lineComment = (str, indent, comment) => str.endsWith("\n") ? indentComment(comment, indent) : comment.includes("\n") ? "\n" + indentComment(comment, indent) : (str.endsWith(" ") ? "" : " ") + comment;

// node_modules/yaml/browser/dist/stringify/foldFlowLines.js
var FOLD_FLOW = "flow";
var FOLD_BLOCK = "block";
var FOLD_QUOTED = "quoted";
function foldFlowLines(text3, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
  if (!lineWidth || lineWidth < 0)
    return text3;
  if (lineWidth < minContentWidth)
    minContentWidth = 0;
  const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
  if (text3.length <= endStep)
    return text3;
  const folds = [];
  const escapedFolds = {};
  let end = lineWidth - indent.length;
  if (typeof indentAtStart === "number") {
    if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
      folds.push(0);
    else
      end = lineWidth - indentAtStart;
  }
  let split = void 0;
  let prev = void 0;
  let overflow = false;
  let i = -1;
  let escStart = -1;
  let escEnd = -1;
  if (mode === FOLD_BLOCK) {
    i = consumeMoreIndentedLines(text3, i, indent.length);
    if (i !== -1)
      end = i + endStep;
  }
  for (let ch; ch = text3[i += 1]; ) {
    if (mode === FOLD_QUOTED && ch === "\\") {
      escStart = i;
      switch (text3[i + 1]) {
        case "x":
          i += 3;
          break;
        case "u":
          i += 5;
          break;
        case "U":
          i += 9;
          break;
        default:
          i += 1;
      }
      escEnd = i;
    }
    if (ch === "\n") {
      if (mode === FOLD_BLOCK)
        i = consumeMoreIndentedLines(text3, i, indent.length);
      end = i + indent.length + endStep;
      split = void 0;
    } else {
      if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
        const next = text3[i + 1];
        if (next && next !== " " && next !== "\n" && next !== "	")
          split = i;
      }
      if (i >= end) {
        if (split) {
          folds.push(split);
          end = split + endStep;
          split = void 0;
        } else if (mode === FOLD_QUOTED) {
          while (prev === " " || prev === "	") {
            prev = ch;
            ch = text3[i += 1];
            overflow = true;
          }
          const j = i > escEnd + 1 ? i - 2 : escStart - 1;
          if (escapedFolds[j])
            return text3;
          folds.push(j);
          escapedFolds[j] = true;
          end = j + endStep;
          split = void 0;
        } else {
          overflow = true;
        }
      }
    }
    prev = ch;
  }
  if (overflow && onOverflow)
    onOverflow();
  if (folds.length === 0)
    return text3;
  if (onFold)
    onFold();
  let res = text3.slice(0, folds[0]);
  for (let i2 = 0; i2 < folds.length; ++i2) {
    const fold = folds[i2];
    const end2 = folds[i2 + 1] || text3.length;
    if (fold === 0)
      res = `
${indent}${text3.slice(0, end2)}`;
    else {
      if (mode === FOLD_QUOTED && escapedFolds[fold])
        res += `${text3[fold]}\\`;
      res += `
${indent}${text3.slice(fold + 1, end2)}`;
    }
  }
  return res;
}
function consumeMoreIndentedLines(text3, i, indent) {
  let end = i;
  let start = i + 1;
  let ch = text3[start];
  while (ch === " " || ch === "	") {
    if (i < start + indent) {
      ch = text3[++i];
    } else {
      do {
        ch = text3[++i];
      } while (ch && ch !== "\n");
      end = i;
      start = i + 1;
      ch = text3[start];
    }
  }
  return end;
}

// node_modules/yaml/browser/dist/stringify/stringifyString.js
var getFoldOptions = (ctx, isBlock2) => ({
  indentAtStart: isBlock2 ? ctx.indent.length : ctx.indentAtStart,
  lineWidth: ctx.options.lineWidth,
  minContentWidth: ctx.options.minContentWidth
});
var containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
function lineLengthOverLimit(str, lineWidth, indentLength) {
  if (!lineWidth || lineWidth < 0)
    return false;
  const limit = lineWidth - indentLength;
  const strLen = str.length;
  if (strLen <= limit)
    return false;
  for (let i = 0, start = 0; i < strLen; ++i) {
    if (str[i] === "\n") {
      if (i - start > limit)
        return true;
      start = i + 1;
      if (strLen - start <= limit)
        return false;
    }
  }
  return true;
}
function doubleQuotedString(value, ctx) {
  const json3 = JSON.stringify(value);
  if (ctx.options.doubleQuotedAsJSON)
    return json3;
  const { implicitKey } = ctx;
  const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
  const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
  let str = "";
  let start = 0;
  for (let i = 0, ch = json3[i]; ch; ch = json3[++i]) {
    if (ch === " " && json3[i + 1] === "\\" && json3[i + 2] === "n") {
      str += json3.slice(start, i) + "\\ ";
      i += 1;
      start = i;
      ch = "\\";
    }
    if (ch === "\\")
      switch (json3[i + 1]) {
        case "u":
          {
            str += json3.slice(start, i);
            const code = json3.substr(i + 2, 4);
            switch (code) {
              case "0000":
                str += "\\0";
                break;
              case "0007":
                str += "\\a";
                break;
              case "000b":
                str += "\\v";
                break;
              case "001b":
                str += "\\e";
                break;
              case "0085":
                str += "\\N";
                break;
              case "00a0":
                str += "\\_";
                break;
              case "2028":
                str += "\\L";
                break;
              case "2029":
                str += "\\P";
                break;
              default:
                if (code.substr(0, 2) === "00")
                  str += "\\x" + code.substr(2);
                else
                  str += json3.substr(i, 6);
            }
            i += 5;
            start = i + 1;
          }
          break;
        case "n":
          if (implicitKey || json3[i + 2] === '"' || json3.length < minMultiLineLength) {
            i += 1;
          } else {
            str += json3.slice(start, i) + "\n\n";
            while (json3[i + 2] === "\\" && json3[i + 3] === "n" && json3[i + 4] !== '"') {
              str += "\n";
              i += 2;
            }
            str += indent;
            if (json3[i + 2] === " ")
              str += "\\";
            i += 1;
            start = i + 1;
          }
          break;
        default:
          i += 1;
      }
  }
  str = start ? str + json3.slice(start) : json3;
  return implicitKey ? str : foldFlowLines(str, indent, FOLD_QUOTED, getFoldOptions(ctx, false));
}
function singleQuotedString(value, ctx) {
  if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes("\n") || /[ \t]\n|\n[ \t]/.test(value))
    return doubleQuotedString(value, ctx);
  const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
  const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
  return ctx.implicitKey ? res : foldFlowLines(res, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function quotedString(value, ctx) {
  const { singleQuote } = ctx.options;
  let qs;
  if (singleQuote === false)
    qs = doubleQuotedString;
  else {
    const hasDouble = value.includes('"');
    const hasSingle = value.includes("'");
    if (hasDouble && !hasSingle)
      qs = singleQuotedString;
    else if (hasSingle && !hasDouble)
      qs = doubleQuotedString;
    else
      qs = singleQuote ? singleQuotedString : doubleQuotedString;
  }
  return qs(value, ctx);
}
var blockEndNewlines;
try {
  blockEndNewlines = new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
} catch {
  blockEndNewlines = /\n+(?!\n|$)/g;
}
function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
  const { blockQuote, commentString, lineWidth } = ctx.options;
  if (!blockQuote || /\n[\t ]+$/.test(value)) {
    return quotedString(value, ctx);
  }
  const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
  const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar.BLOCK_FOLDED ? false : type === Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent.length);
  if (!value)
    return literal ? "|\n" : ">\n";
  let chomp;
  let endStart;
  for (endStart = value.length; endStart > 0; --endStart) {
    const ch = value[endStart - 1];
    if (ch !== "\n" && ch !== "	" && ch !== " ")
      break;
  }
  let end = value.substring(endStart);
  const endNlPos = end.indexOf("\n");
  if (endNlPos === -1) {
    chomp = "-";
  } else if (value === end || endNlPos !== end.length - 1) {
    chomp = "+";
    if (onChompKeep)
      onChompKeep();
  } else {
    chomp = "";
  }
  if (end) {
    value = value.slice(0, -end.length);
    if (end[end.length - 1] === "\n")
      end = end.slice(0, -1);
    end = end.replace(blockEndNewlines, `$&${indent}`);
  }
  let startWithSpace = false;
  let startEnd;
  let startNlPos = -1;
  for (startEnd = 0; startEnd < value.length; ++startEnd) {
    const ch = value[startEnd];
    if (ch === " ")
      startWithSpace = true;
    else if (ch === "\n")
      startNlPos = startEnd;
    else
      break;
  }
  let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
  if (start) {
    value = value.substring(start.length);
    start = start.replace(/\n+/g, `$&${indent}`);
  }
  const indentSize = indent ? "2" : "1";
  let header = (startWithSpace ? indentSize : "") + chomp;
  if (comment) {
    header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
    if (onComment)
      onComment();
  }
  if (!literal) {
    const foldedValue = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
    let literalFallback = false;
    const foldOptions = getFoldOptions(ctx, true);
    if (blockQuote !== "folded" && type !== Scalar.BLOCK_FOLDED) {
      foldOptions.onOverflow = () => {
        literalFallback = true;
      };
    }
    const body = foldFlowLines(`${start}${foldedValue}${end}`, indent, FOLD_BLOCK, foldOptions);
    if (!literalFallback)
      return `>${header}
${indent}${body}`;
  }
  value = value.replace(/\n+/g, `$&${indent}`);
  return `|${header}
${indent}${start}${value}${end}`;
}
function plainString(item, ctx, onComment, onChompKeep) {
  const { type, value } = item;
  const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
  if (implicitKey && value.includes("\n") || inFlow && /[[\]{},]/.test(value)) {
    return quotedString(value, ctx);
  }
  if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
    return implicitKey || inFlow || !value.includes("\n") ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
  }
  if (!implicitKey && !inFlow && type !== Scalar.PLAIN && value.includes("\n")) {
    return blockString(item, ctx, onComment, onChompKeep);
  }
  if (containsDocumentMarker(value)) {
    if (indent === "") {
      ctx.forceBlockIndent = true;
      return blockString(item, ctx, onComment, onChompKeep);
    } else if (implicitKey && indent === indentStep) {
      return quotedString(value, ctx);
    }
  }
  const str = value.replace(/\n+/g, `$&
${indent}`);
  if (actualString) {
    const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
    const { compat, tags } = ctx.doc.schema;
    if (tags.some(test) || compat?.some(test))
      return quotedString(value, ctx);
  }
  return implicitKey ? str : foldFlowLines(str, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function stringifyString(item, ctx, onComment, onChompKeep) {
  const { implicitKey, inFlow } = ctx;
  const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
  let { type } = item;
  if (type !== Scalar.QUOTE_DOUBLE) {
    if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
      type = Scalar.QUOTE_DOUBLE;
  }
  const _stringify = (_type) => {
    switch (_type) {
      case Scalar.BLOCK_FOLDED:
      case Scalar.BLOCK_LITERAL:
        return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
      case Scalar.QUOTE_DOUBLE:
        return doubleQuotedString(ss.value, ctx);
      case Scalar.QUOTE_SINGLE:
        return singleQuotedString(ss.value, ctx);
      case Scalar.PLAIN:
        return plainString(ss, ctx, onComment, onChompKeep);
      default:
        return null;
    }
  };
  let res = _stringify(type);
  if (res === null) {
    const { defaultKeyType, defaultStringType } = ctx.options;
    const t = implicitKey && defaultKeyType || defaultStringType;
    res = _stringify(t);
    if (res === null)
      throw new Error(`Unsupported default string type ${t}`);
  }
  return res;
}

// node_modules/yaml/browser/dist/stringify/stringify.js
function createStringifyContext(doc, options) {
  const opt = Object.assign({
    blockQuote: true,
    commentString: stringifyComment,
    defaultKeyType: null,
    defaultStringType: "PLAIN",
    directives: null,
    doubleQuotedAsJSON: false,
    doubleQuotedMinMultiLineLength: 40,
    falseStr: "false",
    flowCollectionPadding: true,
    indentSeq: true,
    lineWidth: 80,
    minContentWidth: 20,
    nullStr: "null",
    simpleKeys: false,
    singleQuote: null,
    trailingComma: false,
    trueStr: "true",
    verifyAliasOrder: true
  }, doc.schema.toStringOptions, options);
  let inFlow;
  switch (opt.collectionStyle) {
    case "block":
      inFlow = false;
      break;
    case "flow":
      inFlow = true;
      break;
    default:
      inFlow = null;
  }
  return {
    anchors: /* @__PURE__ */ new Set(),
    doc,
    flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
    indent: "",
    indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
    inFlow,
    options: opt
  };
}
function getTagObject(tags, item) {
  if (item.tag) {
    const match = tags.filter((t) => t.tag === item.tag);
    if (match.length > 0)
      return match.find((t) => t.format === item.format) ?? match[0];
  }
  let tagObj = void 0;
  let obj;
  if (isScalar(item)) {
    obj = item.value;
    let match = tags.filter((t) => t.identify?.(obj));
    if (match.length > 1) {
      const testMatch = match.filter((t) => t.test);
      if (testMatch.length > 0)
        match = testMatch;
    }
    tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
  } else {
    obj = item;
    tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
  }
  if (!tagObj) {
    const name = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
    throw new Error(`Tag not resolved for ${name} value`);
  }
  return tagObj;
}
function stringifyProps(node, tagObj, { anchors, doc }) {
  if (!doc.directives)
    return "";
  const props = [];
  const anchor = (isScalar(node) || isCollection(node)) && node.anchor;
  if (anchor && anchorIsValid(anchor)) {
    anchors.add(anchor);
    props.push(`&${anchor}`);
  }
  const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
  if (tag)
    props.push(doc.directives.tagString(tag));
  return props.join(" ");
}
function stringify(item, ctx, onComment, onChompKeep) {
  if (isPair(item))
    return item.toString(ctx, onComment, onChompKeep);
  if (isAlias(item)) {
    if (ctx.doc.directives)
      return item.toString(ctx);
    if (ctx.resolvedAliases?.has(item)) {
      throw new TypeError(`Cannot stringify circular structure without alias nodes`);
    } else {
      if (ctx.resolvedAliases)
        ctx.resolvedAliases.add(item);
      else
        ctx.resolvedAliases = /* @__PURE__ */ new Set([item]);
      item = item.resolve(ctx.doc);
    }
  }
  let tagObj = void 0;
  const node = isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
  tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
  const props = stringifyProps(node, tagObj, ctx);
  if (props.length > 0)
    ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
  const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : isScalar(node) ? stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
  if (!props)
    return str;
  return isScalar(node) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}`;
}

// node_modules/yaml/browser/dist/stringify/stringifyPair.js
function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
  const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
  let keyComment = isNode(key) && key.comment || null;
  if (simpleKeys) {
    if (keyComment) {
      throw new Error("With simple keys, key nodes cannot have comments");
    }
    if (isCollection(key) || !isNode(key) && typeof key === "object") {
      const msg = "With simple keys, collection cannot be used as a key value";
      throw new Error(msg);
    }
  }
  let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || isCollection(key) || (isScalar(key) ? key.type === Scalar.BLOCK_FOLDED || key.type === Scalar.BLOCK_LITERAL : typeof key === "object"));
  ctx = Object.assign({}, ctx, {
    allNullValues: false,
    implicitKey: !explicitKey && (simpleKeys || !allNullValues),
    indent: indent + indentStep
  });
  let keyCommentDone = false;
  let chompKeep = false;
  let str = stringify(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
  if (!explicitKey && !ctx.inFlow && str.length > 1024) {
    if (simpleKeys)
      throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
    explicitKey = true;
  }
  if (ctx.inFlow) {
    if (allNullValues || value == null) {
      if (keyCommentDone && onComment)
        onComment();
      return str === "" ? "?" : explicitKey ? `? ${str}` : str;
    }
  } else if (allNullValues && !simpleKeys || value == null && explicitKey) {
    str = `? ${str}`;
    if (keyComment && !keyCommentDone) {
      str += lineComment(str, ctx.indent, commentString(keyComment));
    } else if (chompKeep && onChompKeep)
      onChompKeep();
    return str;
  }
  if (keyCommentDone)
    keyComment = null;
  if (explicitKey) {
    if (keyComment)
      str += lineComment(str, ctx.indent, commentString(keyComment));
    str = `? ${str}
${indent}:`;
  } else {
    str = `${str}:`;
    if (keyComment)
      str += lineComment(str, ctx.indent, commentString(keyComment));
  }
  let vsb, vcb, valueComment;
  if (isNode(value)) {
    vsb = !!value.spaceBefore;
    vcb = value.commentBefore;
    valueComment = value.comment;
  } else {
    vsb = false;
    vcb = null;
    valueComment = null;
    if (value && typeof value === "object")
      value = doc.createNode(value);
  }
  ctx.implicitKey = false;
  if (!explicitKey && !keyComment && isScalar(value))
    ctx.indentAtStart = str.length + 1;
  chompKeep = false;
  if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && isSeq(value) && !value.flow && !value.tag && !value.anchor) {
    ctx.indent = ctx.indent.substring(2);
  }
  let valueCommentDone = false;
  const valueStr = stringify(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
  let ws = " ";
  if (keyComment || vsb || vcb) {
    ws = vsb ? "\n" : "";
    if (vcb) {
      const cs = commentString(vcb);
      ws += `
${indentComment(cs, ctx.indent)}`;
    }
    if (valueStr === "" && !ctx.inFlow) {
      if (ws === "\n" && valueComment)
        ws = "\n\n";
    } else {
      ws += `
${ctx.indent}`;
    }
  } else if (!explicitKey && isCollection(value)) {
    const vs0 = valueStr[0];
    const nl0 = valueStr.indexOf("\n");
    const hasNewline = nl0 !== -1;
    const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
    if (hasNewline || !flow) {
      let hasPropsLine = false;
      if (hasNewline && (vs0 === "&" || vs0 === "!")) {
        let sp0 = valueStr.indexOf(" ");
        if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
          sp0 = valueStr.indexOf(" ", sp0 + 1);
        }
        if (sp0 === -1 || nl0 < sp0)
          hasPropsLine = true;
      }
      if (!hasPropsLine)
        ws = `
${ctx.indent}`;
    }
  } else if (valueStr === "" || valueStr[0] === "\n") {
    ws = "";
  }
  str += ws + valueStr;
  if (ctx.inFlow) {
    if (valueCommentDone && onComment)
      onComment();
  } else if (valueComment && !valueCommentDone) {
    str += lineComment(str, ctx.indent, commentString(valueComment));
  } else if (chompKeep && onChompKeep) {
    onChompKeep();
  }
  return str;
}

// node_modules/yaml/browser/dist/log.js
function warn(logLevel, warning) {
  if (logLevel === "debug" || logLevel === "warn") {
    console.warn(warning);
  }
}

// node_modules/yaml/browser/dist/schema/yaml-1.1/merge.js
var MERGE_KEY = "<<";
var merge = {
  identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
  default: "key",
  tag: "tag:yaml.org,2002:merge",
  test: /^<<$/,
  resolve: () => Object.assign(new Scalar(Symbol(MERGE_KEY)), {
    addToJSMap: addMergeToJSMap
  }),
  stringify: () => MERGE_KEY
};
var isMergeKey = (ctx, key) => (merge.identify(key) || isScalar(key) && (!key.type || key.type === Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
function addMergeToJSMap(ctx, map2, value) {
  const source = resolveAliasValue(ctx, value);
  if (isSeq(source))
    for (const it of source.items)
      mergeValue(ctx, map2, it);
  else if (Array.isArray(source))
    for (const it of source)
      mergeValue(ctx, map2, it);
  else
    mergeValue(ctx, map2, source);
}
function mergeValue(ctx, map2, value) {
  const source = resolveAliasValue(ctx, value);
  if (!isMap(source))
    throw new Error("Merge sources must be maps or map aliases");
  const srcMap = source.toJSON(null, ctx, Map);
  for (const [key, value2] of srcMap) {
    if (map2 instanceof Map) {
      if (!map2.has(key))
        map2.set(key, value2);
    } else if (map2 instanceof Set) {
      map2.add(key);
    } else if (!Object.prototype.hasOwnProperty.call(map2, key)) {
      Object.defineProperty(map2, key, {
        value: value2,
        writable: true,
        enumerable: true,
        configurable: true
      });
    }
  }
  return map2;
}
function resolveAliasValue(ctx, value) {
  return ctx && isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
}

// node_modules/yaml/browser/dist/nodes/addPairToJSMap.js
function addPairToJSMap(ctx, map2, { key, value }) {
  if (isNode(key) && key.addToJSMap)
    key.addToJSMap(ctx, map2, value);
  else if (isMergeKey(ctx, key))
    addMergeToJSMap(ctx, map2, value);
  else {
    const jsKey = toJS(key, "", ctx);
    if (map2 instanceof Map) {
      map2.set(jsKey, toJS(value, jsKey, ctx));
    } else if (map2 instanceof Set) {
      map2.add(jsKey);
    } else {
      const stringKey = stringifyKey(key, jsKey, ctx);
      const jsValue = toJS(value, stringKey, ctx);
      if (stringKey in map2)
        Object.defineProperty(map2, stringKey, {
          value: jsValue,
          writable: true,
          enumerable: true,
          configurable: true
        });
      else
        map2[stringKey] = jsValue;
    }
  }
  return map2;
}
function stringifyKey(key, jsKey, ctx) {
  if (jsKey === null)
    return "";
  if (typeof jsKey !== "object")
    return String(jsKey);
  if (isNode(key) && ctx?.doc) {
    const strCtx = createStringifyContext(ctx.doc, {});
    strCtx.anchors = /* @__PURE__ */ new Set();
    for (const node of ctx.anchors.keys())
      strCtx.anchors.add(node.anchor);
    strCtx.inFlow = true;
    strCtx.inStringifyKey = true;
    const strKey = key.toString(strCtx);
    if (!ctx.mapKeyWarned) {
      let jsonStr = JSON.stringify(strKey);
      if (jsonStr.length > 40)
        jsonStr = jsonStr.substring(0, 36) + '..."';
      warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
      ctx.mapKeyWarned = true;
    }
    return strKey;
  }
  return JSON.stringify(jsKey);
}

// node_modules/yaml/browser/dist/nodes/Pair.js
function createPair(key, value, ctx) {
  const k = createNode(key, void 0, ctx);
  const v = createNode(value, void 0, ctx);
  return new Pair(k, v);
}
var Pair = class _Pair {
  constructor(key, value = null) {
    Object.defineProperty(this, NODE_TYPE, { value: PAIR });
    this.key = key;
    this.value = value;
  }
  clone(schema4) {
    let { key, value } = this;
    if (isNode(key))
      key = key.clone(schema4);
    if (isNode(value))
      value = value.clone(schema4);
    return new _Pair(key, value);
  }
  toJSON(_, ctx) {
    const pair = ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    return addPairToJSMap(ctx, pair, this);
  }
  toString(ctx, onComment, onChompKeep) {
    return ctx?.doc ? stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyCollection.js
function stringifyCollection(collection, ctx, options) {
  const flow = ctx.inFlow ?? collection.flow;
  const stringify4 = flow ? stringifyFlowCollection : stringifyBlockCollection;
  return stringify4(collection, ctx, options);
}
function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
  const { indent, options: { commentString } } = ctx;
  const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
  let chompKeep = false;
  const lines2 = [];
  for (let i = 0; i < items.length; ++i) {
    const item = items[i];
    let comment2 = null;
    if (isNode(item)) {
      if (!chompKeep && item.spaceBefore)
        lines2.push("");
      addCommentBefore(ctx, lines2, item.commentBefore, chompKeep);
      if (item.comment)
        comment2 = item.comment;
    } else if (isPair(item)) {
      const ik = isNode(item.key) ? item.key : null;
      if (ik) {
        if (!chompKeep && ik.spaceBefore)
          lines2.push("");
        addCommentBefore(ctx, lines2, ik.commentBefore, chompKeep);
      }
    }
    chompKeep = false;
    let str2 = stringify(item, itemCtx, () => comment2 = null, () => chompKeep = true);
    if (comment2)
      str2 += lineComment(str2, itemIndent, commentString(comment2));
    if (chompKeep && comment2)
      chompKeep = false;
    lines2.push(blockItemPrefix + str2);
  }
  let str;
  if (lines2.length === 0) {
    str = flowChars.start + flowChars.end;
  } else {
    str = lines2[0];
    for (let i = 1; i < lines2.length; ++i) {
      const line = lines2[i];
      str += line ? `
${indent}${line}` : "\n";
    }
  }
  if (comment) {
    str += "\n" + indentComment(commentString(comment), indent);
    if (onComment)
      onComment();
  } else if (chompKeep && onChompKeep)
    onChompKeep();
  return str;
}
function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
  const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
  itemIndent += indentStep;
  const itemCtx = Object.assign({}, ctx, {
    indent: itemIndent,
    inFlow: true,
    type: null
  });
  let reqNewline = false;
  let linesAtValue = 0;
  const lines2 = [];
  for (let i = 0; i < items.length; ++i) {
    const item = items[i];
    let comment = null;
    if (isNode(item)) {
      if (item.spaceBefore)
        lines2.push("");
      addCommentBefore(ctx, lines2, item.commentBefore, false);
      if (item.comment)
        comment = item.comment;
    } else if (isPair(item)) {
      const ik = isNode(item.key) ? item.key : null;
      if (ik) {
        if (ik.spaceBefore)
          lines2.push("");
        addCommentBefore(ctx, lines2, ik.commentBefore, false);
        if (ik.comment)
          reqNewline = true;
      }
      const iv = isNode(item.value) ? item.value : null;
      if (iv) {
        if (iv.comment)
          comment = iv.comment;
        if (iv.commentBefore)
          reqNewline = true;
      } else if (item.value == null && ik?.comment) {
        comment = ik.comment;
      }
    }
    if (comment)
      reqNewline = true;
    let str = stringify(item, itemCtx, () => comment = null);
    reqNewline || (reqNewline = lines2.length > linesAtValue || str.includes("\n"));
    if (i < items.length - 1) {
      str += ",";
    } else if (ctx.options.trailingComma) {
      if (ctx.options.lineWidth > 0) {
        reqNewline || (reqNewline = lines2.reduce((sum, line) => sum + line.length + 2, 2) + (str.length + 2) > ctx.options.lineWidth);
      }
      if (reqNewline) {
        str += ",";
      }
    }
    if (comment)
      str += lineComment(str, itemIndent, commentString(comment));
    lines2.push(str);
    linesAtValue = lines2.length;
  }
  const { start, end } = flowChars;
  if (lines2.length === 0) {
    return start + end;
  } else {
    if (!reqNewline) {
      const len = lines2.reduce((sum, line) => sum + line.length + 2, 2);
      reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
    }
    if (reqNewline) {
      let str = start;
      for (const line of lines2)
        str += line ? `
${indentStep}${indent}${line}` : "\n";
      return `${str}
${indent}${end}`;
    } else {
      return `${start}${fcPadding}${lines2.join(" ")}${fcPadding}${end}`;
    }
  }
}
function addCommentBefore({ indent, options: { commentString } }, lines2, comment, chompKeep) {
  if (comment && chompKeep)
    comment = comment.replace(/^\n+/, "");
  if (comment) {
    const ic = indentComment(commentString(comment), indent);
    lines2.push(ic.trimStart());
  }
}

// node_modules/yaml/browser/dist/nodes/YAMLMap.js
function findPair(items, key) {
  const k = isScalar(key) ? key.value : key;
  for (const it of items) {
    if (isPair(it)) {
      if (it.key === key || it.key === k)
        return it;
      if (isScalar(it.key) && it.key.value === k)
        return it;
    }
  }
  return void 0;
}
var YAMLMap = class extends Collection {
  static get tagName() {
    return "tag:yaml.org,2002:map";
  }
  constructor(schema4) {
    super(MAP, schema4);
    this.items = [];
  }
  /**
   * A generic collection parsing method that can be extended
   * to other node classes that inherit from YAMLMap
   */
  static from(schema4, obj, ctx) {
    const { keepUndefined, replacer } = ctx;
    const map2 = new this(schema4);
    const add = (key, value) => {
      if (typeof replacer === "function")
        value = replacer.call(obj, key, value);
      else if (Array.isArray(replacer) && !replacer.includes(key))
        return;
      if (value !== void 0 || keepUndefined)
        map2.items.push(createPair(key, value, ctx));
    };
    if (obj instanceof Map) {
      for (const [key, value] of obj)
        add(key, value);
    } else if (obj && typeof obj === "object") {
      for (const key of Object.keys(obj))
        add(key, obj[key]);
    }
    if (typeof schema4.sortMapEntries === "function") {
      map2.items.sort(schema4.sortMapEntries);
    }
    return map2;
  }
  /**
   * Adds a value to the collection.
   *
   * @param overwrite - If not set `true`, using a key that is already in the
   *   collection will throw. Otherwise, overwrites the previous value.
   */
  add(pair, overwrite) {
    let _pair;
    if (isPair(pair))
      _pair = pair;
    else if (!pair || typeof pair !== "object" || !("key" in pair)) {
      _pair = new Pair(pair, pair?.value);
    } else
      _pair = new Pair(pair.key, pair.value);
    const prev = findPair(this.items, _pair.key);
    const sortEntries = this.schema?.sortMapEntries;
    if (prev) {
      if (!overwrite)
        throw new Error(`Key ${_pair.key} already set`);
      if (isScalar(prev.value) && isScalarValue(_pair.value))
        prev.value.value = _pair.value;
      else
        prev.value = _pair.value;
    } else if (sortEntries) {
      const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
      if (i === -1)
        this.items.push(_pair);
      else
        this.items.splice(i, 0, _pair);
    } else {
      this.items.push(_pair);
    }
  }
  delete(key) {
    const it = findPair(this.items, key);
    if (!it)
      return false;
    const del = this.items.splice(this.items.indexOf(it), 1);
    return del.length > 0;
  }
  get(key, keepScalar) {
    const it = findPair(this.items, key);
    const node = it?.value;
    return (!keepScalar && isScalar(node) ? node.value : node) ?? void 0;
  }
  has(key) {
    return !!findPair(this.items, key);
  }
  set(key, value) {
    this.add(new Pair(key, value), true);
  }
  /**
   * @param ctx - Conversion context, originally set in Document#toJS()
   * @param {Class} Type - If set, forces the returned collection type
   * @returns Instance of Type, Map, or Object
   */
  toJSON(_, ctx, Type) {
    const map2 = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    if (ctx?.onCreate)
      ctx.onCreate(map2);
    for (const item of this.items)
      addPairToJSMap(ctx, map2, item);
    return map2;
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    for (const item of this.items) {
      if (!isPair(item))
        throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
    }
    if (!ctx.allNullValues && this.hasAllNullValues(false))
      ctx = Object.assign({}, ctx, { allNullValues: true });
    return stringifyCollection(this, ctx, {
      blockItemPrefix: "",
      flowChars: { start: "{", end: "}" },
      itemIndent: ctx.indent || "",
      onChompKeep,
      onComment
    });
  }
};

// node_modules/yaml/browser/dist/schema/common/map.js
var map = {
  collection: "map",
  default: true,
  nodeClass: YAMLMap,
  tag: "tag:yaml.org,2002:map",
  resolve(map2, onError) {
    if (!isMap(map2))
      onError("Expected a mapping for this tag");
    return map2;
  },
  createNode: (schema4, obj, ctx) => YAMLMap.from(schema4, obj, ctx)
};

// node_modules/yaml/browser/dist/nodes/YAMLSeq.js
var YAMLSeq = class extends Collection {
  static get tagName() {
    return "tag:yaml.org,2002:seq";
  }
  constructor(schema4) {
    super(SEQ, schema4);
    this.items = [];
  }
  add(value) {
    this.items.push(value);
  }
  /**
   * Removes a value from the collection.
   *
   * `key` must contain a representation of an integer for this to succeed.
   * It may be wrapped in a `Scalar`.
   *
   * @returns `true` if the item was found and removed.
   */
  delete(key) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      return false;
    const del = this.items.splice(idx, 1);
    return del.length > 0;
  }
  get(key, keepScalar) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      return void 0;
    const it = this.items[idx];
    return !keepScalar && isScalar(it) ? it.value : it;
  }
  /**
   * Checks if the collection includes a value with the key `key`.
   *
   * `key` must contain a representation of an integer for this to succeed.
   * It may be wrapped in a `Scalar`.
   */
  has(key) {
    const idx = asItemIndex(key);
    return typeof idx === "number" && idx < this.items.length;
  }
  /**
   * Sets a value in this collection. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   *
   * If `key` does not contain a representation of an integer, this will throw.
   * It may be wrapped in a `Scalar`.
   */
  set(key, value) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      throw new Error(`Expected a valid index, not ${key}.`);
    const prev = this.items[idx];
    if (isScalar(prev) && isScalarValue(value))
      prev.value = value;
    else
      this.items[idx] = value;
  }
  toJSON(_, ctx) {
    const seq2 = [];
    if (ctx?.onCreate)
      ctx.onCreate(seq2);
    let i = 0;
    for (const item of this.items)
      seq2.push(toJS(item, String(i++), ctx));
    return seq2;
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    return stringifyCollection(this, ctx, {
      blockItemPrefix: "- ",
      flowChars: { start: "[", end: "]" },
      itemIndent: (ctx.indent || "") + "  ",
      onChompKeep,
      onComment
    });
  }
  static from(schema4, obj, ctx) {
    const { replacer } = ctx;
    const seq2 = new this(schema4);
    if (obj && Symbol.iterator in Object(obj)) {
      let i = 0;
      for (let it of obj) {
        if (typeof replacer === "function") {
          const key = obj instanceof Set ? it : String(i++);
          it = replacer.call(obj, key, it);
        }
        seq2.items.push(createNode(it, void 0, ctx));
      }
    }
    return seq2;
  }
};
function asItemIndex(key) {
  let idx = isScalar(key) ? key.value : key;
  if (idx && typeof idx === "string")
    idx = Number(idx);
  return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
}

// node_modules/yaml/browser/dist/schema/common/seq.js
var seq = {
  collection: "seq",
  default: true,
  nodeClass: YAMLSeq,
  tag: "tag:yaml.org,2002:seq",
  resolve(seq2, onError) {
    if (!isSeq(seq2))
      onError("Expected a sequence for this tag");
    return seq2;
  },
  createNode: (schema4, obj, ctx) => YAMLSeq.from(schema4, obj, ctx)
};

// node_modules/yaml/browser/dist/schema/common/string.js
var string2 = {
  identify: (value) => typeof value === "string",
  default: true,
  tag: "tag:yaml.org,2002:str",
  resolve: (str) => str,
  stringify(item, ctx, onComment, onChompKeep) {
    ctx = Object.assign({ actualString: true }, ctx);
    return stringifyString(item, ctx, onComment, onChompKeep);
  }
};

// node_modules/yaml/browser/dist/schema/common/null.js
var nullTag = {
  identify: (value) => value == null,
  createNode: () => new Scalar(null),
  default: true,
  tag: "tag:yaml.org,2002:null",
  test: /^(?:~|[Nn]ull|NULL)?$/,
  resolve: () => new Scalar(null),
  stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
};

// node_modules/yaml/browser/dist/schema/core/bool.js
var boolTag = {
  identify: (value) => typeof value === "boolean",
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
  resolve: (str) => new Scalar(str[0] === "t" || str[0] === "T"),
  stringify({ source, value }, ctx) {
    if (source && boolTag.test.test(source)) {
      const sv = source[0] === "t" || source[0] === "T";
      if (value === sv)
        return source;
    }
    return value ? ctx.options.trueStr : ctx.options.falseStr;
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyNumber.js
function stringifyNumber({ format: format2, minFractionDigits, tag, value }) {
  if (typeof value === "bigint")
    return String(value);
  const num = typeof value === "number" ? value : Number(value);
  if (!isFinite(num))
    return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
  let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
  if (!format2 && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^-?\d/.test(n) && !n.includes("e")) {
    let i = n.indexOf(".");
    if (i < 0) {
      i = n.length;
      n += ".";
    }
    let d = minFractionDigits - (n.length - i - 1);
    while (d-- > 0)
      n += "0";
  }
  return n;
}

// node_modules/yaml/browser/dist/schema/core/float.js
var floatNaN = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: stringifyNumber
};
var floatExp = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
  resolve: (str) => parseFloat(str),
  stringify(node) {
    const num = Number(node.value);
    return isFinite(num) ? num.toExponential() : stringifyNumber(node);
  }
};
var float = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
  resolve(str) {
    const node = new Scalar(parseFloat(str));
    const dot = str.indexOf(".");
    if (dot !== -1 && str[str.length - 1] === "0")
      node.minFractionDigits = str.length - dot - 1;
    return node;
  },
  stringify: stringifyNumber
};

// node_modules/yaml/browser/dist/schema/core/int.js
var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
var intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
function intStringify(node, radix, prefix) {
  const { value } = node;
  if (intIdentify(value) && value >= 0)
    return prefix + value.toString(radix);
  return stringifyNumber(node);
}
var intOct = {
  identify: (value) => intIdentify(value) && value >= 0,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^0o[0-7]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
  stringify: (node) => intStringify(node, 8, "0o")
};
var int = {
  identify: intIdentify,
  default: true,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
  stringify: stringifyNumber
};
var intHex = {
  identify: (value) => intIdentify(value) && value >= 0,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^0x[0-9a-fA-F]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
  stringify: (node) => intStringify(node, 16, "0x")
};

// node_modules/yaml/browser/dist/schema/core/schema.js
var schema = [
  map,
  seq,
  string2,
  nullTag,
  boolTag,
  intOct,
  int,
  intHex,
  floatNaN,
  floatExp,
  float
];

// node_modules/yaml/browser/dist/schema/json/schema.js
function intIdentify2(value) {
  return typeof value === "bigint" || Number.isInteger(value);
}
var stringifyJSON = ({ value }) => JSON.stringify(value);
var jsonScalars = [
  {
    identify: (value) => typeof value === "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (str) => str,
    stringify: stringifyJSON
  },
  {
    identify: (value) => value == null,
    createNode: () => new Scalar(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^null$/,
    resolve: () => null,
    stringify: stringifyJSON
  },
  {
    identify: (value) => typeof value === "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^true$|^false$/,
    resolve: (str) => str === "true",
    stringify: stringifyJSON
  },
  {
    identify: intIdentify2,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^-?(?:0|[1-9][0-9]*)$/,
    resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
    stringify: ({ value }) => intIdentify2(value) ? value.toString() : JSON.stringify(value)
  },
  {
    identify: (value) => typeof value === "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
    resolve: (str) => parseFloat(str),
    stringify: stringifyJSON
  }
];
var jsonError = {
  default: true,
  tag: "",
  test: /^/,
  resolve(str, onError) {
    onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
    return str;
  }
};
var schema2 = [map, seq].concat(jsonScalars, jsonError);

// node_modules/yaml/browser/dist/schema/yaml-1.1/binary.js
var binary = {
  identify: (value) => value instanceof Uint8Array,
  // Buffer inherits from Uint8Array
  default: false,
  tag: "tag:yaml.org,2002:binary",
  /**
   * Returns a Buffer in node and an Uint8Array in browsers
   *
   * To use the resulting buffer as an image, you'll want to do something like:
   *
   *   const blob = new Blob([buffer], { type: 'image/jpeg' })
   *   document.querySelector('#photo').src = URL.createObjectURL(blob)
   */
  resolve(src, onError) {
    if (typeof atob === "function") {
      const str = atob(src.replace(/[\n\r]/g, ""));
      const buffer = new Uint8Array(str.length);
      for (let i = 0; i < str.length; ++i)
        buffer[i] = str.charCodeAt(i);
      return buffer;
    } else {
      onError("This environment does not support reading binary tags; either Buffer or atob is required");
      return src;
    }
  },
  stringify({ comment, type, value }, ctx, onComment, onChompKeep) {
    if (!value)
      return "";
    const buf = value;
    let str;
    if (typeof btoa === "function") {
      let s = "";
      for (let i = 0; i < buf.length; ++i)
        s += String.fromCharCode(buf[i]);
      str = btoa(s);
    } else {
      throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
    }
    type ?? (type = Scalar.BLOCK_LITERAL);
    if (type !== Scalar.QUOTE_DOUBLE) {
      const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
      const n = Math.ceil(str.length / lineWidth);
      const lines2 = new Array(n);
      for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
        lines2[i] = str.substr(o, lineWidth);
      }
      str = lines2.join(type === Scalar.BLOCK_LITERAL ? "\n" : " ");
    }
    return stringifyString({ comment, type, value: str }, ctx, onComment, onChompKeep);
  }
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/pairs.js
function resolvePairs(seq2, onError) {
  if (isSeq(seq2)) {
    for (let i = 0; i < seq2.items.length; ++i) {
      let item = seq2.items[i];
      if (isPair(item))
        continue;
      else if (isMap(item)) {
        if (item.items.length > 1)
          onError("Each pair must have its own sequence indicator");
        const pair = item.items[0] || new Pair(new Scalar(null));
        if (item.commentBefore)
          pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore;
        if (item.comment) {
          const cn = pair.value ?? pair.key;
          cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
        }
        item = pair;
      }
      seq2.items[i] = isPair(item) ? item : new Pair(item);
    }
  } else
    onError("Expected a sequence for this tag");
  return seq2;
}
function createPairs(schema4, iterable, ctx) {
  const { replacer } = ctx;
  const pairs2 = new YAMLSeq(schema4);
  pairs2.tag = "tag:yaml.org,2002:pairs";
  let i = 0;
  if (iterable && Symbol.iterator in Object(iterable))
    for (let it of iterable) {
      if (typeof replacer === "function")
        it = replacer.call(iterable, String(i++), it);
      let key, value;
      if (Array.isArray(it)) {
        if (it.length === 2) {
          key = it[0];
          value = it[1];
        } else
          throw new TypeError(`Expected [key, value] tuple: ${it}`);
      } else if (it && it instanceof Object) {
        const keys = Object.keys(it);
        if (keys.length === 1) {
          key = keys[0];
          value = it[key];
        } else {
          throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
        }
      } else {
        key = it;
      }
      pairs2.items.push(createPair(key, value, ctx));
    }
  return pairs2;
}
var pairs = {
  collection: "seq",
  default: false,
  tag: "tag:yaml.org,2002:pairs",
  resolve: resolvePairs,
  createNode: createPairs
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/omap.js
var YAMLOMap = class _YAMLOMap extends YAMLSeq {
  constructor() {
    super();
    this.add = YAMLMap.prototype.add.bind(this);
    this.delete = YAMLMap.prototype.delete.bind(this);
    this.get = YAMLMap.prototype.get.bind(this);
    this.has = YAMLMap.prototype.has.bind(this);
    this.set = YAMLMap.prototype.set.bind(this);
    this.tag = _YAMLOMap.tag;
  }
  /**
   * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
   * but TypeScript won't allow widening the signature of a child method.
   */
  toJSON(_, ctx) {
    if (!ctx)
      return super.toJSON(_);
    const map2 = /* @__PURE__ */ new Map();
    if (ctx?.onCreate)
      ctx.onCreate(map2);
    for (const pair of this.items) {
      let key, value;
      if (isPair(pair)) {
        key = toJS(pair.key, "", ctx);
        value = toJS(pair.value, key, ctx);
      } else {
        key = toJS(pair, "", ctx);
      }
      if (map2.has(key))
        throw new Error("Ordered maps must not include duplicate keys");
      map2.set(key, value);
    }
    return map2;
  }
  static from(schema4, iterable, ctx) {
    const pairs2 = createPairs(schema4, iterable, ctx);
    const omap2 = new this();
    omap2.items = pairs2.items;
    return omap2;
  }
};
YAMLOMap.tag = "tag:yaml.org,2002:omap";
var omap = {
  collection: "seq",
  identify: (value) => value instanceof Map,
  nodeClass: YAMLOMap,
  default: false,
  tag: "tag:yaml.org,2002:omap",
  resolve(seq2, onError) {
    const pairs2 = resolvePairs(seq2, onError);
    const seenKeys = [];
    for (const { key } of pairs2.items) {
      if (isScalar(key)) {
        if (seenKeys.includes(key.value)) {
          onError(`Ordered maps must not include duplicate keys: ${key.value}`);
        } else {
          seenKeys.push(key.value);
        }
      }
    }
    return Object.assign(new YAMLOMap(), pairs2);
  },
  createNode: (schema4, iterable, ctx) => YAMLOMap.from(schema4, iterable, ctx)
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/bool.js
function boolStringify({ value, source }, ctx) {
  const boolObj = value ? trueTag : falseTag;
  if (source && boolObj.test.test(source))
    return source;
  return value ? ctx.options.trueStr : ctx.options.falseStr;
}
var trueTag = {
  identify: (value) => value === true,
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
  resolve: () => new Scalar(true),
  stringify: boolStringify
};
var falseTag = {
  identify: (value) => value === false,
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
  resolve: () => new Scalar(false),
  stringify: boolStringify
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/float.js
var floatNaN2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: stringifyNumber
};
var floatExp2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
  resolve: (str) => parseFloat(str.replace(/_/g, "")),
  stringify(node) {
    const num = Number(node.value);
    return isFinite(num) ? num.toExponential() : stringifyNumber(node);
  }
};
var float2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
  resolve(str) {
    const node = new Scalar(parseFloat(str.replace(/_/g, "")));
    const dot = str.indexOf(".");
    if (dot !== -1) {
      const f = str.substring(dot + 1).replace(/_/g, "");
      if (f[f.length - 1] === "0")
        node.minFractionDigits = f.length;
    }
    return node;
  },
  stringify: stringifyNumber
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/int.js
var intIdentify3 = (value) => typeof value === "bigint" || Number.isInteger(value);
function intResolve2(str, offset, radix, { intAsBigInt }) {
  const sign = str[0];
  if (sign === "-" || sign === "+")
    offset += 1;
  str = str.substring(offset).replace(/_/g, "");
  if (intAsBigInt) {
    switch (radix) {
      case 2:
        str = `0b${str}`;
        break;
      case 8:
        str = `0o${str}`;
        break;
      case 16:
        str = `0x${str}`;
        break;
    }
    const n2 = BigInt(str);
    return sign === "-" ? BigInt(-1) * n2 : n2;
  }
  const n = parseInt(str, radix);
  return sign === "-" ? -1 * n : n;
}
function intStringify2(node, radix, prefix) {
  const { value } = node;
  if (intIdentify3(value)) {
    const str = value.toString(radix);
    return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
  }
  return stringifyNumber(node);
}
var intBin = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "BIN",
  test: /^[-+]?0b[0-1_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 2, 2, opt),
  stringify: (node) => intStringify2(node, 2, "0b")
};
var intOct2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^[-+]?0[0-7_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 1, 8, opt),
  stringify: (node) => intStringify2(node, 8, "0")
};
var int2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9][0-9_]*$/,
  resolve: (str, _onError, opt) => intResolve2(str, 0, 10, opt),
  stringify: stringifyNumber
};
var intHex2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^[-+]?0x[0-9a-fA-F_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 2, 16, opt),
  stringify: (node) => intStringify2(node, 16, "0x")
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/set.js
var YAMLSet = class _YAMLSet extends YAMLMap {
  constructor(schema4) {
    super(schema4);
    this.tag = _YAMLSet.tag;
  }
  add(key) {
    let pair;
    if (isPair(key))
      pair = key;
    else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
      pair = new Pair(key.key, null);
    else
      pair = new Pair(key, null);
    const prev = findPair(this.items, pair.key);
    if (!prev)
      this.items.push(pair);
  }
  /**
   * If `keepPair` is `true`, returns the Pair matching `key`.
   * Otherwise, returns the value of that Pair's key.
   */
  get(key, keepPair) {
    const pair = findPair(this.items, key);
    return !keepPair && isPair(pair) ? isScalar(pair.key) ? pair.key.value : pair.key : pair;
  }
  set(key, value) {
    if (typeof value !== "boolean")
      throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
    const prev = findPair(this.items, key);
    if (prev && !value) {
      this.items.splice(this.items.indexOf(prev), 1);
    } else if (!prev && value) {
      this.items.push(new Pair(key));
    }
  }
  toJSON(_, ctx) {
    return super.toJSON(_, ctx, Set);
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    if (this.hasAllNullValues(true))
      return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
    else
      throw new Error("Set items must all have null values");
  }
  static from(schema4, iterable, ctx) {
    const { replacer } = ctx;
    const set2 = new this(schema4);
    if (iterable && Symbol.iterator in Object(iterable))
      for (let value of iterable) {
        if (typeof replacer === "function")
          value = replacer.call(iterable, value, value);
        set2.items.push(createPair(value, null, ctx));
      }
    return set2;
  }
};
YAMLSet.tag = "tag:yaml.org,2002:set";
var set = {
  collection: "map",
  identify: (value) => value instanceof Set,
  nodeClass: YAMLSet,
  default: false,
  tag: "tag:yaml.org,2002:set",
  createNode: (schema4, iterable, ctx) => YAMLSet.from(schema4, iterable, ctx),
  resolve(map2, onError) {
    if (isMap(map2)) {
      if (map2.hasAllNullValues(true))
        return Object.assign(new YAMLSet(), map2);
      else
        onError("Set items must all have null values");
    } else
      onError("Expected a mapping for this tag");
    return map2;
  }
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/timestamp.js
function parseSexagesimal(str, asBigInt) {
  const sign = str[0];
  const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
  const num = (n) => asBigInt ? BigInt(n) : Number(n);
  const res = parts.replace(/_/g, "").split(":").reduce((res2, p) => res2 * num(60) + num(p), num(0));
  return sign === "-" ? num(-1) * res : res;
}
function stringifySexagesimal(node) {
  let { value } = node;
  let num = (n) => n;
  if (typeof value === "bigint")
    num = (n) => BigInt(n);
  else if (isNaN(value) || !isFinite(value))
    return stringifyNumber(node);
  let sign = "";
  if (value < 0) {
    sign = "-";
    value *= num(-1);
  }
  const _60 = num(60);
  const parts = [value % _60];
  if (value < 60) {
    parts.unshift(0);
  } else {
    value = (value - parts[0]) / _60;
    parts.unshift(value % _60);
    if (value >= 60) {
      value = (value - parts[0]) / _60;
      parts.unshift(value);
    }
  }
  return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
}
var intTime = {
  identify: (value) => typeof value === "bigint" || Number.isInteger(value),
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
  resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
  stringify: stringifySexagesimal
};
var floatTime = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
  resolve: (str) => parseSexagesimal(str, false),
  stringify: stringifySexagesimal
};
var timestamp = {
  identify: (value) => value instanceof Date,
  default: true,
  tag: "tag:yaml.org,2002:timestamp",
  // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
  // may be omitted altogether, resulting in a date format. In such a case, the time part is
  // assumed to be 00:00:00Z (start of day, UTC).
  test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
  resolve(str) {
    const match = str.match(timestamp.test);
    if (!match)
      throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
    const [, year, month, day, hour, minute, second] = match.map(Number);
    const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
    let date2 = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
    const tz = match[8];
    if (tz && tz !== "Z") {
      let d = parseSexagesimal(tz, false);
      if (Math.abs(d) < 30)
        d *= 60;
      date2 -= 6e4 * d;
    }
    return new Date(date2);
  },
  stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/schema.js
var schema3 = [
  map,
  seq,
  string2,
  nullTag,
  trueTag,
  falseTag,
  intBin,
  intOct2,
  int2,
  intHex2,
  floatNaN2,
  floatExp2,
  float2,
  binary,
  merge,
  omap,
  pairs,
  set,
  intTime,
  floatTime,
  timestamp
];

// node_modules/yaml/browser/dist/schema/tags.js
var schemas = /* @__PURE__ */ new Map([
  ["core", schema],
  ["failsafe", [map, seq, string2]],
  ["json", schema2],
  ["yaml11", schema3],
  ["yaml-1.1", schema3]
]);
var tagsByName = {
  binary,
  bool: boolTag,
  float,
  floatExp,
  floatNaN,
  floatTime,
  int,
  intHex,
  intOct,
  intTime,
  map,
  merge,
  null: nullTag,
  omap,
  pairs,
  seq,
  set,
  timestamp
};
var coreKnownTags = {
  "tag:yaml.org,2002:binary": binary,
  "tag:yaml.org,2002:merge": merge,
  "tag:yaml.org,2002:omap": omap,
  "tag:yaml.org,2002:pairs": pairs,
  "tag:yaml.org,2002:set": set,
  "tag:yaml.org,2002:timestamp": timestamp
};
function getTags(customTags, schemaName, addMergeTag) {
  const schemaTags = schemas.get(schemaName);
  if (schemaTags && !customTags) {
    return addMergeTag && !schemaTags.includes(merge) ? schemaTags.concat(merge) : schemaTags.slice();
  }
  let tags = schemaTags;
  if (!tags) {
    if (Array.isArray(customTags))
      tags = [];
    else {
      const keys = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
    }
  }
  if (Array.isArray(customTags)) {
    for (const tag of customTags)
      tags = tags.concat(tag);
  } else if (typeof customTags === "function") {
    tags = customTags(tags.slice());
  }
  if (addMergeTag)
    tags = tags.concat(merge);
  return tags.reduce((tags2, tag) => {
    const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
    if (!tagObj) {
      const tagName = JSON.stringify(tag);
      const keys = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
    }
    if (!tags2.includes(tagObj))
      tags2.push(tagObj);
    return tags2;
  }, []);
}

// node_modules/yaml/browser/dist/schema/Schema.js
var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
var Schema = class _Schema {
  constructor({ compat, customTags, merge: merge2, resolveKnownTags, schema: schema4, sortMapEntries, toStringDefaults }) {
    this.compat = Array.isArray(compat) ? getTags(compat, "compat") : compat ? getTags(null, compat) : null;
    this.name = typeof schema4 === "string" && schema4 || "core";
    this.knownTags = resolveKnownTags ? coreKnownTags : {};
    this.tags = getTags(customTags, this.name, merge2);
    this.toStringOptions = toStringDefaults ?? null;
    Object.defineProperty(this, MAP, { value: map });
    Object.defineProperty(this, SCALAR, { value: string2 });
    Object.defineProperty(this, SEQ, { value: seq });
    this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
  }
  clone() {
    const copy = Object.create(_Schema.prototype, Object.getOwnPropertyDescriptors(this));
    copy.tags = this.tags.slice();
    return copy;
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyDocument.js
function stringifyDocument(doc, options) {
  const lines2 = [];
  let hasDirectives = options.directives === true;
  if (options.directives !== false && doc.directives) {
    const dir = doc.directives.toString(doc);
    if (dir) {
      lines2.push(dir);
      hasDirectives = true;
    } else if (doc.directives.docStart)
      hasDirectives = true;
  }
  if (hasDirectives)
    lines2.push("---");
  const ctx = createStringifyContext(doc, options);
  const { commentString } = ctx.options;
  if (doc.commentBefore) {
    if (lines2.length !== 1)
      lines2.unshift("");
    const cs = commentString(doc.commentBefore);
    lines2.unshift(indentComment(cs, ""));
  }
  let chompKeep = false;
  let contentComment = null;
  if (doc.contents) {
    if (isNode(doc.contents)) {
      if (doc.contents.spaceBefore && hasDirectives)
        lines2.push("");
      if (doc.contents.commentBefore) {
        const cs = commentString(doc.contents.commentBefore);
        lines2.push(indentComment(cs, ""));
      }
      ctx.forceBlockIndent = !!doc.comment;
      contentComment = doc.contents.comment;
    }
    const onChompKeep = contentComment ? void 0 : () => chompKeep = true;
    let body = stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
    if (contentComment)
      body += lineComment(body, "", commentString(contentComment));
    if ((body[0] === "|" || body[0] === ">") && lines2[lines2.length - 1] === "---") {
      lines2[lines2.length - 1] = `--- ${body}`;
    } else
      lines2.push(body);
  } else {
    lines2.push(stringify(doc.contents, ctx));
  }
  if (doc.directives?.docEnd) {
    if (doc.comment) {
      const cs = commentString(doc.comment);
      if (cs.includes("\n")) {
        lines2.push("...");
        lines2.push(indentComment(cs, ""));
      } else {
        lines2.push(`... ${cs}`);
      }
    } else {
      lines2.push("...");
    }
  } else {
    let dc = doc.comment;
    if (dc && chompKeep)
      dc = dc.replace(/^\n+/, "");
    if (dc) {
      if ((!chompKeep || contentComment) && lines2[lines2.length - 1] !== "")
        lines2.push("");
      lines2.push(indentComment(commentString(dc), ""));
    }
  }
  return lines2.join("\n") + "\n";
}

// node_modules/yaml/browser/dist/doc/Document.js
var Document = class _Document {
  constructor(value, replacer, options) {
    this.commentBefore = null;
    this.comment = null;
    this.errors = [];
    this.warnings = [];
    Object.defineProperty(this, NODE_TYPE, { value: DOC });
    let _replacer = null;
    if (typeof replacer === "function" || Array.isArray(replacer)) {
      _replacer = replacer;
    } else if (options === void 0 && replacer) {
      options = replacer;
      replacer = void 0;
    }
    const opt = Object.assign({
      intAsBigInt: false,
      keepSourceTokens: false,
      logLevel: "warn",
      prettyErrors: true,
      strict: true,
      stringKeys: false,
      uniqueKeys: true,
      version: "1.2"
    }, options);
    this.options = opt;
    let { version } = opt;
    if (options?._directives) {
      this.directives = options._directives.atDocument();
      if (this.directives.yaml.explicit)
        version = this.directives.yaml.version;
    } else
      this.directives = new Directives({ version });
    this.setSchema(version, options);
    this.contents = value === void 0 ? null : this.createNode(value, _replacer, options);
  }
  /**
   * Create a deep copy of this Document and its contents.
   *
   * Custom Node values that inherit from `Object` still refer to their original instances.
   */
  clone() {
    const copy = Object.create(_Document.prototype, {
      [NODE_TYPE]: { value: DOC }
    });
    copy.commentBefore = this.commentBefore;
    copy.comment = this.comment;
    copy.errors = this.errors.slice();
    copy.warnings = this.warnings.slice();
    copy.options = Object.assign({}, this.options);
    if (this.directives)
      copy.directives = this.directives.clone();
    copy.schema = this.schema.clone();
    copy.contents = isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  /** Adds a value to the document. */
  add(value) {
    if (assertCollection(this.contents))
      this.contents.add(value);
  }
  /** Adds a value to the document. */
  addIn(path, value) {
    if (assertCollection(this.contents))
      this.contents.addIn(path, value);
  }
  /**
   * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
   *
   * If `node` already has an anchor, `name` is ignored.
   * Otherwise, the `node.anchor` value will be set to `name`,
   * or if an anchor with that name is already present in the document,
   * `name` will be used as a prefix for a new unique anchor.
   * If `name` is undefined, the generated anchor will use 'a' as a prefix.
   */
  createAlias(node, name) {
    if (!node.anchor) {
      const prev = anchorNames(this);
      node.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      !name || prev.has(name) ? findNewAnchor(name || "a", prev) : name;
    }
    return new Alias(node.anchor);
  }
  createNode(value, replacer, options) {
    let _replacer = void 0;
    if (typeof replacer === "function") {
      value = replacer.call({ "": value }, "", value);
      _replacer = replacer;
    } else if (Array.isArray(replacer)) {
      const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
      const asStr = replacer.filter(keyToStr).map(String);
      if (asStr.length > 0)
        replacer = replacer.concat(asStr);
      _replacer = replacer;
    } else if (options === void 0 && replacer) {
      options = replacer;
      replacer = void 0;
    }
    const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
    const { onAnchor, setAnchors, sourceObjects } = createNodeAnchors(
      this,
      // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      anchorPrefix || "a"
    );
    const ctx = {
      aliasDuplicateObjects: aliasDuplicateObjects ?? true,
      keepUndefined: keepUndefined ?? false,
      onAnchor,
      onTagObj,
      replacer: _replacer,
      schema: this.schema,
      sourceObjects
    };
    const node = createNode(value, tag, ctx);
    if (flow && isCollection(node))
      node.flow = true;
    setAnchors();
    return node;
  }
  /**
   * Convert a key and a value into a `Pair` using the current schema,
   * recursively wrapping all values as `Scalar` or `Collection` nodes.
   */
  createPair(key, value, options = {}) {
    const k = this.createNode(key, null, options);
    const v = this.createNode(value, null, options);
    return new Pair(k, v);
  }
  /**
   * Removes a value from the document.
   * @returns `true` if the item was found and removed.
   */
  delete(key) {
    return assertCollection(this.contents) ? this.contents.delete(key) : false;
  }
  /**
   * Removes a value from the document.
   * @returns `true` if the item was found and removed.
   */
  deleteIn(path) {
    if (isEmptyPath(path)) {
      if (this.contents == null)
        return false;
      this.contents = null;
      return true;
    }
    return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
  }
  /**
   * Returns item at `key`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  get(key, keepScalar) {
    return isCollection(this.contents) ? this.contents.get(key, keepScalar) : void 0;
  }
  /**
   * Returns item at `path`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  getIn(path, keepScalar) {
    if (isEmptyPath(path))
      return !keepScalar && isScalar(this.contents) ? this.contents.value : this.contents;
    return isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : void 0;
  }
  /**
   * Checks if the document includes a value with the key `key`.
   */
  has(key) {
    return isCollection(this.contents) ? this.contents.has(key) : false;
  }
  /**
   * Checks if the document includes a value at `path`.
   */
  hasIn(path) {
    if (isEmptyPath(path))
      return this.contents !== void 0;
    return isCollection(this.contents) ? this.contents.hasIn(path) : false;
  }
  /**
   * Sets a value in this document. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  set(key, value) {
    if (this.contents == null) {
      this.contents = collectionFromPath(this.schema, [key], value);
    } else if (assertCollection(this.contents)) {
      this.contents.set(key, value);
    }
  }
  /**
   * Sets a value in this document. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  setIn(path, value) {
    if (isEmptyPath(path)) {
      this.contents = value;
    } else if (this.contents == null) {
      this.contents = collectionFromPath(this.schema, Array.from(path), value);
    } else if (assertCollection(this.contents)) {
      this.contents.setIn(path, value);
    }
  }
  /**
   * Change the YAML version and schema used by the document.
   * A `null` version disables support for directives, explicit tags, anchors, and aliases.
   * It also requires the `schema` option to be given as a `Schema` instance value.
   *
   * Overrides all previously set schema options.
   */
  setSchema(version, options = {}) {
    if (typeof version === "number")
      version = String(version);
    let opt;
    switch (version) {
      case "1.1":
        if (this.directives)
          this.directives.yaml.version = "1.1";
        else
          this.directives = new Directives({ version: "1.1" });
        opt = { resolveKnownTags: false, schema: "yaml-1.1" };
        break;
      case "1.2":
      case "next":
        if (this.directives)
          this.directives.yaml.version = version;
        else
          this.directives = new Directives({ version });
        opt = { resolveKnownTags: true, schema: "core" };
        break;
      case null:
        if (this.directives)
          delete this.directives;
        opt = null;
        break;
      default: {
        const sv = JSON.stringify(version);
        throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
      }
    }
    if (options.schema instanceof Object)
      this.schema = options.schema;
    else if (opt)
      this.schema = new Schema(Object.assign(opt, options));
    else
      throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
  }
  // json & jsonArg are only used from toJSON()
  toJS({ json: json3, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
    const ctx = {
      anchors: /* @__PURE__ */ new Map(),
      doc: this,
      keep: !json3,
      mapAsMap: mapAsMap === true,
      mapKeyWarned: false,
      maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
    };
    const res = toJS(this.contents, jsonArg ?? "", ctx);
    if (typeof onAnchor === "function")
      for (const { count: count2, res: res2 } of ctx.anchors.values())
        onAnchor(res2, count2);
    return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
  }
  /**
   * A JSON representation of the document `contents`.
   *
   * @param jsonArg Used by `JSON.stringify` to indicate the array index or
   *   property name.
   */
  toJSON(jsonArg, onAnchor) {
    return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
  }
  /** A YAML representation of the document. */
  toString(options = {}) {
    if (this.errors.length > 0)
      throw new Error("Document with errors cannot be stringified");
    if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
      const s = JSON.stringify(options.indent);
      throw new Error(`"indent" option must be a positive integer, not ${s}`);
    }
    return stringifyDocument(this, options);
  }
};
function assertCollection(contents) {
  if (isCollection(contents))
    return true;
  throw new Error("Expected a YAML collection as document contents");
}

// node_modules/yaml/browser/dist/errors.js
var YAMLError = class extends Error {
  constructor(name, pos, code, message) {
    super();
    this.name = name;
    this.code = code;
    this.message = message;
    this.pos = pos;
  }
};
var YAMLParseError = class extends YAMLError {
  constructor(pos, code, message) {
    super("YAMLParseError", pos, code, message);
  }
};
var YAMLWarning = class extends YAMLError {
  constructor(pos, code, message) {
    super("YAMLWarning", pos, code, message);
  }
};
var prettifyError = (src, lc) => (error) => {
  if (error.pos[0] === -1)
    return;
  error.linePos = error.pos.map((pos) => lc.linePos(pos));
  const { line, col } = error.linePos[0];
  error.message += ` at line ${line}, column ${col}`;
  let ci = col - 1;
  let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
  if (ci >= 60 && lineStr.length > 80) {
    const trimStart = Math.min(ci - 39, lineStr.length - 79);
    lineStr = "\u2026" + lineStr.substring(trimStart);
    ci -= trimStart - 1;
  }
  if (lineStr.length > 80)
    lineStr = lineStr.substring(0, 79) + "\u2026";
  if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
    let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
    if (prev.length > 80)
      prev = prev.substring(0, 79) + "\u2026\n";
    lineStr = prev + lineStr;
  }
  if (/[^ ]/.test(lineStr)) {
    let count2 = 1;
    const end = error.linePos[1];
    if (end?.line === line && end.col > col) {
      count2 = Math.max(1, Math.min(end.col - col, 80 - ci));
    }
    const pointer = " ".repeat(ci) + "^".repeat(count2);
    error.message += `:

${lineStr}
${pointer}
`;
  }
};

// node_modules/yaml/browser/dist/compose/resolve-props.js
function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
  let spaceBefore = false;
  let atNewline = startOnNewline;
  let hasSpace = startOnNewline;
  let comment = "";
  let commentSep = "";
  let hasNewline = false;
  let reqSpace = false;
  let tab = null;
  let anchor = null;
  let tag = null;
  let newlineAfterProp = null;
  let comma = null;
  let found = null;
  let start = null;
  for (const token of tokens) {
    if (reqSpace) {
      if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
        onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      reqSpace = false;
    }
    if (tab) {
      if (atNewline && token.type !== "comment" && token.type !== "newline") {
        onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      }
      tab = null;
    }
    switch (token.type) {
      case "space":
        if (!flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	")) {
          tab = token;
        }
        hasSpace = true;
        break;
      case "comment": {
        if (!hasSpace)
          onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const cb = token.source.substring(1) || " ";
        if (!comment)
          comment = cb;
        else
          comment += commentSep + cb;
        commentSep = "";
        atNewline = false;
        break;
      }
      case "newline":
        if (atNewline) {
          if (comment)
            comment += token.source;
          else if (!found || indicator !== "seq-item-ind")
            spaceBefore = true;
        } else
          commentSep += token.source;
        atNewline = true;
        hasNewline = true;
        if (anchor || tag)
          newlineAfterProp = token;
        hasSpace = true;
        break;
      case "anchor":
        if (anchor)
          onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
        if (token.source.endsWith(":"))
          onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
        anchor = token;
        start ?? (start = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      case "tag": {
        if (tag)
          onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
        tag = token;
        start ?? (start = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      }
      case indicator:
        if (anchor || tag)
          onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
        if (found)
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
        found = token;
        atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
        hasSpace = false;
        break;
      case "comma":
        if (flow) {
          if (comma)
            onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
          comma = token;
          atNewline = false;
          hasSpace = false;
          break;
        }
      // else fallthrough
      default:
        onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
        atNewline = false;
        hasSpace = false;
    }
  }
  const last = tokens[tokens.length - 1];
  const end = last ? last.offset + last.source.length : offset;
  if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
    onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
  }
  if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
    onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
  return {
    comma,
    found,
    spaceBefore,
    comment,
    hasNewline,
    anchor,
    tag,
    newlineAfterProp,
    end,
    start: start ?? end
  };
}

// node_modules/yaml/browser/dist/compose/util-contains-newline.js
function containsNewline(key) {
  if (!key)
    return null;
  switch (key.type) {
    case "alias":
    case "scalar":
    case "double-quoted-scalar":
    case "single-quoted-scalar":
      if (key.source.includes("\n"))
        return true;
      if (key.end) {
        for (const st of key.end)
          if (st.type === "newline")
            return true;
      }
      return false;
    case "flow-collection":
      for (const it of key.items) {
        for (const st of it.start)
          if (st.type === "newline")
            return true;
        if (it.sep) {
          for (const st of it.sep)
            if (st.type === "newline")
              return true;
        }
        if (containsNewline(it.key) || containsNewline(it.value))
          return true;
      }
      return false;
    default:
      return true;
  }
}

// node_modules/yaml/browser/dist/compose/util-flow-indent-check.js
function flowIndentCheck(indent, fc, onError) {
  if (fc?.type === "flow-collection") {
    const end = fc.end[0];
    if (end.indent === indent && (end.source === "]" || end.source === "}") && containsNewline(fc)) {
      const msg = "Flow end indicator should be more indented than parent";
      onError(end, "BAD_INDENT", msg, true);
    }
  }
}

// node_modules/yaml/browser/dist/compose/util-map-includes.js
function mapIncludes(ctx, items, search) {
  const { uniqueKeys } = ctx.options;
  if (uniqueKeys === false)
    return false;
  const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || isScalar(a) && isScalar(b) && a.value === b.value;
  return items.some((pair) => isEqual(pair.key, search));
}

// node_modules/yaml/browser/dist/compose/resolve-block-map.js
var startColMsg = "All mapping items must start at the same column";
function resolveBlockMap({ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 }, ctx, bm, onError, tag) {
  const NodeClass = tag?.nodeClass ?? YAMLMap;
  const map2 = new NodeClass(ctx.schema);
  if (ctx.atRoot)
    ctx.atRoot = false;
  let offset = bm.offset;
  let commentEnd = null;
  for (const collItem of bm.items) {
    const { start, key, sep, value } = collItem;
    const keyProps = resolveProps(start, {
      indicator: "explicit-key-ind",
      next: key ?? sep?.[0],
      offset,
      onError,
      parentIndent: bm.indent,
      startOnNewline: true
    });
    const implicitKey = !keyProps.found;
    if (implicitKey) {
      if (key) {
        if (key.type === "block-seq")
          onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
        else if ("indent" in key && key.indent !== bm.indent)
          onError(offset, "BAD_INDENT", startColMsg);
      }
      if (!keyProps.anchor && !keyProps.tag && !sep) {
        commentEnd = keyProps.end;
        if (keyProps.comment) {
          if (map2.comment)
            map2.comment += "\n" + keyProps.comment;
          else
            map2.comment = keyProps.comment;
        }
        continue;
      }
      if (keyProps.newlineAfterProp || containsNewline(key)) {
        onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      }
    } else if (keyProps.found?.indent !== bm.indent) {
      onError(offset, "BAD_INDENT", startColMsg);
    }
    ctx.atKey = true;
    const keyStart = keyProps.end;
    const keyNode = key ? composeNode2(ctx, key, keyProps, onError) : composeEmptyNode2(ctx, keyStart, start, null, keyProps, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bm.indent, key, onError);
    ctx.atKey = false;
    if (mapIncludes(ctx, map2.items, keyNode))
      onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
    const valueProps = resolveProps(sep ?? [], {
      indicator: "map-value-ind",
      next: value,
      offset: keyNode.range[2],
      onError,
      parentIndent: bm.indent,
      startOnNewline: !key || key.type === "block-scalar"
    });
    offset = valueProps.end;
    if (valueProps.found) {
      if (implicitKey) {
        if (value?.type === "block-map" && !valueProps.hasNewline)
          onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
        if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
          onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
      }
      const valueNode = value ? composeNode2(ctx, value, valueProps, onError) : composeEmptyNode2(ctx, offset, sep, null, valueProps, onError);
      if (ctx.schema.compat)
        flowIndentCheck(bm.indent, value, onError);
      offset = valueNode.range[2];
      const pair = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      map2.items.push(pair);
    } else {
      if (implicitKey)
        onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
      if (valueProps.comment) {
        if (keyNode.comment)
          keyNode.comment += "\n" + valueProps.comment;
        else
          keyNode.comment = valueProps.comment;
      }
      const pair = new Pair(keyNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      map2.items.push(pair);
    }
  }
  if (commentEnd && commentEnd < offset)
    onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
  map2.range = [bm.offset, offset, commentEnd ?? offset];
  return map2;
}

// node_modules/yaml/browser/dist/compose/resolve-block-seq.js
function resolveBlockSeq({ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 }, ctx, bs, onError, tag) {
  const NodeClass = tag?.nodeClass ?? YAMLSeq;
  const seq2 = new NodeClass(ctx.schema);
  if (ctx.atRoot)
    ctx.atRoot = false;
  if (ctx.atKey)
    ctx.atKey = false;
  let offset = bs.offset;
  let commentEnd = null;
  for (const { start, value } of bs.items) {
    const props = resolveProps(start, {
      indicator: "seq-item-ind",
      next: value,
      offset,
      onError,
      parentIndent: bs.indent,
      startOnNewline: true
    });
    if (!props.found) {
      if (props.anchor || props.tag || value) {
        if (value?.type === "block-seq")
          onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
        else
          onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
      } else {
        commentEnd = props.end;
        if (props.comment)
          seq2.comment = props.comment;
        continue;
      }
    }
    const node = value ? composeNode2(ctx, value, props, onError) : composeEmptyNode2(ctx, props.end, start, null, props, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bs.indent, value, onError);
    offset = node.range[2];
    seq2.items.push(node);
  }
  seq2.range = [bs.offset, offset, commentEnd ?? offset];
  return seq2;
}

// node_modules/yaml/browser/dist/compose/resolve-end.js
function resolveEnd(end, offset, reqSpace, onError) {
  let comment = "";
  if (end) {
    let hasSpace = false;
    let sep = "";
    for (const token of end) {
      const { source, type } = token;
      switch (type) {
        case "space":
          hasSpace = true;
          break;
        case "comment": {
          if (reqSpace && !hasSpace)
            onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
          const cb = source.substring(1) || " ";
          if (!comment)
            comment = cb;
          else
            comment += sep + cb;
          sep = "";
          break;
        }
        case "newline":
          if (comment)
            sep += source;
          hasSpace = true;
          break;
        default:
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
      }
      offset += source.length;
    }
  }
  return { comment, offset };
}

// node_modules/yaml/browser/dist/compose/resolve-flow-collection.js
var blockMsg = "Block collections are not allowed within flow collections";
var isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
function resolveFlowCollection({ composeNode: composeNode2, composeEmptyNode: composeEmptyNode2 }, ctx, fc, onError, tag) {
  const isMap2 = fc.start.source === "{";
  const fcName = isMap2 ? "flow map" : "flow sequence";
  const NodeClass = tag?.nodeClass ?? (isMap2 ? YAMLMap : YAMLSeq);
  const coll = new NodeClass(ctx.schema);
  coll.flow = true;
  const atRoot = ctx.atRoot;
  if (atRoot)
    ctx.atRoot = false;
  if (ctx.atKey)
    ctx.atKey = false;
  let offset = fc.offset + fc.start.source.length;
  for (let i = 0; i < fc.items.length; ++i) {
    const collItem = fc.items[i];
    const { start, key, sep, value } = collItem;
    const props = resolveProps(start, {
      flow: fcName,
      indicator: "explicit-key-ind",
      next: key ?? sep?.[0],
      offset,
      onError,
      parentIndent: fc.indent,
      startOnNewline: false
    });
    if (!props.found) {
      if (!props.anchor && !props.tag && !sep && !value) {
        if (i === 0 && props.comma)
          onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        else if (i < fc.items.length - 1)
          onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
        if (props.comment) {
          if (coll.comment)
            coll.comment += "\n" + props.comment;
          else
            coll.comment = props.comment;
        }
        offset = props.end;
        continue;
      }
      if (!isMap2 && ctx.options.strict && containsNewline(key))
        onError(
          key,
          // checked by containsNewline()
          "MULTILINE_IMPLICIT_KEY",
          "Implicit keys of flow sequence pairs need to be on a single line"
        );
    }
    if (i === 0) {
      if (props.comma)
        onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
    } else {
      if (!props.comma)
        onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
      if (props.comment) {
        let prevItemComment = "";
        loop: for (const st of start) {
          switch (st.type) {
            case "comma":
            case "space":
              break;
            case "comment":
              prevItemComment = st.source.substring(1);
              break loop;
            default:
              break loop;
          }
        }
        if (prevItemComment) {
          let prev = coll.items[coll.items.length - 1];
          if (isPair(prev))
            prev = prev.value ?? prev.key;
          if (prev.comment)
            prev.comment += "\n" + prevItemComment;
          else
            prev.comment = prevItemComment;
          props.comment = props.comment.substring(prevItemComment.length + 1);
        }
      }
    }
    if (!isMap2 && !sep && !props.found) {
      const valueNode = value ? composeNode2(ctx, value, props, onError) : composeEmptyNode2(ctx, props.end, sep, null, props, onError);
      coll.items.push(valueNode);
      offset = valueNode.range[2];
      if (isBlock(value))
        onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
    } else {
      ctx.atKey = true;
      const keyStart = props.end;
      const keyNode = key ? composeNode2(ctx, key, props, onError) : composeEmptyNode2(ctx, keyStart, start, null, props, onError);
      if (isBlock(key))
        onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
      ctx.atKey = false;
      const valueProps = resolveProps(sep ?? [], {
        flow: fcName,
        indicator: "map-value-ind",
        next: value,
        offset: keyNode.range[2],
        onError,
        parentIndent: fc.indent,
        startOnNewline: false
      });
      if (valueProps.found) {
        if (!isMap2 && !props.found && ctx.options.strict) {
          if (sep)
            for (const st of sep) {
              if (st === valueProps.found)
                break;
              if (st.type === "newline") {
                onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
          if (props.start < valueProps.found.offset - 1024)
            onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
        }
      } else if (value) {
        if ("source" in value && value.source?.[0] === ":")
          onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
        else
          onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
      }
      const valueNode = value ? composeNode2(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode2(ctx, valueProps.end, sep, null, valueProps, onError) : null;
      if (valueNode) {
        if (isBlock(value))
          onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
      } else if (valueProps.comment) {
        if (keyNode.comment)
          keyNode.comment += "\n" + valueProps.comment;
        else
          keyNode.comment = valueProps.comment;
      }
      const pair = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      if (isMap2) {
        const map2 = coll;
        if (mapIncludes(ctx, map2.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        map2.items.push(pair);
      } else {
        const map2 = new YAMLMap(ctx.schema);
        map2.flow = true;
        map2.items.push(pair);
        const endRange = (valueNode ?? keyNode).range;
        map2.range = [keyNode.range[0], endRange[1], endRange[2]];
        coll.items.push(map2);
      }
      offset = valueNode ? valueNode.range[2] : valueProps.end;
    }
  }
  const expectedEnd = isMap2 ? "}" : "]";
  const [ce, ...ee] = fc.end;
  let cePos = offset;
  if (ce?.source === expectedEnd)
    cePos = ce.offset + ce.source.length;
  else {
    const name = fcName[0].toUpperCase() + fcName.substring(1);
    const msg = atRoot ? `${name} must end with a ${expectedEnd}` : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
    onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
    if (ce && ce.source.length !== 1)
      ee.unshift(ce);
  }
  if (ee.length > 0) {
    const end = resolveEnd(ee, cePos, ctx.options.strict, onError);
    if (end.comment) {
      if (coll.comment)
        coll.comment += "\n" + end.comment;
      else
        coll.comment = end.comment;
    }
    coll.range = [fc.offset, cePos, end.offset];
  } else {
    coll.range = [fc.offset, cePos, cePos];
  }
  return coll;
}

// node_modules/yaml/browser/dist/compose/compose-collection.js
function resolveCollection(CN2, ctx, token, onError, tagName, tag) {
  const coll = token.type === "block-map" ? resolveBlockMap(CN2, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq(CN2, ctx, token, onError, tag) : resolveFlowCollection(CN2, ctx, token, onError, tag);
  const Coll = coll.constructor;
  if (tagName === "!" || tagName === Coll.tagName) {
    coll.tag = Coll.tagName;
    return coll;
  }
  if (tagName)
    coll.tag = tagName;
  return coll;
}
function composeCollection(CN2, ctx, token, props, onError) {
  const tagToken = props.tag;
  const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
  if (token.type === "block-seq") {
    const { anchor, newlineAfterProp: nl } = props;
    const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
    if (lastProp && (!nl || nl.offset < lastProp.offset)) {
      const message = "Missing newline after block sequence props";
      onError(lastProp, "MISSING_CHAR", message);
    }
  }
  const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
  if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.tagName && expType === "seq") {
    return resolveCollection(CN2, ctx, token, onError, tagName);
  }
  let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
  if (!tag) {
    const kt = ctx.schema.knownTags[tagName];
    if (kt?.collection === expType) {
      ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
      tag = kt;
    } else {
      if (kt) {
        onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
      } else {
        onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
      }
      return resolveCollection(CN2, ctx, token, onError, tagName);
    }
  }
  const coll = resolveCollection(CN2, ctx, token, onError, tagName, tag);
  const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
  const node = isNode(res) ? res : new Scalar(res);
  node.range = coll.range;
  node.tag = tagName;
  if (tag?.format)
    node.format = tag.format;
  return node;
}

// node_modules/yaml/browser/dist/compose/resolve-block-scalar.js
function resolveBlockScalar(ctx, scalar, onError) {
  const start = scalar.offset;
  const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
  if (!header)
    return { value: "", type: null, comment: "", range: [start, start, start] };
  const type = header.mode === ">" ? Scalar.BLOCK_FOLDED : Scalar.BLOCK_LITERAL;
  const lines2 = scalar.source ? splitLines(scalar.source) : [];
  let chompStart = lines2.length;
  for (let i = lines2.length - 1; i >= 0; --i) {
    const content = lines2[i][1];
    if (content === "" || content === "\r")
      chompStart = i;
    else
      break;
  }
  if (chompStart === 0) {
    const value2 = header.chomp === "+" && lines2.length > 0 ? "\n".repeat(Math.max(1, lines2.length - 1)) : "";
    let end2 = start + header.length;
    if (scalar.source)
      end2 += scalar.source.length;
    return { value: value2, type, comment: header.comment, range: [start, end2, end2] };
  }
  let trimIndent = scalar.indent + header.indent;
  let offset = scalar.offset + header.length;
  let contentStart = 0;
  for (let i = 0; i < chompStart; ++i) {
    const [indent, content] = lines2[i];
    if (content === "" || content === "\r") {
      if (header.indent === 0 && indent.length > trimIndent)
        trimIndent = indent.length;
    } else {
      if (indent.length < trimIndent) {
        const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
        onError(offset + indent.length, "MISSING_CHAR", message);
      }
      if (header.indent === 0)
        trimIndent = indent.length;
      contentStart = i;
      if (trimIndent === 0 && !ctx.atRoot) {
        const message = "Block scalar values in collections must be indented";
        onError(offset, "BAD_INDENT", message);
      }
      break;
    }
    offset += indent.length + content.length + 1;
  }
  for (let i = lines2.length - 1; i >= chompStart; --i) {
    if (lines2[i][0].length > trimIndent)
      chompStart = i + 1;
  }
  let value = "";
  let sep = "";
  let prevMoreIndented = false;
  for (let i = 0; i < contentStart; ++i)
    value += lines2[i][0].slice(trimIndent) + "\n";
  for (let i = contentStart; i < chompStart; ++i) {
    let [indent, content] = lines2[i];
    offset += indent.length + content.length + 1;
    const crlf = content[content.length - 1] === "\r";
    if (crlf)
      content = content.slice(0, -1);
    if (content && indent.length < trimIndent) {
      const src = header.indent ? "explicit indentation indicator" : "first line";
      const message = `Block scalar lines must not be less indented than their ${src}`;
      onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
      indent = "";
    }
    if (type === Scalar.BLOCK_LITERAL) {
      value += sep + indent.slice(trimIndent) + content;
      sep = "\n";
    } else if (indent.length > trimIndent || content[0] === "	") {
      if (sep === " ")
        sep = "\n";
      else if (!prevMoreIndented && sep === "\n")
        sep = "\n\n";
      value += sep + indent.slice(trimIndent) + content;
      sep = "\n";
      prevMoreIndented = true;
    } else if (content === "") {
      if (sep === "\n")
        value += "\n";
      else
        sep = "\n";
    } else {
      value += sep + content;
      sep = " ";
      prevMoreIndented = false;
    }
  }
  switch (header.chomp) {
    case "-":
      break;
    case "+":
      for (let i = chompStart; i < lines2.length; ++i)
        value += "\n" + lines2[i][0].slice(trimIndent);
      if (value[value.length - 1] !== "\n")
        value += "\n";
      break;
    default:
      value += "\n";
  }
  const end = start + header.length + scalar.source.length;
  return { value, type, comment: header.comment, range: [start, end, end] };
}
function parseBlockScalarHeader({ offset, props }, strict, onError) {
  if (props[0].type !== "block-scalar-header") {
    onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
    return null;
  }
  const { source } = props[0];
  const mode = source[0];
  let indent = 0;
  let chomp = "";
  let error = -1;
  for (let i = 1; i < source.length; ++i) {
    const ch = source[i];
    if (!chomp && (ch === "-" || ch === "+"))
      chomp = ch;
    else {
      const n = Number(ch);
      if (!indent && n)
        indent = n;
      else if (error === -1)
        error = offset + i;
    }
  }
  if (error !== -1)
    onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
  let hasSpace = false;
  let comment = "";
  let length = source.length;
  for (let i = 1; i < props.length; ++i) {
    const token = props[i];
    switch (token.type) {
      case "space":
        hasSpace = true;
      // fallthrough
      case "newline":
        length += token.source.length;
        break;
      case "comment":
        if (strict && !hasSpace) {
          const message = "Comments must be separated from other tokens by white space characters";
          onError(token, "MISSING_CHAR", message);
        }
        length += token.source.length;
        comment = token.source.substring(1);
        break;
      case "error":
        onError(token, "UNEXPECTED_TOKEN", token.message);
        length += token.source.length;
        break;
      /* istanbul ignore next should not happen */
      default: {
        const message = `Unexpected token in block scalar header: ${token.type}`;
        onError(token, "UNEXPECTED_TOKEN", message);
        const ts = token.source;
        if (ts && typeof ts === "string")
          length += ts.length;
      }
    }
  }
  return { mode, indent, chomp, comment, length };
}
function splitLines(source) {
  const split = source.split(/\n( *)/);
  const first = split[0];
  const m = first.match(/^( *)/);
  const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
  const lines2 = [line0];
  for (let i = 1; i < split.length; i += 2)
    lines2.push([split[i], split[i + 1]]);
  return lines2;
}

// node_modules/yaml/browser/dist/compose/resolve-flow-scalar.js
function resolveFlowScalar(scalar, strict, onError) {
  const { offset, type, source, end } = scalar;
  let _type;
  let value;
  const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
  switch (type) {
    case "scalar":
      _type = Scalar.PLAIN;
      value = plainValue(source, _onError);
      break;
    case "single-quoted-scalar":
      _type = Scalar.QUOTE_SINGLE;
      value = singleQuotedValue(source, _onError);
      break;
    case "double-quoted-scalar":
      _type = Scalar.QUOTE_DOUBLE;
      value = doubleQuotedValue(source, _onError);
      break;
    /* istanbul ignore next should not happen */
    default:
      onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
      return {
        value: "",
        type: null,
        comment: "",
        range: [offset, offset + source.length, offset + source.length]
      };
  }
  const valueEnd = offset + source.length;
  const re = resolveEnd(end, valueEnd, strict, onError);
  return {
    value,
    type: _type,
    comment: re.comment,
    range: [offset, valueEnd, re.offset]
  };
}
function plainValue(source, onError) {
  let badChar = "";
  switch (source[0]) {
    /* istanbul ignore next should not happen */
    case "	":
      badChar = "a tab character";
      break;
    case ",":
      badChar = "flow indicator character ,";
      break;
    case "%":
      badChar = "directive indicator character %";
      break;
    case "|":
    case ">": {
      badChar = `block scalar indicator ${source[0]}`;
      break;
    }
    case "@":
    case "`": {
      badChar = `reserved character ${source[0]}`;
      break;
    }
  }
  if (badChar)
    onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
  return unfoldLines(source);
}
function singleQuotedValue(source, onError) {
  if (source[source.length - 1] !== "'" || source.length === 1)
    onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
  return unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
}
function unfoldLines(source) {
  const line = /(.*?)\r?\n/sy;
  let match = line.exec(source);
  if (!match)
    return source;
  let trimEnd, trimBoth;
  try {
    trimEnd = new RegExp("(?<![ 	])[ 	]+$");
    trimBoth = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
  } catch {
    trimEnd = /[ \t]+$/;
    trimBoth = /^[ \t]+|[ \t]+$/g;
  }
  let res = match[1].replace(trimEnd, "");
  let sep = " ";
  let pos = line.lastIndex;
  while (match = line.exec(source)) {
    const lm = match[1].replace(trimBoth, "");
    if (lm === "") {
      if (sep === "\n")
        res += sep;
      else
        sep = "\n";
    } else {
      res += sep + lm;
      sep = " ";
    }
    pos = line.lastIndex;
  }
  const last = /[ \t]*(.*)/sy;
  last.lastIndex = pos;
  match = last.exec(source);
  return res + sep + (match?.[1] ?? "");
}
function doubleQuotedValue(source, onError) {
  let res = "";
  for (let i = 1; i < source.length - 1; ++i) {
    const ch = source[i];
    if (ch === "\r" && source[i + 1] === "\n")
      continue;
    if (ch === "\n") {
      const { fold, offset } = foldNewline(source, i);
      res += fold;
      i = offset;
    } else if (ch === "\\") {
      let next = source[++i];
      const cc = escapeCodes[next];
      if (cc)
        res += cc;
      else if (next === "\n") {
        next = source[i + 1];
        while (next === " " || next === "	")
          next = source[++i + 1];
      } else if (next === "\r" && source[i + 1] === "\n") {
        next = source[++i + 1];
        while (next === " " || next === "	")
          next = source[++i + 1];
      } else if (next === "x" || next === "u" || next === "U") {
        const length = next === "x" ? 2 : next === "u" ? 4 : 8;
        res += parseCharCode(source, i + 1, length, onError);
        i += length;
      } else {
        const raw = source.substr(i - 1, 2);
        onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
        res += raw;
      }
    } else if (ch === " " || ch === "	") {
      const wsStart = i;
      let next = source[i + 1];
      while (next === " " || next === "	")
        next = source[++i + 1];
      if (next !== "\n" && !(next === "\r" && source[i + 2] === "\n"))
        res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
    } else {
      res += ch;
    }
  }
  if (source[source.length - 1] !== '"' || source.length === 1)
    onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
  return res;
}
function foldNewline(source, offset) {
  let fold = "";
  let ch = source[offset + 1];
  while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
    if (ch === "\r" && source[offset + 2] !== "\n")
      break;
    if (ch === "\n")
      fold += "\n";
    offset += 1;
    ch = source[offset + 1];
  }
  if (!fold)
    fold = " ";
  return { fold, offset };
}
var escapeCodes = {
  "0": "\0",
  // null character
  a: "\x07",
  // bell character
  b: "\b",
  // backspace
  e: "\x1B",
  // escape character
  f: "\f",
  // form feed
  n: "\n",
  // line feed
  r: "\r",
  // carriage return
  t: "	",
  // horizontal tab
  v: "\v",
  // vertical tab
  N: "\x85",
  // Unicode next line
  _: "\xA0",
  // Unicode non-breaking space
  L: "\u2028",
  // Unicode line separator
  P: "\u2029",
  // Unicode paragraph separator
  " ": " ",
  '"': '"',
  "/": "/",
  "\\": "\\",
  "	": "	"
};
function parseCharCode(source, offset, length, onError) {
  const cc = source.substr(offset, length);
  const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
  const code = ok ? parseInt(cc, 16) : NaN;
  try {
    return String.fromCodePoint(code);
  } catch {
    const raw = source.substr(offset - 2, length + 2);
    onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
    return raw;
  }
}

// node_modules/yaml/browser/dist/compose/compose-scalar.js
function composeScalar(ctx, token, tagToken, onError) {
  const { value, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar(ctx, token, onError) : resolveFlowScalar(token, ctx.options.strict, onError);
  const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
  let tag;
  if (ctx.options.stringKeys && ctx.atKey) {
    tag = ctx.schema[SCALAR];
  } else if (tagName)
    tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
  else if (token.type === "scalar")
    tag = findScalarTagByTest(ctx, value, token, onError);
  else
    tag = ctx.schema[SCALAR];
  let scalar;
  try {
    const res = tag.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
    scalar = isScalar(res) ? res : new Scalar(res);
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
    scalar = new Scalar(value);
  }
  scalar.range = range;
  scalar.source = value;
  if (type)
    scalar.type = type;
  if (tagName)
    scalar.tag = tagName;
  if (tag.format)
    scalar.format = tag.format;
  if (comment)
    scalar.comment = comment;
  return scalar;
}
function findScalarTagByName(schema4, value, tagName, tagToken, onError) {
  if (tagName === "!")
    return schema4[SCALAR];
  const matchWithTest = [];
  for (const tag of schema4.tags) {
    if (!tag.collection && tag.tag === tagName) {
      if (tag.default && tag.test)
        matchWithTest.push(tag);
      else
        return tag;
    }
  }
  for (const tag of matchWithTest)
    if (tag.test?.test(value))
      return tag;
  const kt = schema4.knownTags[tagName];
  if (kt && !kt.collection) {
    schema4.tags.push(Object.assign({}, kt, { default: false, test: void 0 }));
    return kt;
  }
  onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
  return schema4[SCALAR];
}
function findScalarTagByTest({ atKey, directives, schema: schema4 }, value, token, onError) {
  const tag = schema4.tags.find((tag2) => (tag2.default === true || atKey && tag2.default === "key") && tag2.test?.test(value)) || schema4[SCALAR];
  if (schema4.compat) {
    const compat = schema4.compat.find((tag2) => tag2.default && tag2.test?.test(value)) ?? schema4[SCALAR];
    if (tag.tag !== compat.tag) {
      const ts = directives.tagString(tag.tag);
      const cs = directives.tagString(compat.tag);
      const msg = `Value may be parsed as either ${ts} or ${cs}`;
      onError(token, "TAG_RESOLVE_FAILED", msg, true);
    }
  }
  return tag;
}

// node_modules/yaml/browser/dist/compose/util-empty-scalar-position.js
function emptyScalarPosition(offset, before, pos) {
  if (before) {
    pos ?? (pos = before.length);
    for (let i = pos - 1; i >= 0; --i) {
      let st = before[i];
      switch (st.type) {
        case "space":
        case "comment":
        case "newline":
          offset -= st.source.length;
          continue;
      }
      st = before[++i];
      while (st?.type === "space") {
        offset += st.source.length;
        st = before[++i];
      }
      break;
    }
  }
  return offset;
}

// node_modules/yaml/browser/dist/compose/compose-node.js
var CN = { composeNode, composeEmptyNode };
function composeNode(ctx, token, props, onError) {
  const atKey = ctx.atKey;
  const { spaceBefore, comment, anchor, tag } = props;
  let node;
  let isSrcToken = true;
  switch (token.type) {
    case "alias":
      node = composeAlias(ctx, token, onError);
      if (anchor || tag)
        onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
      break;
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "block-scalar":
      node = composeScalar(ctx, token, tag, onError);
      if (anchor)
        node.anchor = anchor.source.substring(1);
      break;
    case "block-map":
    case "block-seq":
    case "flow-collection":
      try {
        node = composeCollection(CN, ctx, token, props, onError);
        if (anchor)
          node.anchor = anchor.source.substring(1);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        onError(token, "RESOURCE_EXHAUSTION", message);
      }
      break;
    default: {
      const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
      onError(token, "UNEXPECTED_TOKEN", message);
      isSrcToken = false;
    }
  }
  node ?? (node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
  if (anchor && node.anchor === "")
    onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  if (atKey && ctx.options.stringKeys && (!isScalar(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) {
    const msg = "With stringKeys, all keys must be strings";
    onError(tag ?? token, "NON_STRING_KEY", msg);
  }
  if (spaceBefore)
    node.spaceBefore = true;
  if (comment) {
    if (token.type === "scalar" && token.source === "")
      node.comment = comment;
    else
      node.commentBefore = comment;
  }
  if (ctx.options.keepSourceTokens && isSrcToken)
    node.srcToken = token;
  return node;
}
function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
  const token = {
    type: "scalar",
    offset: emptyScalarPosition(offset, before, pos),
    indent: -1,
    source: ""
  };
  const node = composeScalar(ctx, token, tag, onError);
  if (anchor) {
    node.anchor = anchor.source.substring(1);
    if (node.anchor === "")
      onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  }
  if (spaceBefore)
    node.spaceBefore = true;
  if (comment) {
    node.comment = comment;
    node.range[2] = end;
  }
  return node;
}
function composeAlias({ options }, { offset, source, end }, onError) {
  const alias = new Alias(source.substring(1));
  if (alias.source === "")
    onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
  if (alias.source.endsWith(":"))
    onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
  const valueEnd = offset + source.length;
  const re = resolveEnd(end, valueEnd, options.strict, onError);
  alias.range = [offset, valueEnd, re.offset];
  if (re.comment)
    alias.comment = re.comment;
  return alias;
}

// node_modules/yaml/browser/dist/compose/compose-doc.js
function composeDoc(options, directives, { offset, start, value, end }, onError) {
  const opts = Object.assign({ _directives: directives }, options);
  const doc = new Document(void 0, opts);
  const ctx = {
    atKey: false,
    atRoot: true,
    directives: doc.directives,
    options: doc.options,
    schema: doc.schema
  };
  const props = resolveProps(start, {
    indicator: "doc-start",
    next: value ?? end?.[0],
    offset,
    onError,
    parentIndent: 0,
    startOnNewline: true
  });
  if (props.found) {
    doc.directives.docStart = true;
    if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
      onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
  }
  doc.contents = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
  const contentEnd = doc.contents.range[2];
  const re = resolveEnd(end, contentEnd, false, onError);
  if (re.comment)
    doc.comment = re.comment;
  doc.range = [offset, contentEnd, re.offset];
  return doc;
}

// node_modules/yaml/browser/dist/compose/composer.js
function getErrorPos(src) {
  if (typeof src === "number")
    return [src, src + 1];
  if (Array.isArray(src))
    return src.length === 2 ? src : [src[0], src[1]];
  const { offset, source } = src;
  return [offset, offset + (typeof source === "string" ? source.length : 1)];
}
function parsePrelude(prelude) {
  let comment = "";
  let atComment = false;
  let afterEmptyLine = false;
  for (let i = 0; i < prelude.length; ++i) {
    const source = prelude[i];
    switch (source[0]) {
      case "#":
        comment += (comment === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
        atComment = true;
        afterEmptyLine = false;
        break;
      case "%":
        if (prelude[i + 1]?.[0] !== "#")
          i += 1;
        atComment = false;
        break;
      default:
        if (!atComment)
          afterEmptyLine = true;
        atComment = false;
    }
  }
  return { comment, afterEmptyLine };
}
var Composer = class {
  constructor(options = {}) {
    this.doc = null;
    this.atDirectives = false;
    this.prelude = [];
    this.errors = [];
    this.warnings = [];
    this.onError = (source, code, message, warning) => {
      const pos = getErrorPos(source);
      if (warning)
        this.warnings.push(new YAMLWarning(pos, code, message));
      else
        this.errors.push(new YAMLParseError(pos, code, message));
    };
    this.directives = new Directives({ version: options.version || "1.2" });
    this.options = options;
  }
  decorate(doc, afterDoc) {
    const { comment, afterEmptyLine } = parsePrelude(this.prelude);
    if (comment) {
      const dc = doc.contents;
      if (afterDoc) {
        doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
      } else if (afterEmptyLine || doc.directives.docStart || !dc) {
        doc.commentBefore = comment;
      } else if (isCollection(dc) && !dc.flow && dc.items.length > 0) {
        let it = dc.items[0];
        if (isPair(it))
          it = it.key;
        const cb = it.commentBefore;
        it.commentBefore = cb ? `${comment}
${cb}` : comment;
      } else {
        const cb = dc.commentBefore;
        dc.commentBefore = cb ? `${comment}
${cb}` : comment;
      }
    }
    if (afterDoc) {
      for (let i = 0; i < this.errors.length; ++i)
        doc.errors.push(this.errors[i]);
      for (let i = 0; i < this.warnings.length; ++i)
        doc.warnings.push(this.warnings[i]);
    } else {
      doc.errors = this.errors;
      doc.warnings = this.warnings;
    }
    this.prelude = [];
    this.errors = [];
    this.warnings = [];
  }
  /**
   * Current stream status information.
   *
   * Mostly useful at the end of input for an empty stream.
   */
  streamInfo() {
    return {
      comment: parsePrelude(this.prelude).comment,
      directives: this.directives,
      errors: this.errors,
      warnings: this.warnings
    };
  }
  /**
   * Compose tokens into documents.
   *
   * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
   * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
   */
  *compose(tokens, forceDoc = false, endOffset = -1) {
    for (const token of tokens)
      yield* this.next(token);
    yield* this.end(forceDoc, endOffset);
  }
  /** Advance the composer by one CST token. */
  *next(token) {
    switch (token.type) {
      case "directive":
        this.directives.add(token.source, (offset, message, warning) => {
          const pos = getErrorPos(token);
          pos[0] += offset;
          this.onError(pos, "BAD_DIRECTIVE", message, warning);
        });
        this.prelude.push(token.source);
        this.atDirectives = true;
        break;
      case "document": {
        const doc = composeDoc(this.options, this.directives, token, this.onError);
        if (this.atDirectives && !doc.directives.docStart)
          this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
        this.decorate(doc, false);
        if (this.doc)
          yield this.doc;
        this.doc = doc;
        this.atDirectives = false;
        break;
      }
      case "byte-order-mark":
      case "space":
        break;
      case "comment":
      case "newline":
        this.prelude.push(token.source);
        break;
      case "error": {
        const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
        const error = new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
        if (this.atDirectives || !this.doc)
          this.errors.push(error);
        else
          this.doc.errors.push(error);
        break;
      }
      case "doc-end": {
        if (!this.doc) {
          const msg = "Unexpected doc-end without preceding document";
          this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
          break;
        }
        this.doc.directives.docEnd = true;
        const end = resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
        this.decorate(this.doc, true);
        if (end.comment) {
          const dc = this.doc.comment;
          this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
        }
        this.doc.range[2] = end.offset;
        break;
      }
      default:
        this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
    }
  }
  /**
   * Call at end of input to yield any remaining document.
   *
   * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
   * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
   */
  *end(forceDoc = false, endOffset = -1) {
    if (this.doc) {
      this.decorate(this.doc, true);
      yield this.doc;
      this.doc = null;
    } else if (forceDoc) {
      const opts = Object.assign({ _directives: this.directives }, this.options);
      const doc = new Document(void 0, opts);
      if (this.atDirectives)
        this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
      doc.range = [0, endOffset, endOffset];
      this.decorate(doc, false);
      yield doc;
    }
  }
};

// node_modules/yaml/browser/dist/parse/cst-visit.js
var BREAK2 = Symbol("break visit");
var SKIP2 = Symbol("skip children");
var REMOVE2 = Symbol("remove item");
function visit2(cst, visitor) {
  if ("type" in cst && cst.type === "document")
    cst = { start: cst.start, value: cst.value };
  _visit(Object.freeze([]), cst, visitor);
}
visit2.BREAK = BREAK2;
visit2.SKIP = SKIP2;
visit2.REMOVE = REMOVE2;
visit2.itemAtPath = (cst, path) => {
  let item = cst;
  for (const [field, index] of path) {
    const tok = item?.[field];
    if (tok && "items" in tok) {
      item = tok.items[index];
    } else
      return void 0;
  }
  return item;
};
visit2.parentCollection = (cst, path) => {
  const parent = visit2.itemAtPath(cst, path.slice(0, -1));
  const field = path[path.length - 1][0];
  const coll = parent?.[field];
  if (coll && "items" in coll)
    return coll;
  throw new Error("Parent collection not found");
};
function _visit(path, item, visitor) {
  let ctrl = visitor(item, path);
  if (typeof ctrl === "symbol")
    return ctrl;
  for (const field of ["key", "value"]) {
    const token = item[field];
    if (token && "items" in token) {
      for (let i = 0; i < token.items.length; ++i) {
        const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK2)
          return BREAK2;
        else if (ci === REMOVE2) {
          token.items.splice(i, 1);
          i -= 1;
        }
      }
      if (typeof ctrl === "function" && field === "key")
        ctrl = ctrl(item, path);
    }
  }
  return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
}

// node_modules/yaml/browser/dist/parse/cst.js
var BOM = "\uFEFF";
var DOCUMENT = "";
var FLOW_END = "";
var SCALAR2 = "";
function tokenType(source) {
  switch (source) {
    case BOM:
      return "byte-order-mark";
    case DOCUMENT:
      return "doc-mode";
    case FLOW_END:
      return "flow-error-end";
    case SCALAR2:
      return "scalar";
    case "---":
      return "doc-start";
    case "...":
      return "doc-end";
    case "":
    case "\n":
    case "\r\n":
      return "newline";
    case "-":
      return "seq-item-ind";
    case "?":
      return "explicit-key-ind";
    case ":":
      return "map-value-ind";
    case "{":
      return "flow-map-start";
    case "}":
      return "flow-map-end";
    case "[":
      return "flow-seq-start";
    case "]":
      return "flow-seq-end";
    case ",":
      return "comma";
  }
  switch (source[0]) {
    case " ":
    case "	":
      return "space";
    case "#":
      return "comment";
    case "%":
      return "directive-line";
    case "*":
      return "alias";
    case "&":
      return "anchor";
    case "!":
      return "tag";
    case "'":
      return "single-quoted-scalar";
    case '"':
      return "double-quoted-scalar";
    case "|":
    case ">":
      return "block-scalar-header";
  }
  return null;
}

// node_modules/yaml/browser/dist/parse/lexer.js
function isEmpty(ch) {
  switch (ch) {
    case void 0:
    case " ":
    case "\n":
    case "\r":
    case "	":
      return true;
    default:
      return false;
  }
}
var hexDigits = new Set("0123456789ABCDEFabcdef");
var tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
var flowIndicatorChars = new Set(",[]{}");
var invalidAnchorChars = new Set(" ,[]{}\n\r	");
var isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
var Lexer = class {
  constructor() {
    this.atEnd = false;
    this.blockScalarIndent = -1;
    this.blockScalarKeep = false;
    this.buffer = "";
    this.flowKey = false;
    this.flowLevel = 0;
    this.indentNext = 0;
    this.indentValue = 0;
    this.lineEndPos = null;
    this.next = null;
    this.pos = 0;
  }
  /**
   * Generate YAML tokens from the `source` string. If `incomplete`,
   * a part of the last line may be left as a buffer for the next call.
   *
   * @returns A generator of lexical tokens
   */
  *lex(source, incomplete = false) {
    if (source) {
      if (typeof source !== "string")
        throw TypeError("source is not a string");
      this.buffer = this.buffer ? this.buffer + source : source;
      this.lineEndPos = null;
    }
    this.atEnd = !incomplete;
    let next = this.next ?? "stream";
    while (next && (incomplete || this.hasChars(1)))
      next = yield* this.parseNext(next);
  }
  atLineEnd() {
    let i = this.pos;
    let ch = this.buffer[i];
    while (ch === " " || ch === "	")
      ch = this.buffer[++i];
    if (!ch || ch === "#" || ch === "\n")
      return true;
    if (ch === "\r")
      return this.buffer[i + 1] === "\n";
    return false;
  }
  charAt(n) {
    return this.buffer[this.pos + n];
  }
  continueScalar(offset) {
    let ch = this.buffer[offset];
    if (this.indentNext > 0) {
      let indent = 0;
      while (ch === " ")
        ch = this.buffer[++indent + offset];
      if (ch === "\r") {
        const next = this.buffer[indent + offset + 1];
        if (next === "\n" || !next && !this.atEnd)
          return offset + indent + 1;
      }
      return ch === "\n" || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
    }
    if (ch === "-" || ch === ".") {
      const dt = this.buffer.substr(offset, 3);
      if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
        return -1;
    }
    return offset;
  }
  getLine() {
    let end = this.lineEndPos;
    if (typeof end !== "number" || end !== -1 && end < this.pos) {
      end = this.buffer.indexOf("\n", this.pos);
      this.lineEndPos = end;
    }
    if (end === -1)
      return this.atEnd ? this.buffer.substring(this.pos) : null;
    if (this.buffer[end - 1] === "\r")
      end -= 1;
    return this.buffer.substring(this.pos, end);
  }
  hasChars(n) {
    return this.pos + n <= this.buffer.length;
  }
  setNext(state) {
    this.buffer = this.buffer.substring(this.pos);
    this.pos = 0;
    this.lineEndPos = null;
    this.next = state;
    return null;
  }
  peek(n) {
    return this.buffer.substr(this.pos, n);
  }
  *parseNext(next) {
    switch (next) {
      case "stream":
        return yield* this.parseStream();
      case "line-start":
        return yield* this.parseLineStart();
      case "block-start":
        return yield* this.parseBlockStart();
      case "doc":
        return yield* this.parseDocument();
      case "flow":
        return yield* this.parseFlowCollection();
      case "quoted-scalar":
        return yield* this.parseQuotedScalar();
      case "block-scalar":
        return yield* this.parseBlockScalar();
      case "plain-scalar":
        return yield* this.parsePlainScalar();
    }
  }
  *parseStream() {
    let line = this.getLine();
    if (line === null)
      return this.setNext("stream");
    if (line[0] === BOM) {
      yield* this.pushCount(1);
      line = line.substring(1);
    }
    if (line[0] === "%") {
      let dirEnd = line.length;
      let cs = line.indexOf("#");
      while (cs !== -1) {
        const ch = line[cs - 1];
        if (ch === " " || ch === "	") {
          dirEnd = cs - 1;
          break;
        } else {
          cs = line.indexOf("#", cs + 1);
        }
      }
      while (true) {
        const ch = line[dirEnd - 1];
        if (ch === " " || ch === "	")
          dirEnd -= 1;
        else
          break;
      }
      const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
      yield* this.pushCount(line.length - n);
      this.pushNewline();
      return "stream";
    }
    if (this.atLineEnd()) {
      const sp = yield* this.pushSpaces(true);
      yield* this.pushCount(line.length - sp);
      yield* this.pushNewline();
      return "stream";
    }
    yield DOCUMENT;
    return yield* this.parseLineStart();
  }
  *parseLineStart() {
    const ch = this.charAt(0);
    if (!ch && !this.atEnd)
      return this.setNext("line-start");
    if (ch === "-" || ch === ".") {
      if (!this.atEnd && !this.hasChars(4))
        return this.setNext("line-start");
      const s = this.peek(3);
      if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
        yield* this.pushCount(3);
        this.indentValue = 0;
        this.indentNext = 0;
        return s === "---" ? "doc" : "stream";
      }
    }
    this.indentValue = yield* this.pushSpaces(false);
    if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
      this.indentNext = this.indentValue;
    return yield* this.parseBlockStart();
  }
  *parseBlockStart() {
    const [ch0, ch1] = this.peek(2);
    if (!ch1 && !this.atEnd)
      return this.setNext("block-start");
    if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
      const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
      this.indentNext = this.indentValue + 1;
      this.indentValue += n;
      return "block-start";
    }
    return "doc";
  }
  *parseDocument() {
    yield* this.pushSpaces(true);
    const line = this.getLine();
    if (line === null)
      return this.setNext("doc");
    let n = yield* this.pushIndicators();
    switch (line[n]) {
      case "#":
        yield* this.pushCount(line.length - n);
      // fallthrough
      case void 0:
        yield* this.pushNewline();
        return yield* this.parseLineStart();
      case "{":
      case "[":
        yield* this.pushCount(1);
        this.flowKey = false;
        this.flowLevel = 1;
        return "flow";
      case "}":
      case "]":
        yield* this.pushCount(1);
        return "doc";
      case "*":
        yield* this.pushUntil(isNotAnchorChar);
        return "doc";
      case '"':
      case "'":
        return yield* this.parseQuotedScalar();
      case "|":
      case ">":
        n += yield* this.parseBlockScalarHeader();
        n += yield* this.pushSpaces(true);
        yield* this.pushCount(line.length - n);
        yield* this.pushNewline();
        return yield* this.parseBlockScalar();
      default:
        return yield* this.parsePlainScalar();
    }
  }
  *parseFlowCollection() {
    let nl, sp;
    let indent = -1;
    do {
      nl = yield* this.pushNewline();
      if (nl > 0) {
        sp = yield* this.pushSpaces(false);
        this.indentValue = indent = sp;
      } else {
        sp = 0;
      }
      sp += yield* this.pushSpaces(true);
    } while (nl + sp > 0);
    const line = this.getLine();
    if (line === null)
      return this.setNext("flow");
    if (indent !== -1 && indent < this.indentNext && line[0] !== "#" || indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
      const atFlowEndMarker = indent === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
      if (!atFlowEndMarker) {
        this.flowLevel = 0;
        yield FLOW_END;
        return yield* this.parseLineStart();
      }
    }
    let n = 0;
    while (line[n] === ",") {
      n += yield* this.pushCount(1);
      n += yield* this.pushSpaces(true);
      this.flowKey = false;
    }
    n += yield* this.pushIndicators();
    switch (line[n]) {
      case void 0:
        return "flow";
      case "#":
        yield* this.pushCount(line.length - n);
        return "flow";
      case "{":
      case "[":
        yield* this.pushCount(1);
        this.flowKey = false;
        this.flowLevel += 1;
        return "flow";
      case "}":
      case "]":
        yield* this.pushCount(1);
        this.flowKey = true;
        this.flowLevel -= 1;
        return this.flowLevel ? "flow" : "doc";
      case "*":
        yield* this.pushUntil(isNotAnchorChar);
        return "flow";
      case '"':
      case "'":
        this.flowKey = true;
        return yield* this.parseQuotedScalar();
      case ":": {
        const next = this.charAt(1);
        if (this.flowKey || isEmpty(next) || next === ",") {
          this.flowKey = false;
          yield* this.pushCount(1);
          yield* this.pushSpaces(true);
          return "flow";
        }
      }
      // fallthrough
      default:
        this.flowKey = false;
        return yield* this.parsePlainScalar();
    }
  }
  *parseQuotedScalar() {
    const quote = this.charAt(0);
    let end = this.buffer.indexOf(quote, this.pos + 1);
    if (quote === "'") {
      while (end !== -1 && this.buffer[end + 1] === "'")
        end = this.buffer.indexOf("'", end + 2);
    } else {
      while (end !== -1) {
        let n = 0;
        while (this.buffer[end - 1 - n] === "\\")
          n += 1;
        if (n % 2 === 0)
          break;
        end = this.buffer.indexOf('"', end + 1);
      }
    }
    const qb = this.buffer.substring(0, end);
    let nl = qb.indexOf("\n", this.pos);
    if (nl !== -1) {
      while (nl !== -1) {
        const cs = this.continueScalar(nl + 1);
        if (cs === -1)
          break;
        nl = qb.indexOf("\n", cs);
      }
      if (nl !== -1) {
        end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
      }
    }
    if (end === -1) {
      if (!this.atEnd)
        return this.setNext("quoted-scalar");
      end = this.buffer.length;
    }
    yield* this.pushToIndex(end + 1, false);
    return this.flowLevel ? "flow" : "doc";
  }
  *parseBlockScalarHeader() {
    this.blockScalarIndent = -1;
    this.blockScalarKeep = false;
    let i = this.pos;
    while (true) {
      const ch = this.buffer[++i];
      if (ch === "+")
        this.blockScalarKeep = true;
      else if (ch > "0" && ch <= "9")
        this.blockScalarIndent = Number(ch) - 1;
      else if (ch !== "-")
        break;
    }
    return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
  }
  *parseBlockScalar() {
    let nl = this.pos - 1;
    let indent = 0;
    let ch;
    loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2) {
      switch (ch) {
        case " ":
          indent += 1;
          break;
        case "\n":
          nl = i2;
          indent = 0;
          break;
        case "\r": {
          const next = this.buffer[i2 + 1];
          if (!next && !this.atEnd)
            return this.setNext("block-scalar");
          if (next === "\n")
            break;
        }
        // fallthrough
        default:
          break loop;
      }
    }
    if (!ch && !this.atEnd)
      return this.setNext("block-scalar");
    if (indent >= this.indentNext) {
      if (this.blockScalarIndent === -1)
        this.indentNext = indent;
      else {
        this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
      }
      do {
        const cs = this.continueScalar(nl + 1);
        if (cs === -1)
          break;
        nl = this.buffer.indexOf("\n", cs);
      } while (nl !== -1);
      if (nl === -1) {
        if (!this.atEnd)
          return this.setNext("block-scalar");
        nl = this.buffer.length;
      }
    }
    let i = nl + 1;
    ch = this.buffer[i];
    while (ch === " ")
      ch = this.buffer[++i];
    if (ch === "	") {
      while (ch === "	" || ch === " " || ch === "\r" || ch === "\n")
        ch = this.buffer[++i];
      nl = i - 1;
    } else if (!this.blockScalarKeep) {
      do {
        let i2 = nl - 1;
        let ch2 = this.buffer[i2];
        if (ch2 === "\r")
          ch2 = this.buffer[--i2];
        const lastChar = i2;
        while (ch2 === " ")
          ch2 = this.buffer[--i2];
        if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent > lastChar)
          nl = i2;
        else
          break;
      } while (true);
    }
    yield SCALAR2;
    yield* this.pushToIndex(nl + 1, true);
    return yield* this.parseLineStart();
  }
  *parsePlainScalar() {
    const inFlow = this.flowLevel > 0;
    let end = this.pos - 1;
    let i = this.pos - 1;
    let ch;
    while (ch = this.buffer[++i]) {
      if (ch === ":") {
        const next = this.buffer[i + 1];
        if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
          break;
        end = i;
      } else if (isEmpty(ch)) {
        let next = this.buffer[i + 1];
        if (ch === "\r") {
          if (next === "\n") {
            i += 1;
            ch = "\n";
            next = this.buffer[i + 1];
          } else
            end = i;
        }
        if (next === "#" || inFlow && flowIndicatorChars.has(next))
          break;
        if (ch === "\n") {
          const cs = this.continueScalar(i + 1);
          if (cs === -1)
            break;
          i = Math.max(i, cs - 2);
        }
      } else {
        if (inFlow && flowIndicatorChars.has(ch))
          break;
        end = i;
      }
    }
    if (!ch && !this.atEnd)
      return this.setNext("plain-scalar");
    yield SCALAR2;
    yield* this.pushToIndex(end + 1, true);
    return inFlow ? "flow" : "doc";
  }
  *pushCount(n) {
    if (n > 0) {
      yield this.buffer.substr(this.pos, n);
      this.pos += n;
      return n;
    }
    return 0;
  }
  *pushToIndex(i, allowEmpty) {
    const s = this.buffer.slice(this.pos, i);
    if (s) {
      yield s;
      this.pos += s.length;
      return s.length;
    } else if (allowEmpty)
      yield "";
    return 0;
  }
  *pushIndicators() {
    let n = 0;
    loop: while (true) {
      switch (this.charAt(0)) {
        case "!":
          n += yield* this.pushTag();
          n += yield* this.pushSpaces(true);
          continue loop;
        case "&":
          n += yield* this.pushUntil(isNotAnchorChar);
          n += yield* this.pushSpaces(true);
          continue loop;
        case "-":
        // this is an error
        case "?":
        // this is an error outside flow collections
        case ":": {
          const inFlow = this.flowLevel > 0;
          const ch1 = this.charAt(1);
          if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
            if (!inFlow)
              this.indentNext = this.indentValue + 1;
            else if (this.flowKey)
              this.flowKey = false;
            n += yield* this.pushCount(1);
            n += yield* this.pushSpaces(true);
            continue loop;
          }
        }
      }
      break loop;
    }
    return n;
  }
  *pushTag() {
    if (this.charAt(1) === "<") {
      let i = this.pos + 2;
      let ch = this.buffer[i];
      while (!isEmpty(ch) && ch !== ">")
        ch = this.buffer[++i];
      return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
    } else {
      let i = this.pos + 1;
      let ch = this.buffer[i];
      while (ch) {
        if (tagChars.has(ch))
          ch = this.buffer[++i];
        else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
          ch = this.buffer[i += 3];
        } else
          break;
      }
      return yield* this.pushToIndex(i, false);
    }
  }
  *pushNewline() {
    const ch = this.buffer[this.pos];
    if (ch === "\n")
      return yield* this.pushCount(1);
    else if (ch === "\r" && this.charAt(1) === "\n")
      return yield* this.pushCount(2);
    else
      return 0;
  }
  *pushSpaces(allowTabs) {
    let i = this.pos - 1;
    let ch;
    do {
      ch = this.buffer[++i];
    } while (ch === " " || allowTabs && ch === "	");
    const n = i - this.pos;
    if (n > 0) {
      yield this.buffer.substr(this.pos, n);
      this.pos = i;
    }
    return n;
  }
  *pushUntil(test) {
    let i = this.pos;
    let ch = this.buffer[i];
    while (!test(ch))
      ch = this.buffer[++i];
    return yield* this.pushToIndex(i, false);
  }
};

// node_modules/yaml/browser/dist/parse/line-counter.js
var LineCounter = class {
  constructor() {
    this.lineStarts = [];
    this.addNewLine = (offset) => this.lineStarts.push(offset);
    this.linePos = (offset) => {
      let low = 0;
      let high = this.lineStarts.length;
      while (low < high) {
        const mid = low + high >> 1;
        if (this.lineStarts[mid] < offset)
          low = mid + 1;
        else
          high = mid;
      }
      if (this.lineStarts[low] === offset)
        return { line: low + 1, col: 1 };
      if (low === 0)
        return { line: 0, col: offset };
      const start = this.lineStarts[low - 1];
      return { line: low, col: offset - start + 1 };
    };
  }
};

// node_modules/yaml/browser/dist/parse/parser.js
function includesToken(list, type) {
  for (let i = 0; i < list.length; ++i)
    if (list[i].type === type)
      return true;
  return false;
}
function findNonEmptyIndex(list) {
  for (let i = 0; i < list.length; ++i) {
    switch (list[i].type) {
      case "space":
      case "comment":
      case "newline":
        break;
      default:
        return i;
    }
  }
  return -1;
}
function isFlowToken(token) {
  switch (token?.type) {
    case "alias":
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "flow-collection":
      return true;
    default:
      return false;
  }
}
function getPrevProps(parent) {
  switch (parent.type) {
    case "document":
      return parent.start;
    case "block-map": {
      const it = parent.items[parent.items.length - 1];
      return it.sep ?? it.start;
    }
    case "block-seq":
      return parent.items[parent.items.length - 1].start;
    /* istanbul ignore next should not happen */
    default:
      return [];
  }
}
function getFirstKeyStartProps(prev) {
  if (prev.length === 0)
    return [];
  let i = prev.length;
  loop: while (--i >= 0) {
    switch (prev[i].type) {
      case "doc-start":
      case "explicit-key-ind":
      case "map-value-ind":
      case "seq-item-ind":
      case "newline":
        break loop;
    }
  }
  while (prev[++i]?.type === "space") {
  }
  return prev.splice(i, prev.length);
}
function arrayPushArray(target, source) {
  if (source.length < 1e5)
    Array.prototype.push.apply(target, source);
  else
    for (let i = 0; i < source.length; ++i)
      target.push(source[i]);
}
function fixFlowSeqItems(fc) {
  if (fc.start.type === "flow-seq-start") {
    for (const it of fc.items) {
      if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
        if (it.key)
          it.value = it.key;
        delete it.key;
        if (isFlowToken(it.value)) {
          if (it.value.end)
            arrayPushArray(it.value.end, it.sep);
          else
            it.value.end = it.sep;
        } else
          arrayPushArray(it.start, it.sep);
        delete it.sep;
      }
    }
  }
}
var Parser = class {
  /**
   * @param onNewLine - If defined, called separately with the start position of
   *   each new line (in `parse()`, including the start of input).
   */
  constructor(onNewLine) {
    this.atNewLine = true;
    this.atScalar = false;
    this.indent = 0;
    this.offset = 0;
    this.onKeyLine = false;
    this.stack = [];
    this.source = "";
    this.type = "";
    this.lexer = new Lexer();
    this.onNewLine = onNewLine;
  }
  /**
   * Parse `source` as a YAML stream.
   * If `incomplete`, a part of the last line may be left as a buffer for the next call.
   *
   * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
   *
   * @returns A generator of tokens representing each directive, document, and other structure.
   */
  *parse(source, incomplete = false) {
    if (this.onNewLine && this.offset === 0)
      this.onNewLine(0);
    for (const lexeme of this.lexer.lex(source, incomplete))
      yield* this.next(lexeme);
    if (!incomplete)
      yield* this.end();
  }
  /**
   * Advance the parser by the `source` of one lexical token.
   */
  *next(source) {
    this.source = source;
    if (this.atScalar) {
      this.atScalar = false;
      yield* this.step();
      this.offset += source.length;
      return;
    }
    const type = tokenType(source);
    if (!type) {
      const message = `Not a YAML token: ${source}`;
      yield* this.pop({ type: "error", offset: this.offset, message, source });
      this.offset += source.length;
    } else if (type === "scalar") {
      this.atNewLine = false;
      this.atScalar = true;
      this.type = "scalar";
    } else {
      this.type = type;
      yield* this.step();
      switch (type) {
        case "newline":
          this.atNewLine = true;
          this.indent = 0;
          if (this.onNewLine)
            this.onNewLine(this.offset + source.length);
          break;
        case "space":
          if (this.atNewLine && source[0] === " ")
            this.indent += source.length;
          break;
        case "explicit-key-ind":
        case "map-value-ind":
        case "seq-item-ind":
          if (this.atNewLine)
            this.indent += source.length;
          break;
        case "doc-mode":
        case "flow-error-end":
          return;
        default:
          this.atNewLine = false;
      }
      this.offset += source.length;
    }
  }
  /** Call at end of input to push out any remaining constructions */
  *end() {
    while (this.stack.length > 0)
      yield* this.pop();
  }
  get sourceToken() {
    const st = {
      type: this.type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
    return st;
  }
  *step() {
    const top = this.peek(1);
    if (this.type === "doc-end" && top?.type !== "doc-end") {
      while (this.stack.length > 0)
        yield* this.pop();
      this.stack.push({
        type: "doc-end",
        offset: this.offset,
        source: this.source
      });
      return;
    }
    if (!top)
      return yield* this.stream();
    switch (top.type) {
      case "document":
        return yield* this.document(top);
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return yield* this.scalar(top);
      case "block-scalar":
        return yield* this.blockScalar(top);
      case "block-map":
        return yield* this.blockMap(top);
      case "block-seq":
        return yield* this.blockSequence(top);
      case "flow-collection":
        return yield* this.flowCollection(top);
      case "doc-end":
        return yield* this.documentEnd(top);
    }
    yield* this.pop();
  }
  peek(n) {
    return this.stack[this.stack.length - n];
  }
  *pop(error) {
    const token = error ?? this.stack.pop();
    if (!token) {
      const message = "Tried to pop an empty stack";
      yield { type: "error", offset: this.offset, source: "", message };
    } else if (this.stack.length === 0) {
      yield token;
    } else {
      const top = this.peek(1);
      if (token.type === "block-scalar") {
        token.indent = "indent" in top ? top.indent : 0;
      } else if (token.type === "flow-collection" && top.type === "document") {
        token.indent = 0;
      }
      if (token.type === "flow-collection")
        fixFlowSeqItems(token);
      switch (top.type) {
        case "document":
          top.value = token;
          break;
        case "block-scalar":
          top.props.push(token);
          break;
        case "block-map": {
          const it = top.items[top.items.length - 1];
          if (it.value) {
            top.items.push({ start: [], key: token, sep: [] });
            this.onKeyLine = true;
            return;
          } else if (it.sep) {
            it.value = token;
          } else {
            Object.assign(it, { key: token, sep: [] });
            this.onKeyLine = !it.explicitKey;
            return;
          }
          break;
        }
        case "block-seq": {
          const it = top.items[top.items.length - 1];
          if (it.value)
            top.items.push({ start: [], value: token });
          else
            it.value = token;
          break;
        }
        case "flow-collection": {
          const it = top.items[top.items.length - 1];
          if (!it || it.value)
            top.items.push({ start: [], key: token, sep: [] });
          else if (it.sep)
            it.value = token;
          else
            Object.assign(it, { key: token, sep: [] });
          return;
        }
        /* istanbul ignore next should not happen */
        default:
          yield* this.pop();
          yield* this.pop(token);
      }
      if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
        const last = token.items[token.items.length - 1];
        if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
          if (top.type === "document")
            top.end = last.start;
          else
            top.items.push({ start: last.start });
          token.items.splice(-1, 1);
        }
      }
    }
  }
  *stream() {
    switch (this.type) {
      case "directive-line":
        yield { type: "directive", offset: this.offset, source: this.source };
        return;
      case "byte-order-mark":
      case "space":
      case "comment":
      case "newline":
        yield this.sourceToken;
        return;
      case "doc-mode":
      case "doc-start": {
        const doc = {
          type: "document",
          offset: this.offset,
          start: []
        };
        if (this.type === "doc-start")
          doc.start.push(this.sourceToken);
        this.stack.push(doc);
        return;
      }
    }
    yield {
      type: "error",
      offset: this.offset,
      message: `Unexpected ${this.type} token in YAML stream`,
      source: this.source
    };
  }
  *document(doc) {
    if (doc.value)
      return yield* this.lineEnd(doc);
    switch (this.type) {
      case "doc-start": {
        if (findNonEmptyIndex(doc.start) !== -1) {
          yield* this.pop();
          yield* this.step();
        } else
          doc.start.push(this.sourceToken);
        return;
      }
      case "anchor":
      case "tag":
      case "space":
      case "comment":
      case "newline":
        doc.start.push(this.sourceToken);
        return;
    }
    const bv = this.startBlockValue(doc);
    if (bv)
      this.stack.push(bv);
    else {
      yield {
        type: "error",
        offset: this.offset,
        message: `Unexpected ${this.type} token in YAML document`,
        source: this.source
      };
    }
  }
  *scalar(scalar) {
    if (this.type === "map-value-ind") {
      const prev = getPrevProps(this.peek(2));
      const start = getFirstKeyStartProps(prev);
      let sep;
      if (scalar.end) {
        sep = scalar.end;
        sep.push(this.sourceToken);
        delete scalar.end;
      } else
        sep = [this.sourceToken];
      const map2 = {
        type: "block-map",
        offset: scalar.offset,
        indent: scalar.indent,
        items: [{ start, key: scalar, sep }]
      };
      this.onKeyLine = true;
      this.stack[this.stack.length - 1] = map2;
    } else
      yield* this.lineEnd(scalar);
  }
  *blockScalar(scalar) {
    switch (this.type) {
      case "space":
      case "comment":
      case "newline":
        scalar.props.push(this.sourceToken);
        return;
      case "scalar":
        scalar.source = this.source;
        this.atNewLine = true;
        this.indent = 0;
        if (this.onNewLine) {
          let nl = this.source.indexOf("\n") + 1;
          while (nl !== 0) {
            this.onNewLine(this.offset + nl);
            nl = this.source.indexOf("\n", nl) + 1;
          }
        }
        yield* this.pop();
        break;
      /* istanbul ignore next should not happen */
      default:
        yield* this.pop();
        yield* this.step();
    }
  }
  *blockMap(map2) {
    const it = map2.items[map2.items.length - 1];
    switch (this.type) {
      case "newline":
        this.onKeyLine = false;
        if (it.value) {
          const end = "end" in it.value ? it.value.end : void 0;
          const last = Array.isArray(end) ? end[end.length - 1] : void 0;
          if (last?.type === "comment")
            end?.push(this.sourceToken);
          else
            map2.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          it.start.push(this.sourceToken);
        }
        return;
      case "space":
      case "comment":
        if (it.value) {
          map2.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          if (this.atIndentedComment(it.start, map2.indent)) {
            const prev = map2.items[map2.items.length - 2];
            const end = prev?.value?.end;
            if (Array.isArray(end)) {
              arrayPushArray(end, it.start);
              end.push(this.sourceToken);
              map2.items.pop();
              return;
            }
          }
          it.start.push(this.sourceToken);
        }
        return;
    }
    if (this.indent >= map2.indent) {
      const atMapIndent = !this.onKeyLine && this.indent === map2.indent;
      const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
      let start = [];
      if (atNextItem && it.sep && !it.value) {
        const nl = [];
        for (let i = 0; i < it.sep.length; ++i) {
          const st = it.sep[i];
          switch (st.type) {
            case "newline":
              nl.push(i);
              break;
            case "space":
              break;
            case "comment":
              if (st.indent > map2.indent)
                nl.length = 0;
              break;
            default:
              nl.length = 0;
          }
        }
        if (nl.length >= 2)
          start = it.sep.splice(nl[1]);
      }
      switch (this.type) {
        case "anchor":
        case "tag":
          if (atNextItem || it.value) {
            start.push(this.sourceToken);
            map2.items.push({ start });
            this.onKeyLine = true;
          } else if (it.sep) {
            it.sep.push(this.sourceToken);
          } else {
            it.start.push(this.sourceToken);
          }
          return;
        case "explicit-key-ind":
          if (!it.sep && !it.explicitKey) {
            it.start.push(this.sourceToken);
            it.explicitKey = true;
          } else if (atNextItem || it.value) {
            start.push(this.sourceToken);
            map2.items.push({ start, explicitKey: true });
          } else {
            this.stack.push({
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken], explicitKey: true }]
            });
          }
          this.onKeyLine = true;
          return;
        case "map-value-ind":
          if (it.explicitKey) {
            if (!it.sep) {
              if (includesToken(it.start, "newline")) {
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              } else {
                const start2 = getFirstKeyStartProps(it.start);
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: start2, key: null, sep: [this.sourceToken] }]
                });
              }
            } else if (it.value) {
              map2.items.push({ start: [], key: null, sep: [this.sourceToken] });
            } else if (includesToken(it.sep, "map-value-ind")) {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start, key: null, sep: [this.sourceToken] }]
              });
            } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
              const start2 = getFirstKeyStartProps(it.start);
              const key = it.key;
              const sep = it.sep;
              sep.push(this.sourceToken);
              delete it.key;
              delete it.sep;
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: start2, key, sep }]
              });
            } else if (start.length > 0) {
              it.sep = it.sep.concat(start, this.sourceToken);
            } else {
              it.sep.push(this.sourceToken);
            }
          } else {
            if (!it.sep) {
              Object.assign(it, { key: null, sep: [this.sourceToken] });
            } else if (it.value || atNextItem) {
              map2.items.push({ start, key: null, sep: [this.sourceToken] });
            } else if (includesToken(it.sep, "map-value-ind")) {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: [], key: null, sep: [this.sourceToken] }]
              });
            } else {
              it.sep.push(this.sourceToken);
            }
          }
          this.onKeyLine = true;
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const fs = this.flowScalar(this.type);
          if (atNextItem || it.value) {
            map2.items.push({ start, key: fs, sep: [] });
            this.onKeyLine = true;
          } else if (it.sep) {
            this.stack.push(fs);
          } else {
            Object.assign(it, { key: fs, sep: [] });
            this.onKeyLine = true;
          }
          return;
        }
        default: {
          const bv = this.startBlockValue(map2);
          if (bv) {
            if (bv.type === "block-seq") {
              if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                yield* this.pop({
                  type: "error",
                  offset: this.offset,
                  message: "Unexpected block-seq-ind on same line with key",
                  source: this.source
                });
                return;
              }
            } else if (atMapIndent) {
              map2.items.push({ start });
            }
            this.stack.push(bv);
            return;
          }
        }
      }
    }
    yield* this.pop();
    yield* this.step();
  }
  *blockSequence(seq2) {
    const it = seq2.items[seq2.items.length - 1];
    switch (this.type) {
      case "newline":
        if (it.value) {
          const end = "end" in it.value ? it.value.end : void 0;
          const last = Array.isArray(end) ? end[end.length - 1] : void 0;
          if (last?.type === "comment")
            end?.push(this.sourceToken);
          else
            seq2.items.push({ start: [this.sourceToken] });
        } else
          it.start.push(this.sourceToken);
        return;
      case "space":
      case "comment":
        if (it.value)
          seq2.items.push({ start: [this.sourceToken] });
        else {
          if (this.atIndentedComment(it.start, seq2.indent)) {
            const prev = seq2.items[seq2.items.length - 2];
            const end = prev?.value?.end;
            if (Array.isArray(end)) {
              arrayPushArray(end, it.start);
              end.push(this.sourceToken);
              seq2.items.pop();
              return;
            }
          }
          it.start.push(this.sourceToken);
        }
        return;
      case "anchor":
      case "tag":
        if (it.value || this.indent <= seq2.indent)
          break;
        it.start.push(this.sourceToken);
        return;
      case "seq-item-ind":
        if (this.indent !== seq2.indent)
          break;
        if (it.value || includesToken(it.start, "seq-item-ind"))
          seq2.items.push({ start: [this.sourceToken] });
        else
          it.start.push(this.sourceToken);
        return;
    }
    if (this.indent > seq2.indent) {
      const bv = this.startBlockValue(seq2);
      if (bv) {
        this.stack.push(bv);
        return;
      }
    }
    yield* this.pop();
    yield* this.step();
  }
  *flowCollection(fc) {
    const it = fc.items[fc.items.length - 1];
    if (this.type === "flow-error-end") {
      let top;
      do {
        yield* this.pop();
        top = this.peek(1);
      } while (top?.type === "flow-collection");
    } else if (fc.end.length === 0) {
      switch (this.type) {
        case "comma":
        case "explicit-key-ind":
          if (!it || it.sep)
            fc.items.push({ start: [this.sourceToken] });
          else
            it.start.push(this.sourceToken);
          return;
        case "map-value-ind":
          if (!it || it.value)
            fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
          else if (it.sep)
            it.sep.push(this.sourceToken);
          else
            Object.assign(it, { key: null, sep: [this.sourceToken] });
          return;
        case "space":
        case "comment":
        case "newline":
        case "anchor":
        case "tag":
          if (!it || it.value)
            fc.items.push({ start: [this.sourceToken] });
          else if (it.sep)
            it.sep.push(this.sourceToken);
          else
            it.start.push(this.sourceToken);
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const fs = this.flowScalar(this.type);
          if (!it || it.value)
            fc.items.push({ start: [], key: fs, sep: [] });
          else if (it.sep)
            this.stack.push(fs);
          else
            Object.assign(it, { key: fs, sep: [] });
          return;
        }
        case "flow-map-end":
        case "flow-seq-end":
          fc.end.push(this.sourceToken);
          return;
      }
      const bv = this.startBlockValue(fc);
      if (bv)
        this.stack.push(bv);
      else {
        yield* this.pop();
        yield* this.step();
      }
    } else {
      const parent = this.peek(2);
      if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
        yield* this.pop();
        yield* this.step();
      } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        fixFlowSeqItems(fc);
        const sep = fc.end.splice(1, fc.end.length);
        sep.push(this.sourceToken);
        const map2 = {
          type: "block-map",
          offset: fc.offset,
          indent: fc.indent,
          items: [{ start, key: fc, sep }]
        };
        this.onKeyLine = true;
        this.stack[this.stack.length - 1] = map2;
      } else {
        yield* this.lineEnd(fc);
      }
    }
  }
  flowScalar(type) {
    if (this.onNewLine) {
      let nl = this.source.indexOf("\n") + 1;
      while (nl !== 0) {
        this.onNewLine(this.offset + nl);
        nl = this.source.indexOf("\n", nl) + 1;
      }
    }
    return {
      type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
  }
  startBlockValue(parent) {
    switch (this.type) {
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return this.flowScalar(this.type);
      case "block-scalar-header":
        return {
          type: "block-scalar",
          offset: this.offset,
          indent: this.indent,
          props: [this.sourceToken],
          source: ""
        };
      case "flow-map-start":
      case "flow-seq-start":
        return {
          type: "flow-collection",
          offset: this.offset,
          indent: this.indent,
          start: this.sourceToken,
          items: [],
          end: []
        };
      case "seq-item-ind":
        return {
          type: "block-seq",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: [this.sourceToken] }]
        };
      case "explicit-key-ind": {
        this.onKeyLine = true;
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        start.push(this.sourceToken);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start, explicitKey: true }]
        };
      }
      case "map-value-ind": {
        this.onKeyLine = true;
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start, key: null, sep: [this.sourceToken] }]
        };
      }
    }
    return null;
  }
  atIndentedComment(start, indent) {
    if (this.type !== "comment")
      return false;
    if (this.indent <= indent)
      return false;
    return start.every((st) => st.type === "newline" || st.type === "space");
  }
  *documentEnd(docEnd) {
    if (this.type !== "doc-mode") {
      if (docEnd.end)
        docEnd.end.push(this.sourceToken);
      else
        docEnd.end = [this.sourceToken];
      if (this.type === "newline")
        yield* this.pop();
    }
  }
  *lineEnd(token) {
    switch (this.type) {
      case "comma":
      case "doc-start":
      case "doc-end":
      case "flow-seq-end":
      case "flow-map-end":
      case "map-value-ind":
        yield* this.pop();
        yield* this.step();
        break;
      case "newline":
        this.onKeyLine = false;
      // fallthrough
      case "space":
      case "comment":
      default:
        if (token.end)
          token.end.push(this.sourceToken);
        else
          token.end = [this.sourceToken];
        if (this.type === "newline")
          yield* this.pop();
    }
  }
};

// node_modules/yaml/browser/dist/public-api.js
function parseOptions(options) {
  const prettyErrors = options.prettyErrors !== false;
  const lineCounter = options.lineCounter || prettyErrors && new LineCounter() || null;
  return { lineCounter, prettyErrors };
}
function parseDocument(source, options = {}) {
  const { lineCounter, prettyErrors } = parseOptions(options);
  const parser = new Parser(lineCounter?.addNewLine);
  const composer = new Composer(options);
  let doc = null;
  for (const _doc of composer.compose(parser.parse(source), true, source.length)) {
    if (!doc)
      doc = _doc;
    else if (doc.options.logLevel !== "silent") {
      doc.errors.push(new YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
  }
  if (prettyErrors && lineCounter) {
    doc.errors.forEach(prettifyError(source, lineCounter));
    doc.warnings.forEach(prettifyError(source, lineCounter));
  }
  return doc;
}
function stringify3(value, replacer, options) {
  let _replacer = null;
  if (typeof replacer === "function" || Array.isArray(replacer)) {
    _replacer = replacer;
  } else if (options === void 0 && replacer) {
    options = replacer;
  }
  if (typeof options === "string")
    options = options.length;
  if (typeof options === "number") {
    const indent = Math.round(options);
    options = indent < 1 ? void 0 : indent > 8 ? { indent: 8 } : { indent };
  }
  if (value === void 0) {
    const { keepUndefined } = options ?? replacer ?? {};
    if (!keepUndefined)
      return void 0;
  }
  if (isDocument(value) && !_replacer)
    return value.toString(options);
  return new Document(value, _replacer, options).toString(options);
}

// src/client/agent-format.mjs
var AGENT_TEMPLATE = "## \u4EFB\u52A1\u76EE\u6807\n\n## \u5904\u7406\u8FB9\u754C\n\n## \u5DE5\u4F5C\u65B9\u5F0F\u4E0E\u56DE\u62A5\u65F6\u673A\n\n## \u8F93\u51FA\u8981\u6C42\n";
function agentDocument({ slug, description, goal, boundaries, instructions }, extra = {}) {
  const frontmatter = {
    ...extra,
    name: slug.trim(),
    description: description.trim()
  };
  return `---
${stringify3(frontmatter)}---

# ${slug.trim()}

${goal.trim()}

${boundaries.trim() ? `## \u5904\u7406\u8FB9\u754C
${boundaries.trim()}

` : ""}${instructions.trim()}
`;
}
function readAgent(resource) {
  const file = resource?.files?.find((f) => f.path === "AGENT.md");
  const base = {
    slug: resource?.metadata?.agent?.slug || "",
    description: resource?.description || "",
    goal: resource?.metadata?.agent?.goal || "",
    boundaries: resource?.metadata?.agent?.boundaries || "",
    instructions: resource?.metadata?.agent?.instructions || AGENT_TEMPLATE,
    extra: {},
    error: ""
  };
  if (!file) return base;
  if (file.encoding !== "utf8")
    return { ...base, error: "AGENT.md \u5FC5\u987B\u662F UTF-8 \u6587\u672C\u3002" };
  const match = file.content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return base;
  try {
    const doc = parseDocument(match[1]);
    if (doc.errors.length) throw doc.errors[0];
    const data = doc.toJS();
    if (!data || typeof data !== "object" || Array.isArray(data))
      throw Error("\u6587\u4EF6\u5934\u5FC5\u987B\u662F YAML \u5BF9\u8C61");
    const { name, description, ...extra } = data;
    return {
      ...base,
      slug: base.slug || name || "",
      description: base.description || description || "",
      extra
    };
  } catch (e) {
    return { ...base, error: `AGENT.md \u6587\u4EF6\u5934\u65E0\u6CD5\u89E3\u6790\uFF1A${e.message}` };
  }
}
function agentIssues({
  slug,
  name,
  description,
  goal,
  instructions,
  files,
  config,
  tags,
  error
}) {
  const issues = [];
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 64)
    issues.push("\u82F1\u6587\u6807\u8BC6\u987B\u4E3A 1\u201364 \u4E2A\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u8FDE\u5B57\u7B26\u3002");
  if (!name.trim() || name.length > 160)
    issues.push("\u8BF7\u8F93\u5165\u663E\u793A\u540D\u79F0\uFF08\u6700\u591A 160 \u5B57\uFF09\u3002");
  if (!description.trim() || description.length > 1024)
    issues.push("\u8BF7\u8F93\u5165\u7B80\u4ECB\uFF08\u6700\u591A 1024 \u5B57\uFF09\u3002");
  if (!instructions.trim() || instructions === AGENT_TEMPLATE)
    issues.push("\u8BF7\u586B\u5199\u81EA\u5DF1\u7684\u884C\u4E3A\u6307\u5F15\u3002");
  if (tags.length > 20 || tags.some((t) => t.length > 40))
    issues.push("\u6700\u591A 20 \u4E2A\u6807\u7B7E\uFF0C\u6BCF\u4E2A\u6700\u591A 40 \u5B57\u3002");
  if (files.length > 98) issues.push("\u9644\u5C5E\u6587\u4EF6\u6700\u591A 98 \u4E2A\u3002");
  const seen = /* @__PURE__ */ new Set(["AGENT.md", "config.json"]);
  let bytes = 0;
  for (const file of files) {
    if (!/^(references|assets)\//.test(file.path) || file.path.split("/").some((x) => !x || x === "." || x === "..") || /[\\\x00-\x1f]/.test(file.path))
      issues.push(`\u6587\u4EF6\u8DEF\u5F84\u65E0\u6548\uFF1A${file.path}`);
    if (seen.has(file.path)) issues.push(`\u8DEF\u5F84\u91CD\u590D\uFF1A${file.path}`);
    seen.add(file.path);
    bytes += file.encoding === "base64" ? Math.ceil(file.content.length * 3 / 4) : new TextEncoder().encode(file.content).length;
  }
  if (bytes + new TextEncoder().encode(JSON.stringify(config) + goal + instructions).length > 5 * 1024 * 1024)
    issues.push("\u6587\u4EF6\u603B\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 5 MiB\u3002");
  if (error) issues.push(error);
  return [...new Set(issues)];
}

// src/client/agent-wizard.jsx
var steps2 = ["\u57FA\u672C\u4FE1\u606F", "\u884C\u4E3A\u6307\u5F15\u4E0E\u9644\u4EF6", "\u68C0\u67E5\u4FDD\u5B58"];
function AgentWizard({ resource, importedResource, onClose, onSave }) {
  const l = useGalleryText();
  const draft = resource || importedResource;
  const [cover, setCover] = (0, import_react13.useState)(draft?.metadata?.cover ?? "");
  const [initial2] = (0, import_react13.useState)(() => readAgent(draft));
  const [step, setStep] = (0, import_react13.useState)(0), [slug, setSlug] = (0, import_react13.useState)(() => initial2.slug || createResourceIdentifier("agent")), [name, setName] = (0, import_react13.useState)(draft?.name || ""), [description, setDescription] = (0, import_react13.useState)(initial2.description), [instructions, setInstructions] = (0, import_react13.useState)(
    () => [
      initial2.goal && "## \u4EFB\u52A1\u76EE\u6807\n" + initial2.goal,
      initial2.boundaries && "## \u5904\u7406\u8FB9\u754C\n" + initial2.boundaries,
      initial2.instructions
    ].filter(Boolean).join("\n\n")
  ), [tags, setTags] = (0, import_react13.useState)((draft?.tags || []).join(", ")), [files, setFiles] = (0, import_react13.useState)(
    (draft?.files || []).filter(
      (f) => !["AGENT.md", "config.json"].includes(f.path)
    )
  ), [selected, setSelected] = (0, import_react13.useState)(-1), [error, setError] = (0, import_react13.useState)(""), [busy, setBusy] = (0, import_react13.useState)(false), [preview, setPreview] = (0, import_react13.useState)(false);
  const heading = (0, import_react13.useRef)(null);
  (0, import_react13.useEffect)(() => {
    heading.current?.focus();
  }, [step]);
  const parsedTags = [
    ...new Set(
      tags.split(/[,，]/).map((x) => x.trim()).filter(Boolean)
    )
  ];
  const dirty = useDraftChanges({ slug, name, description, instructions, files, tags: parsedTags, cover }, Boolean(importedResource));
  const requestClose = () => onClose(dirty);
  const goal = "", boundaries = "";
  const config = { ...draft?.metadata?.agent?.config || {} };
  delete config.model;
  const hasConfig = Object.keys(config).length > 0;
  const document2 = agentDocument(
    { slug, description, goal, boundaries, instructions },
    initial2.extra
  );
  const issues = agentIssues({
    slug,
    name,
    description,
    goal,
    instructions,
    files,
    config,
    tags: parsedTags,
    error: initial2.error
  });
  const identityOK = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 64 && !!name.trim() && !!description.trim();
  const dutiesOK = !!instructions.trim() && instructions !== AGENT_TEMPLATE;
  async function upload(folder, list) {
    setBusy(true);
    setError("");
    try {
      const incoming = [];
      for (const file of list) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        let content, encoding;
        try {
          content = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
          if (content.includes("\0")) throw Error();
          encoding = "utf8";
        } catch {
          let raw = "";
          for (const b of bytes) raw += String.fromCharCode(b);
          content = btoa(raw);
          encoding = "base64";
        }
        incoming.push({ path: `${folder}/${file.name}`, encoding, content });
      }
      const next = [...files, ...incoming];
      const problem = agentIssues({
        slug,
        name,
        description,
        goal,
        instructions,
        files: next,
        config,
        tags: parsedTags
      }).find((x) => /文件|路径/.test(x));
      if (problem) throw Error(problem);
      setFiles(next);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function save() {
    if (issues.length) return;
    setBusy(true);
    setError("");
    try {
      await onSave({
        type: "agent",
        name: name.trim(),
        description: description.trim(),
        tags: parsedTags,
        metadata: {
          ...withResourceCover(draft?.metadata, cover),
          agent: {
            ...draft?.metadata?.agent || {},
            slug: slug.trim(),
            goal,
            boundaries,
            instructions,
            model: "",
            config
          }
        },
        references: resource?.references || [],
        files: [
          { path: "AGENT.md", encoding: "utf8", content: document2 },
          ...hasConfig ? [
            {
              path: "config.json",
              encoding: "utf8",
              content: JSON.stringify(config, null, 2) + "\n"
            }
          ] : [],
          ...files
        ]
      });
    } catch (e) {
      setError(e?.rpcError?.message || e.message || String(e));
      setBusy(false);
    }
  }
  const current = files[selected];
  return /* @__PURE__ */ import_react13.default.createElement(Modal, { onClose: () => !busy && requestClose() }, /* @__PURE__ */ import_react13.default.createElement(
    "section",
    {
      className: "gal-dialog gal-skill-wizard gal-agent-wizard",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": resource ? l("\u7F16\u8F91 Agent") : l("\u65B0\u5EFA Agent"),
      tabIndex: -1
    },
    /* @__PURE__ */ import_react13.default.createElement("header", { className: "gal-dialog-head" }, /* @__PURE__ */ import_react13.default.createElement("h2", null, /* @__PURE__ */ import_react13.default.createElement(Glyph, { name: "agent" }), " ", resource ? l("\u7F16\u8F91 Agent") : l("\u65B0\u5EFA Agent")), /* @__PURE__ */ import_react13.default.createElement("button", { "aria-label": l("\u5173\u95ED\u7F16\u8F91"), disabled: busy, onClick: requestClose }, /* @__PURE__ */ import_react13.default.createElement(Glyph, { name: "close" }))),
    /* @__PURE__ */ import_react13.default.createElement("nav", { className: "gal-skill-steps gal-three-steps", "aria-label": l("\u521B\u5EFA\u8FDB\u5EA6") }, steps2.map((title, i) => /* @__PURE__ */ import_react13.default.createElement(
      "button",
      {
        key: title,
        "aria-current": step === i ? "step" : void 0,
        disabled: busy || i > 0 && !identityOK || i > 1 && !dutiesOK,
        onClick: () => setStep(i)
      },
      /* @__PURE__ */ import_react13.default.createElement("span", null, i < step ? "\u2713" : i + 1),
      l(title)
    ))),
    /* @__PURE__ */ import_react13.default.createElement("div", { className: "gal-dialog-body gal-skill-layout" }, /* @__PURE__ */ import_react13.default.createElement("main", null, /* @__PURE__ */ import_react13.default.createElement("h3", { ref: heading, tabIndex: -1 }, l(steps2[step])), step === 0 && /* @__PURE__ */ import_react13.default.createElement(ResourceBasics, { name, onName: setName, description, onDescription: setDescription, identifier: slug, onIdentifier: setSlug, busy }), step === 1 && /* @__PURE__ */ import_react13.default.createElement("div", { className: "gal-skill-fields" }, /* @__PURE__ */ import_react13.default.createElement("p", null, l("\u5199\u6E05\u804C\u8D23\u3001\u5904\u7406\u8FB9\u754C\u3001\u4F55\u65F6\u56DE\u62A5\u548C\u4EA4\u4ED8\u683C\u5F0F\u3002")), /* @__PURE__ */ import_react13.default.createElement(
      "button",
      {
        "aria-pressed": preview,
        onClick: () => setPreview(!preview)
      },
      preview ? l("\u7EE7\u7EED\u7F16\u8F91") : l("\u9884\u89C8\u6307\u5F15")
    ), preview ? /* @__PURE__ */ import_react13.default.createElement("pre", { className: "gal-skill-preview" }, document2) : /* @__PURE__ */ import_react13.default.createElement("label", null, l("\u884C\u4E3A\u6307\u5F15"), /* @__PURE__ */ import_react13.default.createElement(
      "textarea",
      {
        "aria-label": l("\u884C\u4E3A\u6307\u5F15"),
        className: "gal-skill-code",
        rows: 10,
        value: instructions,
        onChange: (e) => setInstructions(e.target.value)
      }
    )), /* @__PURE__ */ import_react13.default.createElement("details", { className: "gal-skill-fields" }, /* @__PURE__ */ import_react13.default.createElement("summary", null, l("\u9644\u5C5E\u6587\u4EF6\u4E0E\u9009\u9879 \xB7 "), files.length, l(" \u4E2A\u9644\u4EF6")), /* @__PURE__ */ import_react13.default.createElement("div", { className: "gal-skill-folders" }, [
      ["references", l("\u53C2\u8003\u8D44\u6599")],
      ["assets", l("\u7D20\u6750\u6A21\u677F")]
    ].map(([folder, title]) => /* @__PURE__ */ import_react13.default.createElement(
      "section",
      {
        className: "gal-skill-folder",
        key: folder,
        onDragOver: (e) => e.preventDefault(),
        onDrop: (e) => {
          e.preventDefault();
          upload(folder, e.dataTransfer.files);
        }
      },
      /* @__PURE__ */ import_react13.default.createElement(Glyph, { name: "folder", size: 28 }),
      /* @__PURE__ */ import_react13.default.createElement("h3", null, l(title)),
      /* @__PURE__ */ import_react13.default.createElement("code", null, folder, "/"),
      /* @__PURE__ */ import_react13.default.createElement("label", { className: "gal-upload" }, l("\u4E0A\u4F20\u6587\u4EF6"), /* @__PURE__ */ import_react13.default.createElement(
        "input",
        {
          "aria-label": l("\u4E0A\u4F20{0}", l(title)),
          type: "file",
          multiple: true,
          disabled: busy,
          onChange: (e) => {
            upload(folder, e.target.files);
            e.target.value = "";
          }
        }
      )),
      /* @__PURE__ */ import_react13.default.createElement(
        "button",
        {
          disabled: busy || files.length >= 98,
          onClick: () => {
            let n = 1, path;
            do {
              path = `${folder}/untitled-${n++}.md`;
            } while (files.some((f) => f.path === path));
            setFiles([
              ...files,
              { path, encoding: "utf8", content: "" }
            ]);
            setSelected(files.length);
          }
        },
        l("\u65B0\u5EFA\u6587\u672C")
      ),
      /* @__PURE__ */ import_react13.default.createElement("span", null, files.filter((f) => f.path.startsWith(folder + "/")).length, " ", l("\u4E2A\u6587\u4EF6"))
    ))), /* @__PURE__ */ import_react13.default.createElement("div", { className: "gal-skill-attachments" }, /* @__PURE__ */ import_react13.default.createElement("div", { className: "gal-skill-filelist" }, files.map((f, i) => /* @__PURE__ */ import_react13.default.createElement("div", { key: i }, /* @__PURE__ */ import_react13.default.createElement(
      "button",
      {
        onClick: () => setSelected(i),
        "aria-pressed": selected === i
      },
      /* @__PURE__ */ import_react13.default.createElement(Glyph, { name: "file" }),
      f.path
    ), /* @__PURE__ */ import_react13.default.createElement(
      "button",
      {
        "aria-label": l("\u5220\u9664 {0}", f.path),
        onClick: () => {
          setFiles(files.filter((_, j) => j !== i));
          setSelected(-1);
        }
      },
      /* @__PURE__ */ import_react13.default.createElement(Glyph, { name: "close" })
    )))), current && /* @__PURE__ */ import_react13.default.createElement("fieldset", { className: "gal-skill-fields" }, /* @__PURE__ */ import_react13.default.createElement("label", null, l("\u6587\u4EF6\u8DEF\u5F84"), /* @__PURE__ */ import_react13.default.createElement(
      "input",
      {
        "aria-label": l("\u6587\u4EF6\u8DEF\u5F84"),
        value: current.path,
        onChange: (e) => setFiles(
          files.map(
            (f, i) => i === selected ? { ...f, path: e.target.value } : f
          )
        )
      }
    )), current.encoding === "utf8" ? /* @__PURE__ */ import_react13.default.createElement("label", null, l("\u6587\u4EF6\u5185\u5BB9"), /* @__PURE__ */ import_react13.default.createElement(
      "textarea",
      {
        "aria-label": l("\u6587\u4EF6\u5185\u5BB9"),
        rows: 8,
        value: current.content,
        onChange: (e) => setFiles(
          files.map(
            (f, i) => i === selected ? { ...f, content: e.target.value } : f
          )
        )
      }
    )) : /* @__PURE__ */ import_react13.default.createElement("p", null, l("\u4E8C\u8FDB\u5236\u9644\u4EF6\u968F\u8D44\u6E90\u4FDD\u5B58\u3002")))))), step === 2 && /* @__PURE__ */ import_react13.default.createElement("div", { className: "gal-skill-fields" }, /* @__PURE__ */ import_react13.default.createElement("div", { className: "gal-skill-summary" }, /* @__PURE__ */ import_react13.default.createElement(Glyph, { name: "agent", size: 36 }), /* @__PURE__ */ import_react13.default.createElement("h2", null, name), /* @__PURE__ */ import_react13.default.createElement("p", null, description), /* @__PURE__ */ import_react13.default.createElement("span", null, files.length + 1 + (hasConfig ? 1 : 0), l(" \u4E2A\u6587\u4EF6 \xB7 \u6574\u4F53\u4FDD\u5B58"))), /* @__PURE__ */ import_react13.default.createElement(
      ResourceCoverPicker,
      {
        resource: {
          type: "agent",
          name,
          description,
          tags: tags.split(/[,，]/),
          cover
        },
        onChange: setCover
      }
    ), /* @__PURE__ */ import_react13.default.createElement("label", null, l("\u6807\u7B7E\uFF08\u9009\u586B\uFF09"), /* @__PURE__ */ import_react13.default.createElement(
      "input",
      {
        "aria-label": l("\u6807\u7B7E"),
        value: tags,
        onChange: (e) => setTags(e.target.value),
        placeholder: l("\u4F8B\u5982\uFF1A\u7814\u7A76\uFF0C\u5206\u6790")
      }
    )), issues.length ? /* @__PURE__ */ import_react13.default.createElement("div", { className: "gal-error", role: "alert" }, issues.map((x) => /* @__PURE__ */ import_react13.default.createElement("p", { key: x }, l(x)))) : /* @__PURE__ */ import_react13.default.createElement("p", { className: "gal-skill-ok" }, l("\u2713 \u683C\u5F0F\u68C0\u67E5\u901A\u8FC7\uFF0C\u53EF\u4EE5\u4FDD\u5B58")), /* @__PURE__ */ import_react13.default.createElement("details", null, /* @__PURE__ */ import_react13.default.createElement("summary", null, l("\u67E5\u770B AGENT.md")), /* @__PURE__ */ import_react13.default.createElement("pre", { className: "gal-skill-preview" }, document2)), hasConfig && /* @__PURE__ */ import_react13.default.createElement("details", null, /* @__PURE__ */ import_react13.default.createElement("summary", null, l("\u67E5\u770B config.json")), /* @__PURE__ */ import_react13.default.createElement("pre", { className: "gal-skill-preview" }, JSON.stringify(config, null, 2)))), error && /* @__PURE__ */ import_react13.default.createElement("p", { role: "alert", className: "gal-error" }, l(error))), /* @__PURE__ */ import_react13.default.createElement("details", { open: true, className: "gal-skill-tree" }, /* @__PURE__ */ import_react13.default.createElement("summary", null, l("\u6587\u4EF6\u7ED3\u6784")), /* @__PURE__ */ import_react13.default.createElement("strong", null, /* @__PURE__ */ import_react13.default.createElement(Glyph, { name: "folder" }), " ", slug || "my-agent", "/"), /* @__PURE__ */ import_react13.default.createElement("div", null, /* @__PURE__ */ import_react13.default.createElement(Glyph, { name: "file" }), " AGENT.md"), hasConfig && /* @__PURE__ */ import_react13.default.createElement("div", null, /* @__PURE__ */ import_react13.default.createElement(Glyph, { name: "file" }), " config.json"), files.map((f, i) => /* @__PURE__ */ import_react13.default.createElement("div", { key: i }, /* @__PURE__ */ import_react13.default.createElement(Glyph, { name: "file" }), " ", f.path)))),
    /* @__PURE__ */ import_react13.default.createElement("footer", { className: "gal-skill-footer" }, /* @__PURE__ */ import_react13.default.createElement(
      "button",
      {
        disabled: busy,
        onClick: step ? () => setStep(step - 1) : requestClose
      },
      step ? l("\u4E0A\u4E00\u6B65") : l("\u53D6\u6D88")
    ), step < 2 ? /* @__PURE__ */ import_react13.default.createElement(
      "button",
      {
        className: "gal-primary",
        disabled: busy || step === 0 && !identityOK || step === 1 && !dutiesOK,
        onClick: () => setStep(step + 1)
      },
      l("\u4E0B\u4E00\u6B65"),
      /* @__PURE__ */ import_react13.default.createElement(Glyph, { name: "arrow" })
    ) : /* @__PURE__ */ import_react13.default.createElement(
      "button",
      {
        className: "gal-primary",
        disabled: busy || !!issues.length,
        onClick: save
      },
      busy ? l("\u4FDD\u5B58\u4E2D\u2026") : l("\u4FDD\u5B58 Agent")
    ))
  ));
}

// src/client/resource-start.jsx
var import_react14 = __toESM(require("react"), 1);

// src/client/skill-format.mjs
var SKILL_TEMPLATE = `# \u6267\u884C\u6307\u5F15

## \u76EE\u6807
\u8BF4\u660E\u8FD9\u4E2A Skill \u8981\u5B8C\u6210\u7684\u4EFB\u52A1\u3002

## \u6B65\u9AA4
1. \u9605\u8BFB\u7528\u6237\u63D0\u4F9B\u7684\u4FE1\u606F\u3002
2. \u6309\u4EFB\u52A1\u8981\u6C42\u6267\u884C\u3002

## \u8F93\u51FA
\u8BF4\u660E\u6700\u7EC8\u7ED3\u679C\u7684\u683C\u5F0F\u4E0E\u8981\u6C42\u3002
`;
function skillDocument(name, description, body, frontmatter = {}) {
  return `---
${stringify3({ ...frontmatter, name: name.trim(), description: description.trim() })}---

${body.trim()}
`;
}
function readSkill(resource) {
  if (!resource)
    return {
      name: "",
      description: "",
      body: SKILL_TEMPLATE,
      files: [],
      frontmatter: {}
    };
  const file = resource.files.find((f) => f.path === "SKILL.md");
  let text3 = file?.content || "";
  let frontmatter = {}, error = "";
  const legacy = text3.match(
    /^---\\nname: ("(?:\\.|[^"\\])*")\\ndescription: ("(?:\\.|[^"\\])*")\\n---\\n\\n/
  );
  if (legacy) {
    frontmatter = {
      name: JSON.parse(legacy[1]),
      description: JSON.parse(legacy[2])
    };
    text3 = text3.slice(legacy[0].length).replace(/\\n$/, "");
  } else {
    const header = text3.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (header) {
      try {
        const doc = parseDocument(header[1]);
        if (doc.errors.length) throw doc.errors[0];
        frontmatter = doc.toJS();
        if (!frontmatter || typeof frontmatter !== "object" || Array.isArray(frontmatter))
          throw new Error("\u6587\u4EF6\u5934\u5FC5\u987B\u662F YAML \u5BF9\u8C61");
        text3 = text3.slice(header[0].length).replace(/^\r?\n/, "");
      } catch (e) {
        error = `SKILL.md \u6587\u4EF6\u5934\u65E0\u6CD5\u89E3\u6790\uFF1A${e.message}`;
        frontmatter = {};
      }
    }
  }
  if (file && file.encoding !== "utf8") error = "SKILL.md \u5FC5\u987B\u662F UTF-8 \u6587\u672C\u3002";
  return {
    name: typeof frontmatter.name === "string" ? frontmatter.name : resource.name,
    description: typeof frontmatter.description === "string" ? frontmatter.description : resource.description,
    body: text3,
    files: resource.files.filter((f) => f.path !== "SKILL.md"),
    frontmatter,
    error
  };
}
function skillIssues(name, description, body, files) {
  const issues = [];
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64)
    issues.push(
      "\u540D\u79F0\u987B\u4E3A 1\u201364 \u4E2A\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u8FDE\u5B57\u7B26\uFF0C\u4E0D\u80FD\u4EE5\u8FDE\u5B57\u7B26\u5F00\u5934\u6216\u7ED3\u5C3E\u3002"
    );
  if (!description.trim() || description.length > 1024)
    issues.push("\u8BF7\u586B\u5199\u63CF\u8FF0\uFF0C\u6700\u591A 1024 \u5B57\u3002");
  if (!body.trim() || body === SKILL_TEMPLATE)
    issues.push("\u8BF7\u7F16\u5199\u4F60\u7684\u6267\u884C\u6307\u5F15\uFF0C\u66FF\u6362\u9ED8\u8BA4\u6A21\u677F\u5185\u5BB9\u3002");
  const paths2 = /* @__PURE__ */ new Set(["SKILL.md"]);
  let bytes = new TextEncoder().encode(
    skillDocument(name, description, body)
  ).length;
  for (const f of files) {
    if (!/^(scripts|references|assets)\//.test(f.path) || f.path.length > 500 || /[\\\x00-\x1f]/.test(f.path) || f.path.split("/").some((p) => !p || p === "." || p === ".."))
      issues.push(`\u6587\u4EF6\u8DEF\u5F84\u65E0\u6548\uFF1A${f.path}`);
    if (paths2.has(f.path)) issues.push(`\u6587\u4EF6\u8DEF\u5F84\u91CD\u590D\uFF1A${f.path}`);
    paths2.add(f.path);
    bytes += f.encoding === "base64" ? Math.floor(f.content.length * 3 / 4) : new TextEncoder().encode(f.content).length;
  }
  if (files.length > 99) issues.push("\u5305\u542B SKILL.md \u5728\u5185\u6700\u591A 100 \u4E2A\u6587\u4EF6\u3002");
  if (bytes > 5 * 1024 * 1024) issues.push("\u6587\u4EF6\u603B\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 5 MiB\u3002");
  for (const match of body.matchAll(
    /\]\((?:\.\/)?((?:scripts|references|assets)\/[^)]+)\)/g
  )) {
    let path = match[1];
    try {
      path = decodeURIComponent(path);
    } catch {
    }
    if (!paths2.has(path)) issues.push(`\u5F15\u7528\u7684\u6587\u4EF6\u4E0D\u5B58\u5728\uFF1A${path}`);
  }
  return [...new Set(issues)];
}
var ATTACHMENTS_START = "<!-- gallery:attachments:start -->";
var ATTACHMENTS_END = "<!-- gallery:attachments:end -->";
function syncSkillAttachments(body, files) {
  const clean = body.replace(
    /\n*<!-- gallery:attachments:start -->[\s\S]*?<!-- gallery:attachments:end -->/g,
    ""
  );
  if (!files.length) return clean;
  const links = files.map((file) => {
    const label = file.path.replace(/[\[\]\\]/g, "\\$&");
    const target = file.path.split("/").map(
      (part) => encodeURIComponent(part).replace(
        /[()]/g,
        (char) => char === "(" ? "%28" : "%29"
      )
    ).join("/");
    return `- [${label}](${target})`;
  });
  return `${clean.trimEnd()}

${ATTACHMENTS_START}
## \u9644\u5C5E\u6587\u4EF6

${links.join("\n")}
${ATTACHMENTS_END}`;
}

// src/client/resource-import.mjs
var IMPORT_LIMIT = 5 * 1024 * 1024;
var WORKFLOW_BUNDLE_LIMIT = 6 * IMPORT_LIMIT + 1024 * 1024;
var validPath = (path) => typeof path === "string" && !/^[\\/]|[\\\x00-\x1f]/.test(path) && !/^[a-z]:/i.test(path) && path.split("/").every((p) => p && p !== "." && p !== "..");
function validateImportFiles(input, limit = IMPORT_LIMIT) {
  if (!Array.isArray(input) || !input.length || input.length > 100)
    throw Error("\u8BF7\u9009\u62E9\u4E00\u4E2A\u8D44\u6E90\uFF0C\u6700\u591A 100 \u4E2A\u6587\u4EF6");
  const seen = /* @__PURE__ */ new Set();
  let total = 0;
  for (const f of input) {
    if (!validPath(f?.path) || seen.has(f.path) || !["utf8", "base64"].includes(f.encoding) || typeof f.content !== "string")
      throw Error("\u6587\u4EF6\u8DEF\u5F84\u3001\u7F16\u7801\u65E0\u6548\u6216\u5B58\u5728\u91CD\u590D\u6587\u4EF6");
    seen.add(f.path);
    if (f.encoding === "base64" && !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(
      f.content
    ))
      throw Error("\u9644\u4EF6\u7F16\u7801\u65E0\u6548");
    total += f.encoding === "base64" ? f.content.length * 3 / 4 : new TextEncoder().encode(f.content).length;
  }
  if (total > limit)
    throw Error(limit === IMPORT_LIMIT ? "\u8D44\u6E90\u6587\u4EF6\u603B\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 5 MiB" : "\u8D44\u6E90\u6587\u4EF6\u8D85\u51FA\u5927\u5C0F\u9650\u5236");
}
function importWorkflow(source) {
  validateImportFiles(source.files);
  const definition = workflowFromResource(source, { draft: true });
  const saved = source.metadata?.workflowCanvas;
  const savedAgents = Array.isArray(saved?.agents) ? saved.agents : [];
  const position = (point, fallback) => Number.isFinite(point?.x) && Number.isFinite(point?.y) ? { x: point.x, y: point.y } : fallback;
  const agents = definition.members.map((member, index) => {
    const previous = savedAgents.find(
      (node) => (node?.memberName || node?.id) === member.name
    );
    return {
      id: createResourceIdentifier("a"),
      memberName: member.name,
      label: member.name,
      resourceId: "",
      skills: [],
      mcps: [],
      position: position(previous?.position, { x: 40, y: 70 + index * 155 })
    };
  });
  const taskPositions = Object.fromEntries(
    definition.tasks.map((task, index) => [
      task.id,
      position(
        saved?.taskPositions?.[task.id] ?? definition.positions[`task:${task.id}`],
        { x: 380 + index % 3 * 270, y: 80 + Math.floor(index / 3) * 180 }
      )
    ])
  );
  const warnings = workflowTemplateIssues(definition);
  const draft = warnings.length > 0;
  if (savedAgents.some((node) => node?.resourceId || node?.skills?.length || node?.mcps?.length) || source.references?.length)
    warnings.push("\u5DF2\u4FDD\u7559\u6210\u5458\u5FEB\u7167\u3002\u5982\u9700\u4F7F\u7528\u539F\u8D44\u6E90\u5E93\u4E2D\u7684\u5F15\u7528\uFF0C\u8BF7\u5728\u5F53\u524D\u5E93\u91CD\u65B0\u9009\u62E9\u8D44\u6E90\u3002");
  return {
    resource: {
      type: "workflow",
      name: definition.name,
      description: definition.description,
      tags: definition.tags,
      files: [{ path: "workflow.json", encoding: "utf8", content: JSON.stringify(definition) }],
      metadata: {
        ...typeof source.metadata?.cover === "string" && source.metadata.cover.length <= 64 ? { cover: source.metadata.cover } : {},
        format: "dsh-teamflow-template-v1",
        workflowCanvas: { version: 1, draft, taskPositions, agents }
      },
      references: []
    },
    warnings
  };
}
function importResourceFiles(type, input, label = "") {
  if (!["skill", "agent", "workflow"].includes(type))
    throw Error("\u4EC5\u652F\u6301\u5BFC\u5165 Skill\u3001Agent \u548C Workflow");
  validateImportFiles(input, type === "workflow" ? WORKFLOW_BUNDLE_LIMIT : IMPORT_LIMIT);
  if (input.length === 1 && /\.json$/i.test(input[0].path)) {
    let bundle;
    try {
      bundle = JSON.parse(input[0].content);
    } catch {
      throw Error("\u8D44\u6E90\u5305 JSON \u65E0\u6CD5\u89E3\u6790");
    }
    if (bundle?.format !== "dsh-gallery-resource" || ![1, 2].includes(bundle.schemaVersion) || bundle.resource?.type !== type)
      throw Error("\u8BF7\u9009\u62E9\u540C\u7C7B\u578B\u7684 Gallery \u5BFC\u51FA\u8D44\u6E90\u5305");
    if (type === "workflow") return importWorkflow(bundle.resource);
    const result = importResourceFiles(
      type,
      bundle.resource.files,
      bundle.resource.name || label
    );
    const source = bundle.resource;
    return {
      ...result,
      resource: {
        ...result.resource,
        name: typeof source.name === "string" ? source.name : result.resource.name,
        description: typeof source.description === "string" ? source.description : result.resource.description,
        tags: Array.isArray(source.tags) ? source.tags : result.resource.tags,
        metadata: {
          ...result.resource.metadata,
          ...source.metadata?.cover ? { cover: source.metadata.cover } : {}
        }
      }
    };
  }
  if (type === "workflow") throw Error("\u8BF7\u9009\u62E9\u4E00\u4E2A Workflow .gallery.json \u8D44\u6E90\u5305");
  const canonical = type === "skill" ? "SKILL.md" : "AGENT.md";
  let candidates = input.filter((f) => f.path.split("/").at(-1) === canonical);
  if (!candidates.length && input.length === 1 && /\.md$/i.test(input[0].path))
    candidates = [input[0]];
  if (!candidates.length && type === "agent")
    candidates = input.filter(
      (f) => /\.md$/i.test(f.path) && !/(^|\/)(references|assets|scripts)\//.test(f.path)
    );
  if (!candidates.length)
    throw Error(`\u672A\u627E\u5230 ${canonical}\uFF0C\u8BF7\u5355\u72EC\u9009\u62E9\u8D44\u6E90\u76EE\u5F55\u6216 Markdown \u6587\u4EF6`);
  const depth = Math.min(...candidates.map((f) => f.path.split("/").length));
  candidates = candidates.filter((f) => f.path.split("/").length === depth);
  if (candidates.length !== 1)
    throw Error("\u53D1\u73B0\u591A\u4E2A\u8D44\u6E90\uFF0C\u8BF7\u9009\u62E9\u5176\u4E2D\u4E00\u4E2A\u8D44\u6E90\u76EE\u5F55\u6216 Markdown \u6587\u4EF6");
  const main = candidates[0];
  if (main.encoding !== "utf8" || main.content.includes("\0"))
    throw Error("\u4E3B Markdown \u6587\u4EF6\u5FC5\u987B\u662F UTF-8 \u6587\u672C");
  const parent = main.path.includes("/") ? main.path.slice(0, main.path.lastIndexOf("/") + 1) : "";
  const warnings = [], attachments = [];
  let config = {};
  for (const f of input) {
    if (f === main) continue;
    const path = f.path.startsWith(parent) ? f.path.slice(parent.length) : "";
    if (type === "agent" && path === "config.json") {
      try {
        config = JSON.parse(f.content);
        if (!config || typeof config !== "object" || Array.isArray(config))
          throw Error();
      } catch {
        throw Error("config.json \u5FC5\u987B\u662F\u6709\u6548\u7684 JSON \u5BF9\u8C61");
      }
      if ("model" in config) {
        delete config.model;
        warnings.push("\u6A21\u578B\u914D\u7F6E\u5DF2\u5FFD\u7565\uFF0CAgent \u6CBF\u7528\u5BBF\u4E3B\u6A21\u578B");
      }
      continue;
    }
    if ((type === "skill" ? /^(references|scripts|assets)\// : /^(references|assets)\//).test(path))
      attachments.push({ ...f, path });
    else warnings.push(`\u672A\u5BFC\u5165\uFF1A${f.path}`);
  }
  let body = main.content.replace(/^\uFEFF/, ""), frontmatter = {};
  if (/^---\r?\n/.test(body)) {
    const match = body.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (!match) throw Error("Markdown \u7684 YAML \u6587\u4EF6\u5934\u672A\u6B63\u786E\u7ED3\u675F");
    const doc = parseDocument(match[1]);
    if (doc.errors.length) throw Error("Markdown \u7684 YAML \u6587\u4EF6\u5934\u65E0\u6CD5\u89E3\u6790");
    frontmatter = doc.toJS();
    if (!frontmatter || typeof frontmatter !== "object" || Array.isArray(frontmatter))
      throw Error("YAML \u6587\u4EF6\u5934\u5FC5\u987B\u662F\u5BF9\u8C61");
    body = body.slice(match[0].length).replace(/^\r?\n/, "");
  }
  if (!body.trim()) throw Error("Markdown \u6B63\u6587\u4E0D\u80FD\u4E3A\u7A7A");
  const candidate = frontmatter.name || main.path.split("/").at(-1).replace(/\.md$/i, "");
  const slug = typeof candidate === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(candidate) && candidate.length <= 64 ? candidate : createResourceIdentifier(type);
  if (frontmatter.name && frontmatter.name !== slug)
    warnings.push("\u539F\u8C03\u7528\u6807\u8BC6\u4E0D\u7B26\u5408\u683C\u5F0F\uFF0C\u5DF2\u751F\u6210\u65B0\u6807\u8BC6\uFF0C\u53EF\u5728\u9AD8\u7EA7\u8BBE\u7F6E\u4FEE\u6539");
  const title = body.match(/^#\s+(.+)$/m)?.[1]?.trim();
  const name = (title || label || frontmatter.name || slug).slice(0, 160);
  const description = typeof frontmatter.description === "string" ? frontmatter.description.slice(0, 1024) : "";
  const tags = Array.isArray(frontmatter.tags) ? frontmatter.tags.filter((t) => typeof t === "string" && t.length <= 40).slice(0, 20) : [];
  let resource;
  if (type === "skill")
    resource = {
      type,
      name,
      description,
      tags,
      metadata: {},
      references: [],
      files: [
        {
          path: canonical,
          encoding: "utf8",
          content: skillDocument(slug, description, body, frontmatter)
        },
        ...attachments
      ]
    };
  else {
    const {
      name: _name,
      description: _description,
      model,
      ...extra
    } = frontmatter;
    if (model !== void 0)
      warnings.push("\u6A21\u578B\u914D\u7F6E\u5DF2\u5FFD\u7565\uFF0CAgent \u6CBF\u7528\u5BBF\u4E3B\u6A21\u578B");
    const firstHeading = body.match(/^# ([^\r\n]+)\r?\n(?:\r?\n)?/);
    const instructions = firstHeading?.[1] === slug ? body.slice(firstHeading[0].length) : body;
    const agent = {
      slug,
      description,
      goal: "",
      boundaries: "",
      instructions,
      model: "",
      config
    };
    resource = {
      type,
      name,
      description,
      tags,
      metadata: { agent },
      references: [],
      files: [
        {
          path: canonical,
          encoding: "utf8",
          content: agentDocument(agent, extra)
        },
        ...Object.keys(config).length ? [
          {
            path: "config.json",
            encoding: "utf8",
            content: JSON.stringify(config, null, 2) + "\n"
          }
        ] : [],
        ...attachments
      ]
    };
  }
  if (!description) warnings.unshift("\u672A\u627E\u5230\u63CF\u8FF0\uFF0C\u8BF7\u5728\u57FA\u672C\u4FE1\u606F\u4E2D\u8865\u5145");
  return { resource, warnings };
}
async function readBrowserResourceFiles(list, type) {
  const files = Array.from(list || []);
  if (!files.length || files.length > 100)
    throw Error("\u6700\u591A\u9009\u62E9 100 \u4E2A\u6587\u4EF6\uFF0C\u8BF7\u5355\u72EC\u9009\u62E9\u8D44\u6E90\u76EE\u5F55");
  const limit = type === "workflow" ? WORKFLOW_BUNDLE_LIMIT : IMPORT_LIMIT;
  if (files.reduce((s, f) => s + f.size, 0) > limit)
    throw Error(limit === IMPORT_LIMIT ? "\u8D44\u6E90\u6587\u4EF6\u603B\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 5 MiB" : "\u8D44\u6E90\u6587\u4EF6\u8D85\u51FA\u5927\u5C0F\u9650\u5236");
  return Promise.all(
    files.map(async (f) => {
      const bytes = new Uint8Array(await f.arrayBuffer());
      let content, encoding = "utf8";
      try {
        content = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
        if (content.includes("\0")) throw Error();
      } catch {
        encoding = "base64";
        let raw = "";
        for (const b of bytes) raw += String.fromCharCode(b);
        content = btoa(raw);
      }
      return { path: f.webkitRelativePath || f.name, encoding, content };
    })
  );
}

// src/client/resource-start.jsx
function ResourceStart({
  type,
  onClose,
  onBlank,
  onImported,
  onRead,
  onBrowse
}) {
  const l = useGalleryText();
  const workflow = type === "workflow";
  const label = { skill: "Skill", agent: "Agent", workflow: "Workflow" }[type];
  const [mode, setMode] = (0, import_react14.useState)("choose"), [source, setSource] = (0, import_react14.useState)("browser"), [busy, setBusy] = (0, import_react14.useState)(false), [error, setError] = (0, import_react14.useState)(""), [result, setResult] = (0, import_react14.useState)(null);
  const [directory, setDirectory] = (0, import_react14.useState)(null);
  const [selectedEntry, setSelectedEntry] = (0, import_react14.useState)(null);
  const clear = () => {
    setResult(null);
    setError("");
  };
  const run = async (fn) => {
    setBusy(true);
    setError("");
    setResult(null);
    try {
      await fn();
    } catch (e) {
      setError(e?.rpcError?.message || e.message || String(e));
    } finally {
      setBusy(false);
    }
  };
  const browse = (next, shortcut) => run(async () => {
    const value = await onBrowse(
      { type, ...shortcut ? { shortcut } : next === void 0 ? {} : { path: next } }
    );
    setDirectory(value);
    setSelectedEntry(null);
  });
  const read = (next) => run(async () => {
    setResult(await onRead({ type, source: "server", path: next }));
  });
  const upload = (files) => run(
    async () => setResult(
      importResourceFiles(type, await readBrowserResourceFiles(files, type))
    )
  );
  return /* @__PURE__ */ import_react14.default.createElement(Modal, { onClose: () => !busy && onClose() }, /* @__PURE__ */ import_react14.default.createElement(
    "section",
    {
      className: "gal-dialog gal-import-dialog",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": l("\u521B\u5EFA {0}", label),
      tabIndex: -1
    },
    /* @__PURE__ */ import_react14.default.createElement("header", { className: "gal-dialog-head" }, /* @__PURE__ */ import_react14.default.createElement("div", null, /* @__PURE__ */ import_react14.default.createElement("h2", null, /* @__PURE__ */ import_react14.default.createElement(Glyph, { name: type }), mode === "choose" ? l("\u521B\u5EFA {0}", label) : l("\u5BFC\u5165\u5DF2\u6709 {0}", label)), /* @__PURE__ */ import_react14.default.createElement("p", null, l("\u5BFC\u5165\u540E\u53EF\u68C0\u67E5\u548C\u7F16\u8F91\uFF0C\u786E\u8BA4\u4FDD\u5B58\u540E\u624D\u52A0\u5165\u8D44\u6E90\u5E93\u3002"))), /* @__PURE__ */ import_react14.default.createElement("button", { "aria-label": l("\u5173\u95ED\u521B\u5EFA"), disabled: busy, onClick: onClose }, /* @__PURE__ */ import_react14.default.createElement(Glyph, { name: "close" }))),
    /* @__PURE__ */ import_react14.default.createElement("div", { className: "gal-dialog-body" }, mode === "choose" ? /* @__PURE__ */ import_react14.default.createElement("div", { className: "gal-create-options" }, /* @__PURE__ */ import_react14.default.createElement("button", { disabled: busy, onClick: onBlank }, /* @__PURE__ */ import_react14.default.createElement(Glyph, { name: "plus", size: 32 }), /* @__PURE__ */ import_react14.default.createElement("strong", null, l("\u4ECE\u96F6\u521B\u5EFA")), /* @__PURE__ */ import_react14.default.createElement("span", null, l(workflow ? "\u5728\u7A7A\u767D\u753B\u5E03\u4E0A\u6DFB\u52A0\u5E76\u8FDE\u63A5\u8282\u70B9\u3002" : "\u586B\u5199\u57FA\u672C\u4FE1\u606F\uFF0C\u7F16\u5199\u6307\u5F15\u5E76\u6DFB\u52A0\u9644\u4EF6\u3002"))), /* @__PURE__ */ import_react14.default.createElement("button", { disabled: busy, onClick: () => setMode("import") }, /* @__PURE__ */ import_react14.default.createElement(Glyph, { name: "folder", size: 32 }), /* @__PURE__ */ import_react14.default.createElement("strong", null, l("\u5BFC\u5165\u5DF2\u6709")), /* @__PURE__ */ import_react14.default.createElement("span", null, l("\u4ECE\u672C\u673A\u6587\u4EF6\u6216\u670D\u52A1\u5668\u76EE\u5F55\u8BFB\u53D6\u3002")))) : /* @__PURE__ */ import_react14.default.createElement(import_react14.default.Fragment, null, /* @__PURE__ */ import_react14.default.createElement("nav", { className: "gal-import-tabs", "aria-label": l("\u5BFC\u5165\u6765\u6E90") }, [
      ["browser", l("\u672C\u673A\u6587\u4EF6")],
      ["server", l("\u670D\u52A1\u5668\u76EE\u5F55")]
    ].map(([key, name]) => /* @__PURE__ */ import_react14.default.createElement(
      "button",
      {
        key,
        disabled: busy,
        "aria-pressed": source === key,
        onClick: () => {
          setSource(key);
          clear();
          if (key === "server" && !directory)
            browse(void 0, "root");
        }
      },
      name
    ))), source === "browser" && /* @__PURE__ */ import_react14.default.createElement("div", { className: "gal-import-local" }, /* @__PURE__ */ import_react14.default.createElement("p", null, workflow ? l("\u8BF7\u9009\u62E9\u4E00\u4E2A Workflow .gallery.json \u8D44\u6E90\u5305") : /* @__PURE__ */ import_react14.default.createElement(import_react14.default.Fragment, null, l("\u9009\u62E9\u4E00\u4E2A "), l(label), l(" \u7684 Markdown \u6587\u4EF6\u3001\u5B8C\u6574\u8D44\u6E90\u6587\u4EF6\u5939\uFF0C\u6216 Gallery \u5BFC\u51FA\u7684 JSON \u8D44\u6E90\u5305\u3002"))), /* @__PURE__ */ import_react14.default.createElement("div", null, /* @__PURE__ */ import_react14.default.createElement("label", { className: "gal-upload" }, /* @__PURE__ */ import_react14.default.createElement(Glyph, { name: "file" }), l("\u9009\u62E9\u6587\u4EF6"), /* @__PURE__ */ import_react14.default.createElement(
      "input",
      {
        type: "file",
        accept: workflow ? ".json" : ".md,.json",
        "aria-label": l("\u5BFC\u5165\u672C\u673A\u6587\u4EF6"),
        disabled: busy,
        onChange: (e) => {
          upload(e.target.files);
          e.target.value = "";
        }
      }
    )), !workflow && /* @__PURE__ */ import_react14.default.createElement("label", { className: "gal-upload" }, /* @__PURE__ */ import_react14.default.createElement(Glyph, { name: "folder" }), l("\u9009\u62E9\u6587\u4EF6\u5939"), /* @__PURE__ */ import_react14.default.createElement(
      "input",
      {
        type: "file",
        webkitdirectory: "",
        multiple: true,
        "aria-label": l("\u5BFC\u5165\u672C\u673A\u6587\u4EF6\u5939"),
        disabled: busy,
        onChange: (e) => {
          upload(e.target.files);
          e.target.value = "";
        }
      }
    ))), /* @__PURE__ */ import_react14.default.createElement("p", null, l("\u6587\u4EF6\u6765\u81EA\u5F53\u524D\u6D4F\u89C8\u5668\u6240\u5728\u7684\u7535\u8111\uFF1B\u8BFB\u53D6 DSH \u4E3B\u673A\u4E0A\u7684\u6587\u4EF6\u8BF7\u5207\u6362\u5230\u670D\u52A1\u5668\u76EE\u5F55\u3002"))), source === "server" && /* @__PURE__ */ import_react14.default.createElement("div", { className: "gal-import-server" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "gal-server-toolbar" }, /* @__PURE__ */ import_react14.default.createElement(
      "button",
      {
        "aria-label": l("\u4E0A\u4E00\u7EA7"),
        title: l("\u8FD4\u56DE\u4E0A\u4E00\u7EA7"),
        disabled: busy || !directory || directory.path === directory.parentPath,
        onClick: () => browse(directory.parentPath)
      },
      /* @__PURE__ */ import_react14.default.createElement("span", { "aria-hidden": "true" }, "\u2191")
    ), /* @__PURE__ */ import_react14.default.createElement(
      "div",
      {
        className: "gal-file-location",
        title: directory?.path || l("\u670D\u52A1\u5668\u76EE\u5F55")
      },
      /* @__PURE__ */ import_react14.default.createElement(Glyph, { name: "folder", size: 17 }),
      /* @__PURE__ */ import_react14.default.createElement("span", null, directory?.path || l("\u6B63\u5728\u6253\u5F00\u670D\u52A1\u5668\u76EE\u5F55\u2026"))
    ), /* @__PURE__ */ import_react14.default.createElement(
      "button",
      {
        className: "gal-primary",
        disabled: busy || !directory,
        onClick: () => read(selectedEntry?.path || directory.path)
      },
      /* @__PURE__ */ import_react14.default.createElement(Glyph, { name: "download", size: 16 }),
      l("\u8BFB\u53D6")
    )), /* @__PURE__ */ import_react14.default.createElement("div", { className: "gal-file-columns", "aria-hidden": "true" }, /* @__PURE__ */ import_react14.default.createElement("span", null, l("\u540D\u79F0")), /* @__PURE__ */ import_react14.default.createElement("span", null, l("\u7C7B\u578B"))), /* @__PURE__ */ import_react14.default.createElement(
      "div",
      {
        className: "gal-directory-list",
        role: "listbox",
        "aria-label": l("\u670D\u52A1\u5668\u6587\u4EF6"),
        "aria-busy": busy,
        onClick: (e) => {
          if (!e.target.closest('[role="option"]')) {
            setSelectedEntry(null);
            clear();
          }
        }
      },
      directory?.entries.length ? directory.entries.map((entry, index) => /* @__PURE__ */ import_react14.default.createElement(
        "button",
        {
          type: "button",
          role: "option",
          "aria-selected": selectedEntry?.path === entry.path,
          tabIndex: selectedEntry ? selectedEntry.path === entry.path ? 0 : -1 : index === 0 ? 0 : -1,
          key: entry.path,
          "data-entry-index": index,
          disabled: busy,
          title: entry.name,
          onClick: () => {
            setSelectedEntry(entry);
            clear();
          },
          onDoubleClick: () => {
            if (entry.directory) browse(entry.path);
          },
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              entry.directory ? browse(entry.path) : read(entry.path);
              return;
            }
            if (["ArrowDown", "ArrowUp", "Home", "End"].includes(
              e.key
            )) {
              e.preventDefault();
              const next = e.key === "Home" ? 0 : e.key === "End" ? directory.entries.length - 1 : Math.min(
                directory.entries.length - 1,
                Math.max(
                  0,
                  index + (e.key === "ArrowDown" ? 1 : -1)
                )
              );
              setSelectedEntry(directory.entries[next]);
              clear();
              e.currentTarget.parentElement.querySelector(`[data-entry-index="${next}"]`)?.focus();
            }
          }
        },
        /* @__PURE__ */ import_react14.default.createElement(
          Glyph,
          {
            name: entry.directory ? "folder" : "file",
            size: 18
          }
        ),
        /* @__PURE__ */ import_react14.default.createElement("span", { className: "gal-directory-name" }, entry.name, entry.symlink ? " \u2197" : ""),
        /* @__PURE__ */ import_react14.default.createElement("span", { className: "gal-directory-type" }, entry.directory ? l("\u6587\u4EF6\u5939") : /\.json$/i.test(entry.name) ? l("\u8D44\u6E90\u5305") : "Markdown")
      )) : /* @__PURE__ */ import_react14.default.createElement("div", { className: "gal-directory-empty" }, busy ? l("\u6B63\u5728\u8BFB\u53D6\u76EE\u5F55\u2026") : l("\u6B64\u76EE\u5F55\u6CA1\u6709\u53EF\u5BFC\u5165\u7684\u6587\u4EF6\u6216\u6587\u4EF6\u5939"))
    ), /* @__PURE__ */ import_react14.default.createElement("div", { className: "gal-file-status" }, /* @__PURE__ */ import_react14.default.createElement("span", null, selectedEntry ? l("\u5DF2\u9009\u4E2D\uFF1A{0}", selectedEntry.name) : l("{0} \u9879", directory?.entries.length ?? 0)), /* @__PURE__ */ import_react14.default.createElement("span", null, l(workflow ? "\u9009\u62E9\u4E00\u4E2A\u8D44\u6E90\u5305\uFF0C\u6216\u8BFB\u53D6\u4EC5\u542B\u4E00\u4E2A .gallery.json \u7684\u76EE\u5F55" : "\u53CC\u51FB\u6587\u4EF6\u5939\u8FDB\u5165 \xB7 \u672A\u9009\u4E2D\u65F6\u8BFB\u53D6\u5F53\u524D\u76EE\u5F55")))), !workflow && /* @__PURE__ */ import_react14.default.createElement("p", { className: "gal-import-hint" }, l(label), l(" \u4E3B\u6587\u4EF6\u4F1A\u81EA\u52A8\u8BC6\u522B\uFF1B"), type === "skill" ? "references / scripts / assets" : l("references / assets \u53CA config.json"), " ", l("\u968F\u8D44\u6E90\u5E26\u5165\u3002\u5BFC\u5165\u53EA\u8BFB\u53D6\u5185\u5BB9\uFF0C\u4E0D\u6267\u884C\u6587\u4EF6\u3002")), busy && /* @__PURE__ */ import_react14.default.createElement("p", { role: "status" }, l("\u6B63\u5728\u8BFB\u53D6\u8D44\u6E90\u2026")), result && /* @__PURE__ */ import_react14.default.createElement("section", { className: "gal-import-preview", "aria-label": l("\u5BFC\u5165\u9884\u89C8") }, /* @__PURE__ */ import_react14.default.createElement("h3", null, /* @__PURE__ */ import_react14.default.createElement(Glyph, { name: "check" }), l("\u5DF2\u8BFB\u53D6 \xB7 "), result.resource.name), /* @__PURE__ */ import_react14.default.createElement("p", null, result.resource.description || l("\u63CF\u8FF0\u5C1A\u672A\u586B\u5199\uFF0C\u53EF\u5728\u4E0B\u4E00\u6B65\u8865\u5145\u3002")), /* @__PURE__ */ import_react14.default.createElement("div", { className: "gal-import-files" }, result.resource.files.map((f) => /* @__PURE__ */ import_react14.default.createElement("div", { key: f.path }, /* @__PURE__ */ import_react14.default.createElement(Glyph, { name: "file", size: 15 }), /* @__PURE__ */ import_react14.default.createElement("span", null, f.path)))), result.warnings?.length > 0 && /* @__PURE__ */ import_react14.default.createElement("details", { open: true }, /* @__PURE__ */ import_react14.default.createElement("summary", null, l("\u9700\u8981\u786E\u8BA4\u7684\u5185\u5BB9\uFF08"), result.warnings.length, "\uFF09"), result.warnings.map((text3, i) => /* @__PURE__ */ import_react14.default.createElement("p", { key: i }, text3))))), error && /* @__PURE__ */ import_react14.default.createElement("p", { role: "alert", className: "gal-error" }, l(error))),
    /* @__PURE__ */ import_react14.default.createElement("footer", { className: "gal-dialog-footer" }, /* @__PURE__ */ import_react14.default.createElement(
      "button",
      {
        disabled: busy,
        onClick: mode === "choose" ? onClose : () => {
          setMode("choose");
          clear();
        }
      },
      mode === "choose" ? l("\u53D6\u6D88") : l("\u8FD4\u56DE")
    ), mode === "import" && /* @__PURE__ */ import_react14.default.createElement(
      "button",
      {
        className: "gal-primary",
        disabled: busy || !result,
        onClick: () => onImported(result.resource)
      },
      l(workflow ? "\u6253\u5F00\u753B\u5E03" : "\u8FDB\u5165\u521B\u5EFA\u5411\u5BFC"),
      /* @__PURE__ */ import_react14.default.createElement(Glyph, { name: "arrow" })
    ))
  ));
}

// src/client/skill-wizard.jsx
var import_react15 = __toESM(require("react"), 1);
var steps3 = ["\u57FA\u672C\u4FE1\u606F", "\u7F16\u5199\u6307\u5F15", "\u68C0\u67E5\u4FDD\u5B58"];
var folders = [
  ["references", "\u53C2\u8003\u8D44\u6599", "\u6267\u884C\u65F6\u9700\u8981\u67E5\u9605\u7684\u6587\u6863", "file"],
  ["scripts", "\u8F85\u52A9\u811A\u672C", "\u6267\u884C\u4EFB\u52A1\u9700\u8981\u8FD0\u884C\u7684\u4EE3\u7801", "settings"],
  ["assets", "\u7D20\u6750\u6A21\u677F", "\u6A21\u677F\u3001\u56FE\u7247\u53CA\u5176\u4ED6\u7D20\u6750", "folder"]
];
function Preview({ text: text3 }) {
  return /* @__PURE__ */ import_react15.default.createElement("div", { className: "gal-skill-preview" }, text3.split("\n").map((line, i) => {
    if (/^### /.test(line)) return /* @__PURE__ */ import_react15.default.createElement("h4", { key: i }, line.slice(4));
    if (/^## /.test(line)) return /* @__PURE__ */ import_react15.default.createElement("h3", { key: i }, line.slice(3));
    if (/^# /.test(line)) return /* @__PURE__ */ import_react15.default.createElement("h2", { key: i }, line.slice(2));
    return /* @__PURE__ */ import_react15.default.createElement("p", { key: i }, line || "\xA0");
  }));
}
function SkillWizard({ resource, importedResource, onClose, onSave }) {
  const l = useGalleryText();
  const draft = resource || importedResource;
  const [cover, setCover] = (0, import_react15.useState)(draft?.metadata?.cover ?? "");
  const [initial2] = (0, import_react15.useState)(() => readSkill(draft));
  const [step, setStep] = (0, import_react15.useState)(0), [name, setName] = (0, import_react15.useState)(() => initial2.name || createResourceIdentifier("skill")), [displayName, setDisplayName] = (0, import_react15.useState)(draft?.name || ""), [description, setDescription] = (0, import_react15.useState)(initial2.description), [body, setBody] = (0, import_react15.useState)(initial2.body), [files, setFiles] = (0, import_react15.useState)(initial2.files), [tags, setTags] = (0, import_react15.useState)((draft?.tags || []).join(", ")), [active, setActive] = (0, import_react15.useState)(-1), [preview, setPreview] = (0, import_react15.useState)(false), [error, setError] = (0, import_react15.useState)(""), [busy, setBusy] = (0, import_react15.useState)(false);
  const heading = (0, import_react15.useRef)(null);
  (0, import_react15.useEffect)(() => {
    heading.current?.focus();
  }, [step]);
  const linkedBody = syncSkillAttachments(body, files);
  const document2 = skillDocument(
    name,
    description,
    linkedBody,
    initial2.frontmatter
  );
  (0, import_react15.useEffect)(() => {
    setBody((value) => syncSkillAttachments(value, files));
  }, [files]);
  const parsedTags = [
    ...new Set(
      tags.split(/[,，]/).map((tag) => tag.trim()).filter(Boolean)
    )
  ];
  const dirty = useDraftChanges({ name, displayName, description, body: linkedBody, files, tags: parsedTags, cover }, Boolean(importedResource));
  const requestClose = () => onClose(dirty);
  const issues = [
    ...parsedTags.length > 20 ? [l("\u6700\u591A\u6DFB\u52A0 20 \u4E2A\u6807\u7B7E\u3002")] : [],
    ...parsedTags.some((tag) => tag.length > 40) ? [l("\u6BCF\u4E2A\u6807\u7B7E\u6700\u591A 40 \u4E2A\u5B57\u7B26\u3002")] : [],
    ...!displayName.trim() || displayName.length > 160 ? [l("\u8BF7\u586B\u5199\u540D\u79F0\uFF0C\u6700\u591A 160 \u5B57\u7B26\u3002")] : [],
    ...initial2.error ? [initial2.error] : [],
    ...skillIssues(name, description, linkedBody, files)
  ];
  const basicValid = !!displayName.trim() && displayName.length <= 160 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) && name.length <= 64 && !!description.trim() && description.length <= 1024;
  const bodyValid = !!body.trim() && body !== SKILL_TEMPLATE;
  function go(next) {
    setError("");
    setStep(next);
  }
  async function upload(folder, list) {
    setBusy(true);
    setError("");
    try {
      const incoming = [];
      if (files.length + list.length > 99)
        throw new Error(l("\u6700\u591A\u6DFB\u52A0 99 \u4E2A\u9644\u5C5E\u6587\u4EF6\u3002"));
      if ([...list].reduce((sum, f) => sum + f.size, 0) > 5 * 1024 * 1024)
        throw new Error(l("\u4E0A\u4F20\u6587\u4EF6\u603B\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 5 MiB\u3002"));
      for (const file of list) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        let content, encoding;
        try {
          content = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
          if (content.includes("\0")) throw new Error();
          encoding = "utf8";
        } catch {
          let raw = "";
          for (const b of bytes) raw += String.fromCharCode(b);
          content = btoa(raw);
          encoding = "base64";
        }
        incoming.push({ path: `${folder}/${file.name}`, encoding, content });
      }
      const merged = [...files, ...incoming];
      const errors = skillIssues(name, description, body, merged).filter(
        (e) => !e.startsWith("\u5F15\u7528\u7684\u6587\u4EF6")
      );
      if (errors.length) throw new Error(errors.join("\n"));
      setFiles(merged);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  function newFile(folder) {
    let n = 1, path;
    do {
      path = `${folder}/untitled-${n++}.${folder === "scripts" ? "py" : "md"}`;
    } while (files.some((f) => f.path === path));
    setFiles([...files, { path, encoding: "utf8", content: "" }]);
    setActive(files.length);
  }
  async function save() {
    if (issues.length) return;
    setBusy(true);
    setError("");
    try {
      await onSave({
        type: "skill",
        name: displayName.trim(),
        description: description.trim(),
        tags: parsedTags,
        metadata: withResourceCover(draft?.metadata, cover),
        references: resource?.references || [],
        files: [
          { path: "SKILL.md", encoding: "utf8", content: document2 },
          ...files
        ]
      });
    } catch (e) {
      setError(e?.rpcError?.message || e.message || String(e));
      setBusy(false);
    }
  }
  const current = files[active];
  return /* @__PURE__ */ import_react15.default.createElement(Modal, { onClose: () => !busy && requestClose() }, /* @__PURE__ */ import_react15.default.createElement(
    "section",
    {
      className: "gal-dialog gal-skill-wizard",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": resource ? l("\u7F16\u8F91 Skill") : l("\u65B0\u5EFA Skill"),
      tabIndex: -1
    },
    /* @__PURE__ */ import_react15.default.createElement("header", { className: "gal-dialog-head" }, /* @__PURE__ */ import_react15.default.createElement("h2", null, /* @__PURE__ */ import_react15.default.createElement(Glyph, { name: "skill" }), " ", resource ? l("\u7F16\u8F91 Skill") : l("\u65B0\u5EFA Skill")), /* @__PURE__ */ import_react15.default.createElement("button", { "aria-label": l("\u5173\u95ED\u7F16\u8F91"), disabled: busy, onClick: requestClose }, /* @__PURE__ */ import_react15.default.createElement(Glyph, { name: "close" }))),
    /* @__PURE__ */ import_react15.default.createElement("nav", { className: "gal-skill-steps gal-three-steps", "aria-label": l("\u521B\u5EFA\u8FDB\u5EA6") }, steps3.map((title, i) => /* @__PURE__ */ import_react15.default.createElement(
      "button",
      {
        key: title,
        disabled: busy || i > 0 && !basicValid || i > 1 && !bodyValid,
        "aria-current": step === i ? "step" : void 0,
        onClick: () => go(i)
      },
      /* @__PURE__ */ import_react15.default.createElement("span", null, i < step ? "\u2713" : i + 1),
      l(title)
    ))),
    /* @__PURE__ */ import_react15.default.createElement("div", { className: "gal-dialog-body gal-skill-layout" }, /* @__PURE__ */ import_react15.default.createElement("main", null, /* @__PURE__ */ import_react15.default.createElement("h3", { ref: heading, tabIndex: -1 }, l(steps3[step])), step === 0 && /* @__PURE__ */ import_react15.default.createElement(ResourceBasics, { name: displayName, onName: setDisplayName, description, onDescription: setDescription, identifier: name, onIdentifier: setName, busy }), step === 1 && /* @__PURE__ */ import_react15.default.createElement("div", { className: "gal-skill-fields" }, /* @__PURE__ */ import_react15.default.createElement("p", null, l("\u5199\u6E05\u9002\u7528\u573A\u666F\u3001\u6267\u884C\u6B65\u9AA4\u548C\u4EA4\u4ED8\u7ED3\u679C\uFF0C\u53EF\u4EE5\u9644\u4E0A\u8F93\u5165\u4E0E\u8F93\u51FA\u793A\u4F8B\u3002")), /* @__PURE__ */ import_react15.default.createElement(
      "button",
      {
        "aria-pressed": preview,
        onClick: () => setPreview(!preview)
      },
      preview ? l("\u7EE7\u7EED\u7F16\u8F91") : l("\u9884\u89C8\u6B63\u6587")
    ), preview ? /* @__PURE__ */ import_react15.default.createElement(Preview, { text: body }) : /* @__PURE__ */ import_react15.default.createElement("label", null, l("\u6267\u884C\u6307\u5F15"), /* @__PURE__ */ import_react15.default.createElement(
      "textarea",
      {
        "aria-label": l("\u6267\u884C\u6307\u5F15"),
        className: "gal-skill-code",
        rows: 15,
        value: body,
        onChange: (e) => setBody(e.target.value)
      }
    )), /* @__PURE__ */ import_react15.default.createElement("details", { className: "gal-skill-fields" }, /* @__PURE__ */ import_react15.default.createElement("summary", null, l("\u9644\u5C5E\u6587\u4EF6\u4E0E\u9009\u9879 \xB7 "), files.length, l(" \u4E2A\u9644\u4EF6")), /* @__PURE__ */ import_react15.default.createElement("div", { className: "gal-skill-folders" }, folders.map(([folder, title, hint, icon]) => /* @__PURE__ */ import_react15.default.createElement(
      "section",
      {
        key: folder,
        className: "gal-skill-folder",
        onDragOver: (e) => e.preventDefault(),
        onDrop: (e) => {
          e.preventDefault();
          if (!busy) upload(folder, e.dataTransfer.files);
        }
      },
      /* @__PURE__ */ import_react15.default.createElement(Glyph, { name: icon, size: 28 }),
      /* @__PURE__ */ import_react15.default.createElement("h3", null, l(title)),
      /* @__PURE__ */ import_react15.default.createElement("code", null, folder, "/"),
      /* @__PURE__ */ import_react15.default.createElement("p", null, l(hint)),
      /* @__PURE__ */ import_react15.default.createElement("label", { className: "gal-upload" }, l("\u4E0A\u4F20\u6216\u62D6\u5165"), /* @__PURE__ */ import_react15.default.createElement(
        "input",
        {
          "aria-label": l("\u4E0A\u4F20{0}", l(title)),
          type: "file",
          multiple: true,
          disabled: busy,
          onChange: (e) => {
            upload(folder, e.target.files);
            e.target.value = "";
          }
        }
      )),
      /* @__PURE__ */ import_react15.default.createElement(
        "button",
        {
          disabled: busy || files.length >= 99,
          onClick: () => newFile(folder)
        },
        l("\u65B0\u5EFA\u6587\u4EF6")
      ),
      /* @__PURE__ */ import_react15.default.createElement("span", null, files.filter((f) => f.path.startsWith(folder + "/")).length, " ", l("\u4E2A\u6587\u4EF6"))
    ))), /* @__PURE__ */ import_react15.default.createElement("div", { className: "gal-skill-attachments" }, files.length > 0 && /* @__PURE__ */ import_react15.default.createElement("div", { className: "gal-skill-filelist" }, files.map((f, i) => /* @__PURE__ */ import_react15.default.createElement("div", { key: i }, /* @__PURE__ */ import_react15.default.createElement(
      "button",
      {
        onClick: () => setActive(i),
        "aria-pressed": active === i
      },
      /* @__PURE__ */ import_react15.default.createElement(Glyph, { name: "file" }),
      f.path
    ), /* @__PURE__ */ import_react15.default.createElement(
      "button",
      {
        "aria-label": l("\u5220\u9664 {0}", f.path),
        disabled: busy,
        onClick: () => {
          setFiles(files.filter((_, j) => i !== j));
          setActive(-1);
        }
      },
      /* @__PURE__ */ import_react15.default.createElement(Glyph, { name: "close" })
    )))), current && /* @__PURE__ */ import_react15.default.createElement("fieldset", { disabled: busy, className: "gal-skill-fields" }, /* @__PURE__ */ import_react15.default.createElement("label", null, l("\u6587\u4EF6\u8DEF\u5F84"), /* @__PURE__ */ import_react15.default.createElement(
      "input",
      {
        value: current.path,
        onChange: (e) => setFiles(
          files.map(
            (f, i) => i === active ? { ...f, path: e.target.value } : f
          )
        )
      }
    )), current.encoding === "utf8" ? /* @__PURE__ */ import_react15.default.createElement("label", null, l("\u6587\u4EF6\u5185\u5BB9"), /* @__PURE__ */ import_react15.default.createElement(
      "textarea",
      {
        "aria-label": l("\u6587\u4EF6\u5185\u5BB9"),
        rows: 8,
        value: current.content,
        onChange: (e) => setFiles(
          files.map(
            (f, i) => i === active ? { ...f, content: e.target.value } : f
          )
        )
      }
    )) : /* @__PURE__ */ import_react15.default.createElement("p", null, l("\u4E8C\u8FDB\u5236\u9644\u4EF6\u5C06\u539F\u6837\u4FDD\u5B58\u3002")))))), step === 2 && /* @__PURE__ */ import_react15.default.createElement("div", { className: "gal-skill-fields" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "gal-skill-summary" }, /* @__PURE__ */ import_react15.default.createElement(Glyph, { name: "skill", size: 36 }), /* @__PURE__ */ import_react15.default.createElement("h2", null, name), /* @__PURE__ */ import_react15.default.createElement("p", null, description), /* @__PURE__ */ import_react15.default.createElement("span", null, files.length + 1, l(" \u4E2A\u6587\u4EF6 \xB7 \u6574\u4F53\u4FDD\u5B58"))), /* @__PURE__ */ import_react15.default.createElement(
      ResourceCoverPicker,
      {
        resource: {
          type: "skill",
          name,
          description,
          tags: tags.split(/[,，]/),
          cover
        },
        onChange: setCover
      }
    ), /* @__PURE__ */ import_react15.default.createElement("label", null, l("\u6807\u7B7E\uFF08\u9009\u586B\uFF09"), /* @__PURE__ */ import_react15.default.createElement(
      "input",
      {
        "aria-label": l("\u6807\u7B7E"),
        value: tags,
        onChange: (e) => setTags(e.target.value),
        placeholder: l("\u4F8B\u5982\uFF1A\u5F00\u53D1\uFF0C\u4EE3\u7801\u5BA1\u67E5")
      }
    )), /* @__PURE__ */ import_react15.default.createElement("p", null, l("\u7528\u9017\u53F7\u5206\u9694\uFF0C\u6700\u591A 20 \u4E2A\u6807\u7B7E\u3002")), !!parsedTags.length && /* @__PURE__ */ import_react15.default.createElement("div", { className: "gal-tags" }, parsedTags.map((tag) => /* @__PURE__ */ import_react15.default.createElement("span", { key: tag }, tag))), issues.length ? /* @__PURE__ */ import_react15.default.createElement("div", { role: "alert", className: "gal-error" }, issues.map((x) => /* @__PURE__ */ import_react15.default.createElement("p", { key: x }, l(x)))) : /* @__PURE__ */ import_react15.default.createElement("p", { className: "gal-skill-ok" }, l("\u2713 \u683C\u5F0F\u68C0\u67E5\u901A\u8FC7\uFF0C\u53EF\u4EE5\u4FDD\u5B58")), /* @__PURE__ */ import_react15.default.createElement("details", null, /* @__PURE__ */ import_react15.default.createElement("summary", null, l("\u67E5\u770B SKILL.md")), /* @__PURE__ */ import_react15.default.createElement("pre", { className: "gal-skill-preview" }, document2))), error && /* @__PURE__ */ import_react15.default.createElement("p", { role: "alert", className: "gal-error" }, l(error))), /* @__PURE__ */ import_react15.default.createElement("details", { open: true, className: "gal-skill-tree" }, /* @__PURE__ */ import_react15.default.createElement("summary", null, l("\u6587\u4EF6\u7ED3\u6784")), /* @__PURE__ */ import_react15.default.createElement("strong", null, /* @__PURE__ */ import_react15.default.createElement(Glyph, { name: "folder" }), " ", name || "my-skill", "/"), /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement(Glyph, { name: "file" }), " SKILL.md"), folders.map(
      ([folder]) => files.some((f) => f.path.startsWith(folder + "/")) && /* @__PURE__ */ import_react15.default.createElement("div", { key: folder }, /* @__PURE__ */ import_react15.default.createElement("strong", null, /* @__PURE__ */ import_react15.default.createElement(Glyph, { name: "folder" }), " ", folder, "/"), files.filter((f) => f.path.startsWith(folder + "/")).map((f, i) => /* @__PURE__ */ import_react15.default.createElement("div", { className: "gal-skill-leaf", key: i }, /* @__PURE__ */ import_react15.default.createElement(Glyph, { name: "file" }), f.path.slice(folder.length + 1))))
    ))),
    /* @__PURE__ */ import_react15.default.createElement("footer", { className: "gal-skill-footer" }, /* @__PURE__ */ import_react15.default.createElement("button", { disabled: busy, onClick: step ? () => go(step - 1) : requestClose }, step ? l("\u4E0A\u4E00\u6B65") : l("\u53D6\u6D88")), step < 2 ? /* @__PURE__ */ import_react15.default.createElement(
      "button",
      {
        className: "gal-primary",
        disabled: busy || step === 0 && !basicValid || step === 1 && !bodyValid,
        onClick: () => go(step + 1)
      },
      l("\u4E0B\u4E00\u6B65"),
      /* @__PURE__ */ import_react15.default.createElement(Glyph, { name: "arrow" })
    ) : /* @__PURE__ */ import_react15.default.createElement(
      "button",
      {
        className: "gal-primary",
        disabled: busy || !!issues.length,
        onClick: save
      },
      busy ? l("\u4FDD\u5B58\u4E2D\u2026") : l("\u4FDD\u5B58 Skill")
    ))
  ));
}

// src/client/brand-icon.jsx
var import_react16 = __toESM(require("react"), 1);
function BrandIcon({ size = 20 }) {
  const gradientId = `gal-aurora-${(0, import_react16.useId)().replace(/:/g, "")}`;
  const paint = `url(#${gradientId})`;
  return /* @__PURE__ */ import_react16.default.createElement(
    "svg",
    {
      className: "gal-brand-icon",
      width: size,
      height: size,
      viewBox: "3 2.5 26 26",
      fill: "none",
      "aria-hidden": "true",
      focusable: "false"
    },
    /* @__PURE__ */ import_react16.default.createElement("defs", null, /* @__PURE__ */ import_react16.default.createElement("linearGradient", { id: gradientId, x1: "16", y1: "26", x2: "16", y2: "5", gradientUnits: "userSpaceOnUse" }, /* @__PURE__ */ import_react16.default.createElement("stop", { offset: "0", stopColor: "#12d9af" }), /* @__PURE__ */ import_react16.default.createElement("stop", { offset: "0.48", stopColor: "#35abff" }), /* @__PURE__ */ import_react16.default.createElement("stop", { offset: "1", stopColor: "#9e6aff" }))),
    /* @__PURE__ */ import_react16.default.createElement(
      "path",
      {
        d: "M8 12h16l1 14H7l1-14Z",
        stroke: paint,
        strokeWidth: "1.8",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ import_react16.default.createElement(
      "path",
      {
        d: "M12 12V9a4 4 0 0 1 8 0v3",
        stroke: paint,
        strokeWidth: "1.8",
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ import_react16.default.createElement("rect", { x: "11", y: "16", width: "4", height: "3", rx: ".8", fill: paint }),
    /* @__PURE__ */ import_react16.default.createElement("rect", { x: "17", y: "16", width: "4", height: "3", rx: ".8", fill: paint }),
    /* @__PURE__ */ import_react16.default.createElement("rect", { x: "11", y: "21", width: "4", height: "3", rx: ".8", fill: paint }),
    /* @__PURE__ */ import_react16.default.createElement("rect", { x: "17", y: "21", width: "4", height: "3", rx: ".8", fill: paint })
  );
}

// src/client/theme.mjs
var THEME_KEY = "dsh-gallery-theme";
var THEMES = [
  { id: "system", label: "\u8DDF\u968F\u7CFB\u7EDF", hint: "\u5F53\u524D Gallery \u5916\u89C2" },
  { id: "atelier", label: "\u58A8\u7EFF\u9EC4\u94DC", hint: "\u6DF1\u8272\u5C55\u5385" },
  { id: "folio", label: "\u7EB8\u5883 \xB7 Paper", hint: "\u56FE\u5F62\u5C01\u9762\u3001\u5206\u7C7B\u699C\u5355\u4E0E\u4FA7\u8FB9\u8BE6\u60C5" },
  { id: "paper", label: "\u6696\u7EB8", hint: "\u67D4\u548C\u6D45\u8272" },
  { id: "comic", label: "\u6F2B\u753B\u5370\u5237", hint: "\u7C97\u58A8\u5206\u955C\u4E0E\u5F69\u8272\u7F51\u70B9" },
  { id: "astral", label: "\u938F\u91D1\u661F\u7A79", hint: "\u661F\u8F68\u3001\u6D41\u661F\u4E0E\u5B9D\u77F3\u699C\u5355" },
  { id: "neon", label: "\u9713\u8679\u73BB\u7483", hint: "\u6C89\u6D78\u5F0F\u8D44\u6E90\u821E\u53F0" },
  { id: "anime", label: "\u6B21\u5143\u653E\u6620\u5BA4", hint: "\u732B\u8033\u8033\u673A\u3001\u6F2B\u753B\u5206\u955C\u4E0E\u50CF\u7D20\u661F\u5149" },
  { id: "teyvat", label: "\u539F\u795E \xB7 \u5192\u9669\u624B\u518C", hint: "\u661F\u7A7A\u3001\u7F8A\u76AE\u7EB8\u4E0E\u5143\u7D20\u7EB9\u7AE0" }
];
function loadTheme(storage) {
  try {
    const value = storage?.getItem(THEME_KEY);
    return THEMES.some((theme) => theme.id === value) ? value : "system";
  } catch {
    return "system";
  }
}
function saveTheme(storage, theme) {
  if (!THEMES.some((item) => item.id === theme)) return false;
  try {
    storage?.setItem(THEME_KEY, theme);
  } catch {
  }
  return true;
}

// src/client/anime-mascot.jsx
var import_react17 = __toESM(require("react"), 1);
function AnimeMascot() {
  return /* @__PURE__ */ import_react17.default.createElement("svg", { className: "gal-anime-mascot", viewBox: "0 0 240 180", fill: "none", "aria-hidden": "true", focusable: "false" }, /* @__PURE__ */ import_react17.default.createElement("g", { stroke: "#342448", strokeWidth: "3", strokeLinejoin: "round" }, /* @__PURE__ */ import_react17.default.createElement("path", { d: "M52 164c-12-42-8-92 25-112l-7-34 36 17c25-5 42-1 58 10l28-19-2 43c19 26 16 64 3 95", fill: "#b9a8f0" }), /* @__PURE__ */ import_react17.default.createElement("path", { d: "m76 27 7 27 17-12zM183 37l-20 17 18 13z", fill: "#ffaccf" }), /* @__PURE__ */ import_react17.default.createElement("path", { d: "M74 90c0-36 82-39 90 0v29c-2 34-70 40-88 4z", fill: "#ffe9e3" }), /* @__PURE__ */ import_react17.default.createElement("path", { d: "M68 100c-2-45 14-58 47-56 35-3 58 19 56 56l-23-29-14 23-9-27-24 29-1-21-25 32", fill: "#d9caff" }), /* @__PURE__ */ import_react17.default.createElement("path", { d: "M78 157c8-15 26-19 43-19s35 6 44 21l9 21H67z", fill: "#42426b" }), /* @__PURE__ */ import_react17.default.createElement("path", { d: "m101 143 20 18 20-18M117 161l-5 19m14-19 6 19", stroke: "#92efe1" }), /* @__PURE__ */ import_react17.default.createElement("path", { d: "M61 99V84c0-63 119-63 119 0v16", stroke: "#93efe1", strokeWidth: "9" }), /* @__PURE__ */ import_react17.default.createElement("rect", { x: "54", y: "90", width: "19", height: "37", rx: "8", fill: "#ff9eca" }), /* @__PURE__ */ import_react17.default.createElement("rect", { x: "169", y: "90", width: "19", height: "37", rx: "8", fill: "#ff9eca" }), /* @__PURE__ */ import_react17.default.createElement("path", { d: "M177 126c0 12-8 17-25 17", stroke: "#93efe1" }), /* @__PURE__ */ import_react17.default.createElement("ellipse", { cx: "101", cy: "111", rx: "7", ry: "12", fill: "#6658a6" }), /* @__PURE__ */ import_react17.default.createElement("ellipse", { cx: "141", cy: "111", rx: "7", ry: "12", fill: "#6658a6" }), /* @__PURE__ */ import_react17.default.createElement("path", { d: "m115 129 6 4 6-4", strokeLinecap: "round" })), /* @__PURE__ */ import_react17.default.createElement("g", { fill: "#fff" }, /* @__PURE__ */ import_react17.default.createElement("circle", { cx: "99", cy: "107", r: "3" }), /* @__PURE__ */ import_react17.default.createElement("circle", { cx: "139", cy: "107", r: "3" })), /* @__PURE__ */ import_react17.default.createElement("g", { fill: "#ff9ec8", opacity: ".65" }, /* @__PURE__ */ import_react17.default.createElement("ellipse", { cx: "87", cy: "125", rx: "8", ry: "4" }), /* @__PURE__ */ import_react17.default.createElement("ellipse", { cx: "154", cy: "125", rx: "8", ry: "4" })), /* @__PURE__ */ import_react17.default.createElement("path", { d: "m28 48 4 12 12 4-12 4-4 12-4-12-12-4 12-4zM214 107l3 9 9 3-9 3-3 9-3-9-9-3 9-3z", fill: "#94efdf" }), /* @__PURE__ */ import_react17.default.createElement("path", { d: "m202 58 4 7 8 2-6 6 1 8-7-4-8 4 2-8-6-6 8-2z", fill: "#ffb0d5" }));
}

// src/client/paper-browser.jsx
var import_react18 = __toESM(require("react"), 1);
var TYPES = {
  skill: { name: "Skill", color: "#8063ad", tint: "#ede7f7" },
  agent: { name: "Agent", color: "#4f7fa9", tint: "#e3edf6" },
  mcp: { name: "MCP", color: "#418b79", tint: "#e1f0eb" },
  workflow: { name: "Workflow", color: "#b57c42", tint: "#f4e8db" }
};
var author = (r, l) => r.creator?.username || l("\u672A\u8BB0\u5F55");
var count = (r, l) => (r.usageCount ?? 0).toLocaleString(l.language);
var palette = (r) => ({
  "--pb-color": TYPES[r.type]?.color,
  "--pb-tint": TYPES[r.type]?.tint
});
var date = (value, l) => value ? new Date(value).toLocaleDateString(l.language) : l("\u672A\u8BB0\u5F55");
function PaperCover({ resource, className = "" }) {
  return /* @__PURE__ */ import_react18.default.createElement("div", { className: `pb-cover ${className}`, style: palette(resource) }, /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-cover-label" }, resource.type.toUpperCase(), " / GALLERY"), /* @__PURE__ */ import_react18.default.createElement(PaperArt, { type: resource.type }), /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-cover-code" }, TYPES[resource.type]?.name, " COLLECTION"));
}
function PaperArt({ type }) {
  const c = TYPES[type]?.color || "#8063ad";
  return /* @__PURE__ */ import_react18.default.createElement(
    "svg",
    {
      viewBox: "0 0 360 170",
      preserveAspectRatio: "xMidYMid meet",
      "aria-hidden": "true",
      fill: "none"
    },
    type === "skill" && /* @__PURE__ */ import_react18.default.createElement(import_react18.default.Fragment, null, /* @__PURE__ */ import_react18.default.createElement("circle", { cx: "235", cy: "73", r: "65", fill: c, opacity: ".08" }), /* @__PURE__ */ import_react18.default.createElement("g", { transform: "translate(116 22) rotate(-8 60 60)" }, /* @__PURE__ */ import_react18.default.createElement(
      "rect",
      {
        x: "-17",
        y: "13",
        width: "96",
        height: "103",
        rx: "7",
        fill: c,
        opacity: ".13"
      }
    ), /* @__PURE__ */ import_react18.default.createElement("rect", { width: "96", height: "110", rx: "7", fill: "#fff" }), /* @__PURE__ */ import_react18.default.createElement(
      "rect",
      {
        x: "16",
        y: "17",
        width: "25",
        height: "7",
        rx: "3",
        fill: c,
        opacity: ".6"
      }
    ), /* @__PURE__ */ import_react18.default.createElement(
      "path",
      {
        d: "M16 43h62M16 56h45M16 69h62M16 82h35",
        stroke: c,
        strokeWidth: "3",
        opacity: ".35"
      }
    ), /* @__PURE__ */ import_react18.default.createElement("circle", { cx: "87", cy: "92", r: "22", fill: c }), /* @__PURE__ */ import_react18.default.createElement("path", { d: "m78 92 7 7 13-15", stroke: "white", strokeWidth: "3" }))),
    type === "agent" && /* @__PURE__ */ import_react18.default.createElement(import_react18.default.Fragment, null, /* @__PURE__ */ import_react18.default.createElement("ellipse", { cx: "180", cy: "136", rx: "66", ry: "8", fill: c, opacity: ".1" }), /* @__PURE__ */ import_react18.default.createElement("circle", { cx: "180", cy: "77", r: "64", stroke: c, strokeOpacity: ".12" }), /* @__PURE__ */ import_react18.default.createElement(
      "path",
      {
        d: "M124 145c2-33 27-47 56-47s54 14 56 47",
        fill: c,
        opacity: ".3"
      }
    ), /* @__PURE__ */ import_react18.default.createElement("circle", { cx: "180", cy: "62", r: "34", fill: "white" }), /* @__PURE__ */ import_react18.default.createElement(
      "path",
      {
        d: "M148 60c-2-25 30-49 55-29 10 8 13 20 10 35-7-4-16-14-18-22-10 12-28 17-47 16",
        fill: c
      }
    ), /* @__PURE__ */ import_react18.default.createElement("path", { d: "M167 77c7 7 16 7 24 0", stroke: c, strokeWidth: "2" }), /* @__PURE__ */ import_react18.default.createElement("circle", { cx: "169", cy: "65", r: "2", fill: c }), /* @__PURE__ */ import_react18.default.createElement("circle", { cx: "192", cy: "65", r: "2", fill: c }), /* @__PURE__ */ import_react18.default.createElement(
      "path",
      {
        d: "m245 33 3 9 10 3-10 3-3 10-3-10-10-3 10-3z",
        fill: c,
        opacity: ".6"
      }
    )),
    type === "mcp" && /* @__PURE__ */ import_react18.default.createElement("g", { stroke: c }, /* @__PURE__ */ import_react18.default.createElement(
      "path",
      {
        d: "M105 100 163 49l80 20-39 58-99-27 138-31M163 49l41 78",
        strokeWidth: "1.6",
        opacity: ".4"
      }
    ), /* @__PURE__ */ import_react18.default.createElement("circle", { cx: "163", cy: "49", r: "13", fill: "#fff" }), /* @__PURE__ */ import_react18.default.createElement("circle", { cx: "105", cy: "100", r: "17", fill: c, stroke: "none" }), /* @__PURE__ */ import_react18.default.createElement("circle", { cx: "243", cy: "69", r: "22", fill: "#fff" }), /* @__PURE__ */ import_react18.default.createElement("circle", { cx: "204", cy: "127", r: "9", fill: c, stroke: "none" }), /* @__PURE__ */ import_react18.default.createElement("circle", { cx: "243", cy: "69", r: "10", strokeDasharray: "2 3" }), /* @__PURE__ */ import_react18.default.createElement("circle", { cx: "174", cy: "83", r: "65", opacity: ".15" })),
    type === "workflow" && /* @__PURE__ */ import_react18.default.createElement(import_react18.default.Fragment, null, /* @__PURE__ */ import_react18.default.createElement(
      "path",
      {
        d: "M90 65h85v54h82M175 65h82",
        stroke: c,
        strokeWidth: "2",
        opacity: ".5"
      }
    ), /* @__PURE__ */ import_react18.default.createElement("g", { fill: "white" }, /* @__PURE__ */ import_react18.default.createElement("rect", { x: "53", y: "42", width: "78", height: "44", rx: "8" }), /* @__PURE__ */ import_react18.default.createElement("rect", { x: "215", y: "42", width: "78", height: "44", rx: "8" })), /* @__PURE__ */ import_react18.default.createElement("path", { d: "m237 98 23 22-23 22-23-22z", fill: c }), /* @__PURE__ */ import_react18.default.createElement("circle", { cx: "77", cy: "64", r: "7", fill: c, opacity: ".5" }), /* @__PURE__ */ import_react18.default.createElement(
      "path",
      {
        d: "M92 59h24M92 68h16M230 59h48M230 69h30",
        stroke: c,
        strokeWidth: "3",
        opacity: ".35"
      }
    ), /* @__PURE__ */ import_react18.default.createElement("path", { d: "m235 114 4 5-4 5", stroke: "white", strokeWidth: "2" }))
  );
}
function PaperCard({ resource: r, busy, onOpen }) {
  const l = useGalleryText();
  return /* @__PURE__ */ import_react18.default.createElement(
    "button",
    {
      className: "pb-card",
      disabled: busy,
      onClick: () => onOpen(r),
      "aria-label": l("\u67E5\u770B {0}", r.name)
    },
    /* @__PURE__ */ import_react18.default.createElement(PaperCover, { resource: r }),
    /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-card-content" }, /* @__PURE__ */ import_react18.default.createElement("h3", null, r.name), /* @__PURE__ */ import_react18.default.createElement("p", { className: "pb-desc" }, r.description || l("\u6682\u65E0\u63CF\u8FF0")), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-tags" }, r.tags?.slice(0, 3).map((t) => /* @__PURE__ */ import_react18.default.createElement("span", { key: t }, t))), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-card-foot" }, /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-mini-avatar", style: palette(r) }, [...author(r, l)][0]?.toUpperCase()), /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-author" }, author(r, l)), /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-uses", title: l("\u7D2F\u8BA1\u8C03\u7528\u6B21\u6570") }, "\u2197 ", count(r, l), l(" \u6B21\u8C03\u7528"))))
  );
}
function PaperBrowser({
  remote,
  status,
  refresh,
  busy,
  onOpen,
  onCreate,
  onError,
  onRefresh,
  onStorage,
  themePicker,
  dark,
  onToggleDark
}) {
  const l = useGalleryText();
  const [view, setView] = (0, import_react18.useState)("discover");
  const [q, setQ] = (0, import_react18.useState)("");
  const [tag, setTag] = (0, import_react18.useState)("");
  const [sort, setSort] = (0, import_react18.useState)("usage");
  const [rows, setRows] = (0, import_react18.useState)([]);
  const [loading, setLoading] = (0, import_react18.useState)(true);
  const [loadError, setLoadError] = (0, import_react18.useState)(false);
  const [page, setPage] = (0, import_react18.useState)(0);
  const search = (0, import_react18.useRef)(null);
  (0, import_react18.useEffect)(() => {
    setPage(0);
  }, [refresh, status?.storage?.activeLibraryId]);
  (0, import_react18.useEffect)(() => {
    let live = true;
    setLoading(true);
    setLoadError(false);
    (async () => {
      const all = [];
      for (let offset = 0; ; offset += 100) {
        const result = await remote.uiList(
          JSON.stringify({ limit: 100, offset, sort: "usage" })
        );
        if (result?.ok === false)
          throw new Error(result.error?.message || l("\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25"));
        const data = result?.ok === true ? result.value : result;
        if (!live) return;
        all.push(...data.items);
        if (!data.items.length || all.length >= data.total) break;
      }
      if (live) setRows(all);
    })().catch((e) => {
      if (live) {
        setLoadError(true);
        onError(e?.rpcError?.message || e.message);
      }
    }).finally(() => {
      if (live) setLoading(false);
    });
    return () => {
      live = false;
    };
  }, [remote, refresh, status?.storage?.activeLibraryId, onError]);
  (0, import_react18.useEffect)(() => {
    const shortcut = (e) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || document.querySelector("[data-gallery-modal]"))
        return;
      if (e.target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName))
        return;
      e.preventDefault();
      search.current?.focus();
    };
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);
  const choose = (next) => {
    setView(next);
    setTag("");
    setQ("");
    setPage(0);
  };
  const matches = (r) => [r.name, r.description, author(r, l), ...r.tags || []].join(" ").toLocaleLowerCase().includes(q.trim().toLocaleLowerCase());
  const relevant = rows.filter(
    (r) => TYPES[r.type] && (view === "discover" || view === "all" || r.type === view) && matches(r)
  );
  const tags = [...new Set(relevant.flatMap((r) => r.tags || []))].sort(
    (a, b) => a.localeCompare(b)
  );
  const filtered = relevant.filter((r) => !tag || r.tags?.includes(tag)).sort(
    (a, b) => (sort === "usage" ? (b.usageCount ?? 0) - (a.usageCount ?? 0) : new Date(b.updatedAt) - new Date(a.updatedAt)) || a.name.localeCompare(b.name)
  );
  const top = (type) => rows.filter((r) => r.type === type && matches(r)).sort(
    (a, b) => (b.usageCount ?? 0) - (a.usageCount ?? 0) || a.name.localeCompare(b.name)
  ).slice(0, 3);
  const featured = top("workflow")[0];
  const username = status?.storage?.username || l("\u672C\u5730\u7528\u6237");
  const category = TYPES[view];
  const nav = (key, label, icon) => /* @__PURE__ */ import_react18.default.createElement(
    "button",
    {
      key,
      className: `pb-nav-item ${view === key ? "active" : ""}`,
      "aria-pressed": view === key,
      onClick: () => choose(key)
    },
    /* @__PURE__ */ import_react18.default.createElement(Glyph, { name: icon, size: 18 }),
    /* @__PURE__ */ import_react18.default.createElement("span", null, l(label)),
    key !== "discover" && /* @__PURE__ */ import_react18.default.createElement("small", null, rows.filter((r) => key === "all" || r.type === key).length)
  );
  return /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-app" }, /* @__PURE__ */ import_react18.default.createElement("aside", { className: "pb-sidebar" }, /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-brand" }, /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-brand-symbol" }, "g."), "Gallery"), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-side-label" }, "WORKSPACE"), nav("discover", l("\u53D1\u73B0\u8D44\u6E90"), "grid"), nav("all", l("\u5168\u90E8\u8D44\u6E90"), "grid"), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-side-label" }, "COLLECTIONS"), /* @__PURE__ */ import_react18.default.createElement("nav", { className: "pb-side-categories", "aria-label": l("\u8D44\u6E90\u5206\u7C7B") }, Object.entries(TYPES).map(([key, t]) => nav(key, t.name, key))), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-profile" }, /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-avatar" }, [...username].slice(0, 2).join("").toUpperCase()), /* @__PURE__ */ import_react18.default.createElement("div", null, /* @__PURE__ */ import_react18.default.createElement("strong", null, username), /* @__PURE__ */ import_react18.default.createElement("small", null, l("\u8D44\u6E90\u5E93 \xB7 "), rows.length, l(" \u4E2A\u8D44\u6E90"))))), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-workspace" }, /* @__PURE__ */ import_react18.default.createElement("header", { className: "pb-topbar" }, /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-breadcrumb" }, l("\u5DE5\u4F5C\u533A "), /* @__PURE__ */ import_react18.default.createElement("span", null, "/ Gallery")), /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-theme-label" }, "PAPER COLLECTION"), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-top-right" }, /* @__PURE__ */ import_react18.default.createElement(
    "button",
    {
      className: "pb-storage",
      onClick: onStorage,
      disabled: busy,
      "aria-label": l("\u5B58\u50A8\u8BBE\u7F6E")
    },
    /* @__PURE__ */ import_react18.default.createElement(Glyph, { name: "settings", size: 15 }),
    /* @__PURE__ */ import_react18.default.createElement("span", null, l(status?.storage?.libraries?.find(
      (l2) => l2.id === status.storage.activeLibraryId
    )?.name || "\u672C\u5730\u5B58\u50A8"))
  ), /* @__PURE__ */ import_react18.default.createElement(
    "button",
    {
      className: "pb-theme-button",
      onClick: onToggleDark,
      "aria-label": dark ? l("\u5207\u6362\u6D45\u8272") : l("\u5207\u6362\u6DF1\u8272"),
      title: dark ? l("\u5207\u6362\u6D45\u8272") : l("\u5207\u6362\u6DF1\u8272")
    },
    "\u25D0"
  ), themePicker)), /* @__PURE__ */ import_react18.default.createElement("main", { className: "pb-main" }, /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-intro" }, /* @__PURE__ */ import_react18.default.createElement("div", null, /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-eyebrow" }, "YOUR TOOL COLLECTION"), /* @__PURE__ */ import_react18.default.createElement("h1", null, category?.name || (view === "all" ? l("\u5168\u90E8\u8D44\u6E90") : l("\u53D1\u73B0\u8D44\u6E90"))), /* @__PURE__ */ import_react18.default.createElement("p", null, l("\u65B9\u6CD5\u3001\u89D2\u8272\u3001\u5DE5\u5177\u4E0E\u6D41\u7A0B\uFF0C\u5728\u8FD9\u91CC\u5404\u5C31\u5176\u4F4D\u3002"))), /* @__PURE__ */ import_react18.default.createElement("label", { className: "pb-search" }, /* @__PURE__ */ import_react18.default.createElement(Glyph, { name: "search", size: 15 }), /* @__PURE__ */ import_react18.default.createElement(
    "input",
    {
      ref: search,
      value: q,
      "aria-label": l("\u641C\u7D22\u8D44\u6E90"),
      placeholder: l("\u641C\u7D22\u8D44\u6E90\u3001\u7528\u9014\u6216\u4F5C\u8005"),
      onChange: (e) => {
        setQ(e.target.value);
        setPage(0);
      }
    }
  ), /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-key", "aria-hidden": "true" }, "/"))), /* @__PURE__ */ import_react18.default.createElement("nav", { className: "pb-tabs", "aria-label": l("\u6D4F\u89C8\u8D44\u6E90") }, [
    ["discover", l("\u53D1\u73B0")],
    ...Object.entries(TYPES).map(([k, v]) => [k, v.name]),
    ["all", l("\u5168\u90E8")]
  ].map(([key, label]) => /* @__PURE__ */ import_react18.default.createElement(
    "button",
    {
      key,
      "aria-pressed": view === key,
      className: view === key ? "active" : "",
      onClick: () => choose(key)
    },
    l(label)
  ))), view === "discover" && !q && /* @__PURE__ */ import_react18.default.createElement("section", { className: "pb-hero" }, /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-hero-text" }, /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-eyebrow" }, "WORKFLOW / COLLECTION"), /* @__PURE__ */ import_react18.default.createElement("h2", null, l("\u4ECE\u8D44\u6599\u5230\u7ED3\u8BBA\uFF0C"), /* @__PURE__ */ import_react18.default.createElement("br", null), l("\u8BA9\u534F\u4F5C\u6709\u4E00\u6761\u6E05\u6670\u7684\u8DEF\u7EBF\u3002")), /* @__PURE__ */ import_react18.default.createElement("p", null, featured ? `${featured.name} \xB7 ${featured.description || l("\u67E5\u770B\u5DE5\u4F5C\u6D41\u4E2D\u7684\u5206\u5DE5\u4E0E\u534F\u4F5C")}` : l("\u8FDE\u63A5\u65B9\u6CD5\u3001\u89D2\u8272\u4E0E\u5DE5\u5177\uFF0C\u6784\u5EFA\u4F60\u7684\u5DE5\u4F5C\u6D41\u3002")), /* @__PURE__ */ import_react18.default.createElement(
    "button",
    {
      className: "pb-hero-link",
      disabled: busy || loading,
      onClick: () => featured ? onOpen(featured) : choose("workflow")
    },
    featured ? l("\u67E5\u770B\u6D41\u7A0B") : l("\u6D4F\u89C8 Workflow"),
    /* @__PURE__ */ import_react18.default.createElement(Glyph, { name: "arrow", size: 15 })
  )), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-hero-art" }, /* @__PURE__ */ import_react18.default.createElement(PaperArt, { type: "workflow" }))), view === "discover" && /* @__PURE__ */ import_react18.default.createElement(import_react18.default.Fragment, null, /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-section-title" }, /* @__PURE__ */ import_react18.default.createElement("h2", null, l("\u5206\u7C7B\u8C03\u7528\u699C "), /* @__PURE__ */ import_react18.default.createElement("small", null, l("\u6309\u7D2F\u8BA1\u8C03\u7528\u6B21\u6570"))), /* @__PURE__ */ import_react18.default.createElement("span", null, l("\u6BCF\u7C7B TOP 3"))), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-rank-grid" }, Object.entries(TYPES).map(([key, t]) => /* @__PURE__ */ import_react18.default.createElement(
    "section",
    {
      className: "pb-rank-panel",
      key,
      style: { "--pb-color": t.color, "--pb-tint": t.tint },
      "aria-label": l("{0} \u8C03\u7528\u699C", t.name)
    },
    /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-rank-head" }, /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-rank-icon" }, /* @__PURE__ */ import_react18.default.createElement(Glyph, { name: key, size: 17 })), /* @__PURE__ */ import_react18.default.createElement("h3", null, t.name), /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-rank-arrow" }, "\u2197")),
    loading ? /* @__PURE__ */ import_react18.default.createElement("p", { className: "pb-rank-empty" }, l("\u6B63\u5728\u52A0\u8F7D\u2026")) : top(key).length ? top(key).map((r, i) => /* @__PURE__ */ import_react18.default.createElement(
      "button",
      {
        key: r.id,
        className: "pb-rank-row",
        disabled: busy,
        onClick: () => onOpen(r)
      },
      /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-rank-number" }, i + 1),
      /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-rank-info" }, /* @__PURE__ */ import_react18.default.createElement("strong", null, r.name), /* @__PURE__ */ import_react18.default.createElement("small", null, author(r, l))),
      /* @__PURE__ */ import_react18.default.createElement("span", { className: "pb-rank-count", title: l("\u7D2F\u8BA1\u8C03\u7528\u6B21\u6570") }, count(r, l))
    )) : /* @__PURE__ */ import_react18.default.createElement("p", { className: "pb-rank-empty" }, loadError ? l("\u52A0\u8F7D\u5931\u8D25") : l("\u6682\u65E0\u8D44\u6E90")),
    /* @__PURE__ */ import_react18.default.createElement(
      "button",
      {
        className: "pb-rank-more",
        onClick: () => choose(key)
      },
      l("\u6D4F\u89C8 "),
      rows.filter((r) => r.type === key).length,
      l(" \u4E2A\u8D44\u6E90 \u2192")
    )
  )))), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-section-title" }, /* @__PURE__ */ import_react18.default.createElement("h2", null, category ? l("{0} \u8D44\u6E90", category.name) : l("\u8D44\u6E90\u4E00\u89C8"), /* @__PURE__ */ import_react18.default.createElement("small", null, filtered.length, l(" \u4E2A\u8D44\u6E90"))), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-list-actions" }, category && /* @__PURE__ */ import_react18.default.createElement(
    "button",
    {
      className: "pb-primary",
      disabled: busy,
      onClick: () => onCreate(view)
    },
    /* @__PURE__ */ import_react18.default.createElement(Glyph, { name: "plus", size: 16 }),
    l("\u65B0\u5EFA "),
    category.name
  ), /* @__PURE__ */ import_react18.default.createElement(
    "button",
    {
      className: "pb-refresh",
      "aria-label": l("\u5237\u65B0"),
      title: l("\u5237\u65B0\u8D44\u6E90"),
      disabled: busy || loading,
      onClick: onRefresh
    },
    /* @__PURE__ */ import_react18.default.createElement(Glyph, { name: "refresh", size: 16 })
  ))), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-filter-bar" }, /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-tag-filters", "aria-label": l("\u6807\u7B7E\u7B5B\u9009") }, /* @__PURE__ */ import_react18.default.createElement(
    "button",
    {
      "aria-pressed": !tag,
      className: !tag ? "active" : "",
      onClick: () => {
        setTag("");
        setPage(0);
      }
    },
    l("\u5168\u90E8\u6807\u7B7E")
  ), tags.map((t) => /* @__PURE__ */ import_react18.default.createElement(
    "button",
    {
      key: t,
      "aria-pressed": tag === t,
      className: tag === t ? "active" : "",
      onClick: () => {
        setTag(t);
        setPage(0);
      }
    },
    t
  ))), /* @__PURE__ */ import_react18.default.createElement(
    "select",
    {
      "aria-label": l("\u8D44\u6E90\u6392\u5E8F"),
      value: sort,
      onChange: (e) => {
        setSort(e.target.value);
        setPage(0);
      }
    },
    /* @__PURE__ */ import_react18.default.createElement("option", { value: "usage" }, l("\u8C03\u7528\u6700\u591A \u2193")),
    /* @__PURE__ */ import_react18.default.createElement("option", { value: "updated" }, l("\u6700\u8FD1\u66F4\u65B0 \u2193"))
  )), loading ? /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-empty", role: "status" }, l("\u6B63\u5728\u52A0\u8F7D\u8D44\u6E90\u2026")) : loadError ? /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-empty" }, /* @__PURE__ */ import_react18.default.createElement("h3", null, l("\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25")), /* @__PURE__ */ import_react18.default.createElement("button", { onClick: onRefresh }, l("\u91CD\u65B0\u52A0\u8F7D"))) : !filtered.length ? /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-empty" }, /* @__PURE__ */ import_react18.default.createElement(Glyph, { name: category ? view : "search", size: 36 }), /* @__PURE__ */ import_react18.default.createElement("h3", null, q || tag ? l("\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u8D44\u6E90") : l("\u8FD9\u91CC\u8FD8\u6CA1\u6709\u8D44\u6E90")), /* @__PURE__ */ import_react18.default.createElement("p", null, q || tag ? l("\u6362\u4E00\u4E2A\u5173\u952E\u8BCD\uFF0C\u6216\u6E05\u9664\u7B5B\u9009\u540E\u518D\u8BD5\u8BD5\u3002") : l("\u9009\u62E9\u5206\u7C7B\uFF0C\u521B\u5EFA\u4F60\u7684\u7B2C\u4E00\u4E2A\u8D44\u6E90\u3002")), (q || tag) && /* @__PURE__ */ import_react18.default.createElement(
    "button",
    {
      onClick: () => {
        setQ("");
        setTag("");
        setPage(0);
      }
    },
    l("\u6E05\u9664\u7B5B\u9009")
  )) : /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-cards" }, filtered.slice(page * 24, page * 24 + 24).map((r) => /* @__PURE__ */ import_react18.default.createElement(
    PaperCard,
    {
      key: r.id,
      resource: r,
      busy,
      onOpen
    }
  ))), filtered.length > 24 && /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-pagination" }, /* @__PURE__ */ import_react18.default.createElement("button", { disabled: !page, onClick: () => setPage((p) => p - 1) }, l("\u4E0A\u4E00\u9875")), /* @__PURE__ */ import_react18.default.createElement("span", null, page + 1, " / ", Math.ceil(filtered.length / 24)), /* @__PURE__ */ import_react18.default.createElement(
    "button",
    {
      disabled: (page + 1) * 24 >= filtered.length,
      onClick: () => setPage((p) => p + 1)
    },
    l("\u4E0B\u4E00\u9875")
  )), /* @__PURE__ */ import_react18.default.createElement("footer", { className: "pb-footer" }, /* @__PURE__ */ import_react18.default.createElement("span", null, "Gallery / Resource Browser"), /* @__PURE__ */ import_react18.default.createElement("span", null, l("\u7EB8\u5883 \xB7 Paper"))))));
}
function PaperDetail({
  resource: r,
  busy,
  error,
  onClose,
  onEdit,
  onDelete,
  onExport,
  onPublish,
  registrationWarning
}) {
  const l = useGalleryText();
  const [tab, setTab] = (0, import_react18.useState)("overview");
  const [guide, setGuide] = (0, import_react18.useState)(false);
  const files = r.files || [];
  const mainFile = files.find(
    (f) => /(^|\/)(SKILL\.md|AGENT\.md|agent\.md|mcp\.json|workflow\.json)$/.test(
      f.path
    )
  ) || files[0];
  const verification = r.metadata?.mcpVerification;
  const instructions = {
    skill: l("\u5728 DSH \u4F1A\u8BDD\u8F93\u5165 /gallery\uFF0C\u9009\u62E9\u6B64 Skill\uFF0C\u8865\u5145\u4EFB\u52A1\u5E76\u53D1\u9001\u3002"),
    agent: l("\u5728\u4F1A\u8BDD\u4E2D\u8BF7\u6C42\u4F7F\u7528 Gallery Agent\u300C{0}\u300D\u6267\u884C\u4EFB\u52A1\u3002\u5BBF\u4E3B\u9700\u542F\u7528 gallery_agent_list\u3001gallery_agent_run \u53CA\u5B50 Agent \u529F\u80FD\u3002", r.name),
    mcp: l("MCP \u901A\u8FC7\u5BBF\u4E3B\u6CE8\u518C\u4E3A mcp__<serverName>__<tool> \u5DE5\u5177\uFF1B\u8BA4\u8BC1\u4FE1\u606F\u5728\u7F16\u8F91\u5411\u5BFC\u4E2D\u76F4\u63A5\u586B\u5199\uFF0C\u65E0\u9700\u9884\u5148\u8BBE\u7F6E\u5BBF\u4E3B\u73AF\u5883\u53D8\u91CF\u3002")
  };
  return /* @__PURE__ */ import_react18.default.createElement(Modal, { variant: "paper-detail", onClose: () => !busy && onClose() }, /* @__PURE__ */ import_react18.default.createElement(
    "section",
    {
      className: "pb-drawer",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": l("\u8D44\u6E90\u8BE6\u60C5"),
      tabIndex: -1
    },
    /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-drawer-top" }, /* @__PURE__ */ import_react18.default.createElement("span", null, TYPES[r.type]?.name, l(" / \u8D44\u6E90\u8BE6\u60C5")), /* @__PURE__ */ import_react18.default.createElement("button", { disabled: busy, onClick: onClose, "aria-label": l("\u5173\u95ED\u8BE6\u60C5") }, /* @__PURE__ */ import_react18.default.createElement(Glyph, { name: "close", size: 17 }))),
    /* @__PURE__ */ import_react18.default.createElement(PaperCover, { resource: r, className: "pb-drawer-cover" }),
    /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-drawer-content" }, /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-eyebrow" }, r.type.toUpperCase(), " \xB7 GALLERY RESOURCE"), /* @__PURE__ */ import_react18.default.createElement("h2", null, r.name), /* @__PURE__ */ import_react18.default.createElement("p", { className: "pb-drawer-description" }, r.description || l("\u6682\u65E0\u63CF\u8FF0")), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-detail-meta" }, /* @__PURE__ */ import_react18.default.createElement("span", null, l("\u4F5C\u8005 "), author(r, l)), /* @__PURE__ */ import_react18.default.createElement("span", { title: l("\u7D2F\u8BA1\u8C03\u7528\u6B21\u6570") }, "\u2197 ", count(r, l), l(" \u6B21\u8C03\u7528")), /* @__PURE__ */ import_react18.default.createElement("span", null, l("\u66F4\u65B0\u4E8E "), date(r.updatedAt, l))), registrationWarning && /* @__PURE__ */ import_react18.default.createElement("p", { role: "status", className: "gal-flow-input-warning" }, registrationWarning), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-detail-actions" }, r.type === "workflow" ? files.some((f) => f.path === "workflow.json") && /* @__PURE__ */ import_react18.default.createElement(
      "button",
      {
        className: "pb-primary",
        disabled: busy,
        onClick: onPublish
      },
      l("\u6CE8\u518C\u5230 TeamFlow \u2197")
    ) : /* @__PURE__ */ import_react18.default.createElement(
      "button",
      {
        className: "pb-primary",
        "aria-expanded": guide,
        onClick: () => setGuide((v) => !v)
      },
      l("\u67E5\u770B\u8C03\u7528\u65B9\u5F0F \u2197")
    ), r.canEdit && /* @__PURE__ */ import_react18.default.createElement("button", { disabled: busy, onClick: onEdit }, l("\u7F16\u8F91")), /* @__PURE__ */ import_react18.default.createElement("button", { onClick: onExport }, l("\u5BFC\u51FA")), r.canDelete && /* @__PURE__ */ import_react18.default.createElement("button", { className: "pb-delete", disabled: busy, onClick: onDelete }, l("\u5220\u9664"))), guide && /* @__PURE__ */ import_react18.default.createElement("p", { className: "pb-instruction", role: "status" }, instructions[r.type]), error && /* @__PURE__ */ import_react18.default.createElement("p", { role: "alert", className: "gal-error" }, l(error)), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-detail-tabs", role: "tablist", "aria-label": l("\u8BE6\u60C5\u5185\u5BB9") }, [
      ["overview", l("\u6982\u89C8")],
      ["files", l("\u6587\u4EF6 {0}", files.length)]
    ].map(([key, label], i) => /* @__PURE__ */ import_react18.default.createElement(
      "button",
      {
        key,
        role: "tab",
        id: `pb-tab-${key}`,
        "aria-controls": "pb-detail-panel",
        "aria-selected": tab === key,
        tabIndex: tab === key ? 0 : -1,
        onClick: () => setTab(key),
        onKeyDown: (e) => {
          if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
            e.preventDefault();
            const next = e.key === "Home" ? "overview" : e.key === "End" ? "files" : i ? "overview" : "files";
            setTab(next);
            e.currentTarget.parentElement.querySelector(`#pb-tab-${next}`).focus();
          }
        }
      },
      l(label)
    ))), /* @__PURE__ */ import_react18.default.createElement(
      "div",
      {
        className: "pb-detail-body",
        role: "tabpanel",
        id: "pb-detail-panel",
        "aria-labelledby": `pb-tab-${tab}`,
        tabIndex: 0
      },
      tab === "files" ? /* @__PURE__ */ import_react18.default.createElement(import_react18.default.Fragment, null, /* @__PURE__ */ import_react18.default.createElement("p", null, l("\u67E5\u770B\u8D44\u6E90\u5185\u7684\u6587\u4EF6\u53CA\u9644\u4EF6\u5185\u5BB9\u3002")), files.map((f) => /* @__PURE__ */ import_react18.default.createElement("details", { key: f.path, className: "pb-file" }, /* @__PURE__ */ import_react18.default.createElement("summary", null, /* @__PURE__ */ import_react18.default.createElement(Glyph, { name: "file", size: 16 }), /* @__PURE__ */ import_react18.default.createElement("span", null, f.path), /* @__PURE__ */ import_react18.default.createElement("small", null, f.bytes ?? new Blob([f.content]).size, " B")), f.encoding === "utf8" ? /* @__PURE__ */ import_react18.default.createElement("pre", null, f.content) : /* @__PURE__ */ import_react18.default.createElement("p", null, l("\u4E8C\u8FDB\u5236\u9644\u4EF6\u5305\u542B\u5728\u5BFC\u51FA\u7684\u8D44\u6E90\u5305\u4E2D\u3002"))))) : /* @__PURE__ */ import_react18.default.createElement(import_react18.default.Fragment, null, r.type === "mcp" && /* @__PURE__ */ import_react18.default.createElement(import_react18.default.Fragment, null, /* @__PURE__ */ import_react18.default.createElement("h3", null, l("\u8FDE\u63A5\u68C0\u67E5")), /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-instruction" }, verification?.checkedAt ? l("\u5DF2\u901A\u8FC7\u8FDE\u63A5\u68C0\u67E5 \xB7 {0}", date(verification.checkedAt, l)) : l("\u5C1A\u672A\u9A8C\u8BC1\u8FDE\u63A5")), /* @__PURE__ */ import_react18.default.createElement("p", null, l("\u68C0\u67E5\u7ED3\u679C\u662F\u5386\u53F2\u8BB0\u5F55\uFF0C\u4E0D\u4EE3\u8868\u670D\u52A1\u5F53\u524D\u5728\u7EBF\u3002\u53EF\u5728\u7F16\u8F91\u5411\u5BFC\u4E2D\u91CD\u65B0\u68C0\u6D4B\u3002"))), r.type === "workflow" && /* @__PURE__ */ import_react18.default.createElement(import_react18.default.Fragment, null, /* @__PURE__ */ import_react18.default.createElement("h3", null, l("\u5DE5\u4F5C\u6D41")), /* @__PURE__ */ import_react18.default.createElement("p", null, l("\u5728\u7F16\u8F91\u5411\u5BFC\u4E2D\u67E5\u770B\u4EFB\u52A1\u3001Agent\u3001\u4EBA\u5DE5\u8282\u70B9\u53CA\u8FDE\u63A5\u5173\u7CFB\u3002\u6CE8\u518C\u5230 TeamFlow \u540E\uFF0C\u53EF\u4ECE\u6A21\u677F\u5E93\u5E94\u7528\u5230\u4F1A\u8BDD\u3002")), r.metadata?.workflowCanvas?.agents?.some(
        (a) => a.skills?.length || a.mcps?.length
      ) && /* @__PURE__ */ import_react18.default.createElement("p", null, l("Skill \u548C MCP \u5F15\u7528\u4FDD\u7559\u5728 Gallery \u4E2D\uFF1BTeamFlow \u6309 Agent \u8282\u70B9\u5F00\u5173\u542F\u7528\u8D44\u6E90\u3002"))), /* @__PURE__ */ import_react18.default.createElement("h3", null, r.type === "skill" ? l("\u6267\u884C\u6307\u5F15") : r.type === "agent" ? l("\u89D2\u8272\u4E0E\u804C\u8D23") : l("\u914D\u7F6E\u5185\u5BB9")), mainFile ? mainFile.encoding === "utf8" ? /* @__PURE__ */ import_react18.default.createElement("pre", { className: "pb-instruction" }, mainFile.content) : /* @__PURE__ */ import_react18.default.createElement("p", null, l("\u4E3B\u6587\u4EF6\u4E3A\u4E8C\u8FDB\u5236\u5185\u5BB9\uFF0C\u8BF7\u5BFC\u51FA\u67E5\u770B\u3002")) : /* @__PURE__ */ import_react18.default.createElement("p", null, l("\u6B64\u8D44\u6E90\u6CA1\u6709\u6587\u4EF6\u3002")), /* @__PURE__ */ import_react18.default.createElement("h3", null, l("\u9644\u5C5E\u6587\u4EF6")), files.filter((f) => f !== mainFile).length ? files.filter((f) => f !== mainFile).map((f) => /* @__PURE__ */ import_react18.default.createElement(
        "button",
        {
          key: f.path,
          className: "pb-file-link",
          onClick: () => setTab("files")
        },
        /* @__PURE__ */ import_react18.default.createElement(Glyph, { name: "file", size: 16 }),
        f.path,
        /* @__PURE__ */ import_react18.default.createElement("span", null, "\u2197")
      )) : /* @__PURE__ */ import_react18.default.createElement("p", null, l("\u6B64\u8D44\u6E90\u6CA1\u6709\u9644\u5C5E\u6587\u4EF6\u3002"))),
      /* @__PURE__ */ import_react18.default.createElement("h3", null, l("\u6807\u7B7E")),
      /* @__PURE__ */ import_react18.default.createElement("div", { className: "pb-tags" }, r.tags?.length ? r.tags.map((t) => /* @__PURE__ */ import_react18.default.createElement("span", { key: t }, t)) : /* @__PURE__ */ import_react18.default.createElement("span", null, l("\u65E0\u6807\u7B7E")))
    ))
  ));
}

// src/client/paper-browser.css
var paper_browser_default = '/* All Paper layout and material rules stay inside this opt-in theme. */\n.gal[data-theme="folio"] {\n  --g-bg: #f5f5f2;\n  --g-card: #fff;\n  --g-soft: #f0ecff;\n  --g-hover: #f0eff7;\n  --g-ink: #25262c;\n  --g-muted: #777781;\n  --g-line: #e8e8e4;\n  --g-control: #dcdce2;\n  --g-accent: #6c4af5;\n  --g-on-accent: #fff;\n  --g-ring: #9c85f5;\n  --pb-panel: #fff;\n  --pb-soft: #f0ecff;\n  --pb-accent: #6c4af5;\n  padding: 0;\n  color-scheme: light;\n}\n.gal[data-theme="folio"][data-paper-dark="true"] {\n  --g-bg: #18191e;\n  --g-card: #222329;\n  --g-soft: #302a45;\n  --g-hover: #303139;\n  --g-ink: #eeedf3;\n  --g-muted: #a5a4b1;\n  --g-line: #36363e;\n  --g-control: #50505c;\n  --g-accent: #b59bff;\n  --g-on-accent: #211a35;\n  --g-ring: #b59bff;\n  --pb-panel: #222329;\n  --pb-soft: #302a45;\n  --pb-accent: #b59bff;\n  color-scheme: dark;\n}\n.gal .gal-theme-swatch.folio {\n  background: linear-gradient(135deg, #f5f5f2 50%, #a994d1 50%);\n}\n.gal[data-theme="folio"] :is(.pb-app, .pb-drawer) button {\n  border: 0;\n  background: transparent;\n  border-radius: 0;\n  padding: 0;\n  min-height: 0;\n  box-shadow: none;\n}\n.gal[data-theme="folio"] :is(.pb-app, .pb-drawer) button:hover:not(:disabled) {\n  background: var(--g-hover);\n}\n.gal[data-theme="folio"] .pb-app {\n  display: grid;\n  grid-template-columns: 222px minmax(0, 1fr);\n  min-height: 100vh;\n}\n.gal[data-theme="folio"] .pb-sidebar {\n  position: sticky;\n  top: 0;\n  height: 100vh;\n  padding: 32px 20px 22px;\n  border-right: 1px solid var(--g-line);\n  display: flex;\n  flex-direction: column;\n  background: var(--pb-panel);\n}\n.gal[data-theme="folio"] .pb-brand {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n  font-size: 22px;\n  font-weight: 750;\n  letter-spacing: -0.9px;\n  padding: 0 10px 28px;\n}\n.gal[data-theme="folio"] .pb-brand-symbol {\n  display: grid;\n  place-items: center;\n  width: 32px;\n  height: 36px;\n  background: linear-gradient(0deg, #12d9af 0%, #35abff 48%, #9e6aff 100%);\n  color: var(--pb-panel);\n  border-radius: 9px;\n  font-size: 23px;\n  letter-spacing: -4px;\n  padding-right: 4px;\n}\n.gal[data-theme="folio"] .pb-side-label {\n  font-size: 10px;\n  font-weight: 650;\n  letter-spacing: 1.6px;\n  color: var(--g-muted);\n  margin: 20px 12px 10px;\n}\n.gal[data-theme="folio"] button.pb-nav-item {\n  width: 100%;\n  display: flex;\n  justify-content: flex-start;\n  gap: 11px;\n  text-align: left;\n  padding: 10px 13px;\n  border-radius: 8px;\n  color: var(--g-muted);\n  margin: 3px 0;\n}\n.gal[data-theme="folio"] .pb-nav-item.active {\n  background: var(--pb-soft);\n  color: var(--pb-accent);\n  font-weight: 650;\n}\n.gal[data-theme="folio"] .pb-nav-item small {\n  margin-left: auto;\n  font-size: 11px;\n}\n.gal[data-theme="folio"] .pb-profile {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n  margin-top: auto;\n  border-top: 1px solid var(--g-line);\n  padding: 20px 10px 0;\n  font-size: 12px;\n  min-width: 0;\n}\n.gal[data-theme="folio"] .pb-profile > div {\n  min-width: 0;\n}\n.gal[data-theme="folio"] .pb-profile strong {\n  display: block;\n  font-weight: 500;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.gal[data-theme="folio"] .pb-profile small {\n  display: block;\n  color: var(--g-muted);\n  font-size: 10px;\n}\n.gal[data-theme="folio"] .pb-avatar {\n  flex-shrink: 0;\n  width: 31px;\n  height: 31px;\n  background: var(--pb-soft);\n  border-radius: 50%;\n  color: var(--pb-accent);\n  display: grid;\n  place-items: center;\n  font-size: 11px;\n  font-weight: 650;\n}\n.gal[data-theme="folio"] .pb-workspace {\n  min-width: 0;\n}\n.gal[data-theme="folio"] .pb-topbar {\n  min-height: 78px;\n  display: flex;\n  align-items: center;\n  padding: 15px 46px;\n  border-bottom: 1px solid var(--g-line);\n  gap: 20px;\n}\n.gal[data-theme="folio"] .pb-breadcrumb {\n  font-size: 12px;\n  color: var(--g-muted);\n  white-space: nowrap;\n}\n.gal[data-theme="folio"] .pb-breadcrumb span {\n  color: var(--g-ink);\n  margin-left: 12px;\n}\n.gal[data-theme="folio"] .pb-theme-label {\n  border: 1px solid var(--g-line);\n  border-radius: 5px;\n  padding: 2px 7px;\n  font-size: 10px;\n  color: var(--g-muted);\n  white-space: nowrap;\n}\n.gal[data-theme="folio"] .pb-top-right {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  margin-left: auto;\n}\n.gal[data-theme="folio"] button.pb-storage {\n  font-size: 11px;\n  color: var(--g-muted);\n  gap: 6px;\n  border-radius: 5px;\n  padding: 5px;\n}\n.gal[data-theme="folio"] button.pb-theme-button {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: 1px solid var(--g-line);\n  font-size: 17px;\n}\n.gal[data-theme="folio"] .pb-main {\n  max-width: 1550px;\n  padding: 40px 46px 60px;\n  margin: auto;\n}\n.gal[data-theme="folio"] .pb-intro {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 25px;\n  margin-bottom: 28px;\n}\n.gal[data-theme="folio"] .pb-eyebrow {\n  font-size: 10px;\n  letter-spacing: 2px;\n  color: var(--pb-accent);\n  font-weight: 700;\n}\n.gal[data-theme="folio"] .pb-intro h1 {\n  font-size: 35px;\n  letter-spacing: -1.2px;\n  line-height: 1.25;\n  margin: 8px 0 9px;\n  font-weight: 700;\n}\n.gal[data-theme="folio"] .pb-intro p {\n  font-size: 13px;\n  color: var(--g-muted);\n  margin: 0;\n}\n.gal[data-theme="folio"] .pb-search {\n  display: flex;\n  flex-direction: row;\n  margin: 0;\n  font-weight: 400;\n  align-items: center;\n  gap: 10px;\n  background: var(--pb-panel);\n  border: 1px solid var(--g-line);\n  border-radius: 9px;\n  padding: 9px 12px;\n  width: 310px;\n  flex-shrink: 0;\n}\n.gal[data-theme="folio"] .pb-search input {\n  border: 0;\n  padding: 0;\n  border-radius: 0;\n  background: transparent;\n  color: var(--g-ink);\n  width: 100%;\n  min-width: 0;\n  font-size: 12px;\n}\n.gal[data-theme="folio"] .pb-key {\n  font-size: 10px;\n  color: var(--g-muted);\n  border: 1px solid var(--g-line);\n  padding: 0 5px;\n  border-radius: 3px;\n}\n.gal[data-theme="folio"] .pb-tabs {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-bottom: 22px;\n}\n.gal[data-theme="folio"] .pb-tabs button {\n  padding: 8px 15px;\n  font-size: 12px;\n  color: var(--g-muted);\n  border-radius: 7px;\n}\n.gal[data-theme="folio"] .pb-tabs button.active {\n  background: var(--g-ink);\n  color: var(--pb-panel);\n}\n.gal[data-theme="folio"] .pb-hero {\n  height: 214px;\n  border-radius: 14px;\n  background: #e8e5f6;\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  padding: 35px;\n  margin-bottom: 30px;\n  color: #342950;\n}\n.gal[data-theme="folio"] .pb-hero:after {\n  content: "";\n  position: absolute;\n  width: 500px;\n  height: 500px;\n  right: -40px;\n  top: -220px;\n  border: 1px solid #ffffff90;\n  border-radius: 50%;\n  box-shadow:\n    0 0 0 45px #ffffff20,\n    0 0 0 90px #ffffff20;\n  pointer-events: none;\n}\n.gal[data-theme="folio"] .pb-hero-text {\n  position: relative;\n  z-index: 2;\n  max-width: 65%;\n}\n.gal[data-theme="folio"] .pb-hero h2 {\n  font-size: 26px;\n  line-height: 1.4;\n  letter-spacing: -0.6px;\n  margin: 10px 0;\n  font-weight: 700;\n}\n.gal[data-theme="folio"] .pb-hero p {\n  font-size: 12px;\n  color: #756b88;\n  margin: 0 0 18px;\n  max-width: 440px;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.gal[data-theme="folio"] button.pb-hero-link {\n  display: inline-flex;\n  gap: 18px;\n  align-items: center;\n  font-size: 12px;\n  font-weight: 650;\n  border-bottom: 1px solid #34295055;\n  padding: 0 0 4px;\n  color: #342950;\n}\n.gal[data-theme="folio"] .pb-hero-art {\n  position: absolute;\n  right: 8%;\n  width: 320px;\n  height: 240px;\n  transform: rotate(-11deg);\n  z-index: 1;\n  pointer-events: none;\n}\n.gal[data-theme="folio"] .pb-hero-art svg {\n  width: 100%;\n  height: 100%;\n}\n.gal[data-theme="folio"] .pb-section-title {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  margin: 26px 0 15px;\n}\n.gal[data-theme="folio"] .pb-section-title h2 {\n  font-size: 17px;\n  letter-spacing: -0.2px;\n  margin: 0;\n}\n.gal[data-theme="folio"] .pb-section-title h2 small {\n  font-weight: 400;\n  color: var(--g-muted);\n  font-size: 11px;\n  margin-left: 10px;\n}\n.gal[data-theme="folio"] .pb-section-title > span {\n  font-size: 10px;\n  color: var(--g-muted);\n  white-space: nowrap;\n}\n.gal[data-theme="folio"] .pb-rank-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 14px;\n}\n.gal[data-theme="folio"] .pb-rank-panel {\n  border: 1px solid var(--g-line);\n  border-radius: 12px;\n  padding: 18px 17px 12px;\n  background: var(--pb-panel);\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.gal[data-theme="folio"] .pb-rank-head {\n  display: flex;\n  gap: 9px;\n  align-items: center;\n  margin-bottom: 15px;\n}\n.gal[data-theme="folio"] .pb-rank-head h3 {\n  font-size: 13px;\n  font-weight: 650;\n}\n.gal[data-theme="folio"] .pb-rank-icon {\n  width: 27px;\n  height: 27px;\n  display: grid;\n  place-items: center;\n  border-radius: 6px;\n  background: var(--pb-tint);\n  color: var(--pb-color);\n}\n.gal[data-theme="folio"] .pb-rank-arrow {\n  margin-left: auto;\n  color: var(--g-muted);\n}\n.gal[data-theme="folio"] button.pb-rank-row {\n  display: flex;\n  width: 100%;\n  gap: 10px;\n  padding: 9px 0;\n  text-align: left;\n}\n.gal[data-theme="folio"] .pb-rank-number {\n  font:\n    italic 14px Georgia,\n    serif;\n  color: #ad98cc;\n  width: 14px;\n  flex-shrink: 0;\n}\n.gal[data-theme="folio"] .pb-rank-row:first-of-type .pb-rank-number {\n  color: var(--pb-color);\n  font-size: 21px;\n  font-weight: 700;\n}\n.gal[data-theme="folio"] .pb-rank-info {\n  flex: 1;\n  min-width: 0;\n}\n.gal[data-theme="folio"] .pb-rank-info strong {\n  display: block;\n  font-size: 11px;\n  font-weight: 650;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.gal[data-theme="folio"] .pb-rank-info small {\n  display: block;\n  font-size: 10px;\n  color: var(--g-muted);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.gal[data-theme="folio"] .pb-rank-count {\n  font-size: 10px;\n  color: var(--g-muted);\n  font-variant-numeric: tabular-nums;\n}\n.gal[data-theme="folio"] button.pb-rank-more {\n  border-top: 1px solid var(--g-line);\n  padding: 11px 0 0;\n  margin-top: auto;\n  width: 100%;\n  justify-content: flex-start;\n  font-size: 10px;\n  color: var(--g-muted);\n}\n.gal[data-theme="folio"] .pb-rank-empty {\n  color: var(--g-muted);\n  font-size: 11px;\n  padding: 35px 0;\n  text-align: center;\n}\n.gal[data-theme="folio"] .pb-list-actions {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n}\n.gal[data-theme="folio"] button.pb-primary {\n  padding: 9px 14px;\n  background: var(--g-ink);\n  color: var(--pb-panel);\n  border-radius: 7px;\n  font-size: 12px;\n}\n.gal[data-theme="folio"] button.pb-primary:hover:not(:disabled) {\n  background: var(--pb-accent);\n  color: var(--g-on-accent);\n}\n.gal[data-theme="folio"] button.pb-refresh {\n  padding: 6px;\n  border-radius: 6px;\n  color: var(--g-muted);\n}\n.gal[data-theme="folio"] .pb-filter-bar {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 18px;\n}\n.gal[data-theme="folio"] .pb-tag-filters {\n  display: flex;\n  gap: 7px;\n  flex-wrap: wrap;\n}\n.gal[data-theme="folio"] .pb-tag-filters button {\n  font-size: 10px;\n  color: var(--g-muted);\n  border: 1px solid var(--g-line);\n  background: var(--pb-panel);\n  padding: 4px 8px;\n  border-radius: 20px;\n}\n.gal[data-theme="folio"] .pb-tag-filters button.active {\n  border-color: var(--pb-accent);\n  color: var(--pb-accent);\n  background: var(--pb-soft);\n}\n.gal[data-theme="folio"] .pb-filter-bar select {\n  width: auto;\n  max-width: 135px;\n  flex-shrink: 0;\n  font-size: 11px;\n  border: 0;\n  padding: 4px 0 4px 8px;\n  color: var(--g-muted);\n  background: transparent;\n}\n.gal[data-theme="folio"] .pb-cards {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 20px;\n}\n.gal[data-theme="folio"] button.pb-card {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0;\n  text-align: left;\n  border: 1px solid var(--g-line);\n  border-radius: 13px;\n  overflow: hidden;\n  background: var(--pb-panel);\n  min-width: 0;\n  transition:\n    transform 0.18s,\n    box-shadow 0.18s;\n}\n.gal[data-theme="folio"] button.pb-card:hover:not(:disabled) {\n  background: var(--pb-panel);\n  transform: translateY(-4px);\n  box-shadow: 0 12px 30px #2520330d;\n}\n.gal[data-theme="folio"] .pb-cover {\n  height: 152px;\n  background: var(--pb-tint);\n  position: relative;\n  overflow: hidden;\n  color: var(--pb-color);\n  flex-shrink: 0;\n}\n.gal[data-theme="folio"] .pb-cover > svg {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n.gal[data-theme="folio"] .pb-cover-label {\n  position: absolute;\n  left: 16px;\n  top: 14px;\n  font-size: 8px;\n  letter-spacing: 1.6px;\n  font-weight: 650;\n  z-index: 1;\n}\n.gal[data-theme="folio"] .pb-cover-code {\n  position: absolute;\n  right: 16px;\n  bottom: 11px;\n  font-size: 8px;\n  letter-spacing: 1.6px;\n  opacity: 0.65;\n}\n.gal[data-theme="folio"] .pb-card-content {\n  padding: 19px 19px 15px;\n  width: 100%;\n}\n.gal[data-theme="folio"] .pb-card h3 {\n  font-size: 15px;\n  font-weight: 650;\n  margin: 0 0 5px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.gal[data-theme="folio"] .pb-desc {\n  color: var(--g-muted);\n  font-size: 12px;\n  line-height: 1.8;\n  min-height: 43px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.gal[data-theme="folio"] .pb-tags {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n  margin: 12px 0 17px;\n  min-height: 20px;\n}\n.gal[data-theme="folio"] .pb-tags > span {\n  color: var(--g-muted);\n  background: var(--g-bg);\n  padding: 2px 6px;\n  border-radius: 3px;\n  font-size: 10px;\n  overflow-wrap: anywhere;\n}\n.gal[data-theme="folio"] .pb-card-foot {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding-top: 12px;\n  border-top: 1px solid var(--g-line);\n  font-size: 10px;\n  color: var(--g-muted);\n}\n.gal[data-theme="folio"] .pb-mini-avatar {\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n  background: var(--pb-tint);\n  color: var(--pb-color);\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  font-size: 8px;\n}\n.gal[data-theme="folio"] .pb-author {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.gal[data-theme="folio"] .pb-uses {\n  margin-left: auto;\n  white-space: nowrap;\n}\n.gal[data-theme="folio"] .pb-empty {\n  min-height: 230px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  gap: 14px;\n  color: var(--g-muted);\n  text-align: center;\n}\n.gal[data-theme="folio"] .pb-empty button,\n.gal[data-theme="folio"] .pb-pagination button {\n  border: 1px solid var(--g-line);\n  border-radius: 7px;\n  padding: 7px 12px;\n  font-size: 12px;\n}\n.gal[data-theme="folio"] .pb-pagination {\n  display: flex;\n  gap: 18px;\n  align-items: center;\n  justify-content: center;\n  margin: 25px 0;\n  font-size: 12px;\n}\n.gal[data-theme="folio"] .pb-footer {\n  display: flex;\n  justify-content: space-between;\n  gap: 15px;\n  margin-top: 34px;\n  font-size: 10px;\n  color: var(--g-muted);\n}\n.gal[data-theme="folio"] .gal-alert {\n  margin: 15px 24px;\n}\n.gal[data-theme="folio"] .gal-theme-picker {\n  position: relative;\n}\n.gal[data-theme="folio"] .gal-theme-picker > .gal-icon-button {\n  border: 1px solid var(--g-line);\n  border-radius: 50%;\n  width: 32px;\n  height: 32px;\n  padding: 0;\n}\n.gal[data-theme="folio"] .gal-theme-menu {\n  z-index: 15;\n  max-height: min(610px, 75vh);\n  overflow: auto;\n}\n.gal[data-theme="folio"] .gal-theme-menu button {\n  padding: 9px 12px;\n  border-radius: 7px;\n  min-height: 42px;\n}\n.gal[data-theme="folio"] .gal-overlay.gal-paper-detail-overlay {\n  display: flex;\n  justify-content: flex-end;\n  align-items: stretch;\n  padding: 0;\n  background: #19152638;\n  backdrop-filter: blur(3px);\n}\n.gal[data-theme="folio"] .pb-drawer {\n  width: min(540px, 100%);\n  height: 100%;\n  overflow: auto;\n  background: var(--pb-panel);\n  box-shadow: -20px 0 70px #19112422;\n  outline: none;\n  animation: pb-slide-in 0.23s ease-out;\n}\n.gal[data-theme="folio"] .pb-drawer-top {\n  position: sticky;\n  top: 0;\n  background: var(--pb-panel);\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 17px 27px;\n  z-index: 3;\n  border-bottom: 1px solid var(--g-line);\n  font-size: 11px;\n  color: var(--g-muted);\n}\n.gal[data-theme="folio"] .pb-drawer-top button {\n  border: 1px solid var(--g-line);\n  border-radius: 6px;\n  width: 29px;\n  height: 29px;\n}\n.gal[data-theme="folio"] .pb-drawer-cover {\n  height: 205px;\n}\n.gal[data-theme="folio"] .pb-drawer-content {\n  padding: 27px 32px 40px;\n}\n.gal[data-theme="folio"] .pb-drawer h2 {\n  font-size: 25px;\n  letter-spacing: -0.7px;\n  margin: 10px 0;\n  font-weight: 700;\n}\n.gal[data-theme="folio"] .pb-drawer-description {\n  color: var(--g-muted);\n  font-size: 13px;\n  overflow-wrap: anywhere;\n}\n.gal[data-theme="folio"] .pb-detail-meta {\n  display: flex;\n  gap: 15px;\n  flex-wrap: wrap;\n  font-size: 11px;\n  color: var(--g-muted);\n  margin: 15px 0 23px;\n}\n.gal[data-theme="folio"] .pb-detail-actions {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.gal[data-theme="folio"] .pb-detail-actions button:not(.pb-primary) {\n  padding: 8px 13px;\n  border: 1px solid var(--g-line);\n  border-radius: 7px;\n  font-size: 12px;\n}\n.gal[data-theme="folio"] button.pb-delete {\n  margin-left: auto;\n  color: #b66666;\n}\n.gal[data-theme="folio"] .pb-detail-tabs {\n  display: flex;\n  gap: 25px;\n  border-bottom: 1px solid var(--g-line);\n  margin: 25px 0 23px;\n}\n.gal[data-theme="folio"] .pb-detail-tabs button {\n  padding: 0 0 12px;\n  color: var(--g-muted);\n  font-size: 12px;\n  border-bottom: 2px solid transparent;\n}\n.gal[data-theme="folio"] .pb-detail-tabs button[aria-selected="true"] {\n  color: var(--pb-accent);\n  border-color: var(--pb-accent);\n}\n.gal[data-theme="folio"] .pb-detail-body h3 {\n  font-size: 13px;\n  margin: 22px 0 12px;\n  font-weight: 650;\n}\n.gal[data-theme="folio"] .pb-detail-body p {\n  color: var(--g-muted);\n  font-size: 12px;\n  line-height: 1.9;\n  margin: 10px 0;\n}\n.gal[data-theme="folio"] .pb-instruction {\n  white-space: pre-wrap;\n  word-break: break-word;\n  overflow-wrap: anywhere;\n  font:\n    12px/1.9 ui-monospace,\n    SFMono-Regular,\n    Consolas,\n    monospace;\n  background: var(--g-bg);\n  border: 1px solid var(--g-line);\n  border-radius: 8px;\n  padding: 16px;\n  margin: 14px 0;\n  max-height: 380px;\n  overflow: auto;\n}\n.gal[data-theme="folio"] .pb-file {\n  border: 1px solid var(--g-line);\n  border-radius: 7px;\n  margin: 9px 0;\n  font-size: 12px;\n  overflow: hidden;\n}\n.gal[data-theme="folio"] .pb-file summary {\n  display: flex;\n  gap: 9px;\n  align-items: center;\n  padding: 12px;\n  cursor: pointer;\n}\n.gal[data-theme="folio"] .pb-file summary > span {\n  overflow-wrap: anywhere;\n  min-width: 0;\n}\n.gal[data-theme="folio"] .pb-file summary:before {\n  content: "\u203A";\n  color: var(--g-muted);\n}\n.gal[data-theme="folio"] .pb-file[open] summary:before {\n  transform: rotate(90deg);\n}\n.gal[data-theme="folio"] .pb-file summary small {\n  margin-left: auto;\n  white-space: nowrap;\n  font-size: 10px;\n  color: var(--g-muted);\n}\n.gal[data-theme="folio"] .pb-file pre {\n  padding: 15px;\n  margin: 0;\n  background: var(--g-bg);\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  max-height: 450px;\n  overflow: auto;\n  font-size: 11px;\n}\n.gal[data-theme="folio"] button.pb-file-link {\n  display: flex;\n  justify-content: flex-start;\n  gap: 9px;\n  width: 100%;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--g-line);\n  font-size: 12px;\n  text-align: left;\n  overflow-wrap: anywhere;\n}\n.gal[data-theme="folio"] .pb-file-link span {\n  margin-left: auto;\n}\n.gal[data-theme="folio"][data-paper-dark="true"] .pb-hero {\n  background: #302a45;\n  color: #e4dbf9;\n}\n.gal[data-theme="folio"][data-paper-dark="true"] .pb-hero p {\n  color: #b8adc9;\n}\n.gal[data-theme="folio"][data-paper-dark="true"] .pb-hero-link {\n  color: #e4dbf9;\n  border-color: #b8adc9;\n}\n.gal[data-theme="folio"][data-paper-dark="true"] .pb-hero:after {\n  opacity: 0.12;\n}\n@keyframes pb-slide-in {\n  from {\n    transform: translateX(100%);\n  }\n  to {\n    transform: translateX(0);\n  }\n}\n@media (max-width: 1200px) {\n  .gal[data-theme="folio"] .pb-main {\n    padding: 30px 28px 45px;\n  }\n  .gal[data-theme="folio"] .pb-topbar {\n    padding: 15px 28px;\n  }\n  .gal[data-theme="folio"] .pb-rank-grid {\n    gap: 10px;\n  }\n  .gal[data-theme="folio"] .pb-rank-panel {\n    padding: 15px 11px 12px;\n  }\n  .gal[data-theme="folio"] .pb-rank-row {\n    gap: 6px;\n  }\n  .gal[data-theme="folio"] .pb-cards {\n    gap: 15px;\n  }\n  .gal[data-theme="folio"] .pb-hero-art {\n    right: 0;\n  }\n}\n@media (max-width: 1050px) {\n  .gal[data-theme="folio"] .pb-app {\n    grid-template-columns: 185px minmax(0, 1fr);\n  }\n  .gal[data-theme="folio"] .pb-sidebar {\n    padding: 30px 12px 20px;\n  }\n  .gal[data-theme="folio"] .pb-rank-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .gal[data-theme="folio"] .pb-cards {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .gal[data-theme="folio"] .pb-intro {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 18px;\n  }\n  .gal[data-theme="folio"] .pb-search {\n    width: 100%;\n  }\n  .gal[data-theme="folio"] .pb-theme-label {\n    display: none;\n  }\n  .gal[data-theme="folio"] .pb-hero-art {\n    right: -50px;\n    opacity: 0.6;\n  }\n  .gal[data-theme="folio"] .pb-hero-text {\n    max-width: 85%;\n  }\n}\n@media (max-width: 700px) {\n  .gal[data-theme="folio"] .pb-app {\n    display: block;\n  }\n  .gal[data-theme="folio"] .pb-sidebar {\n    display: none;\n  }\n  .gal[data-theme="folio"] .pb-topbar {\n    padding: 14px 20px;\n    min-height: 66px;\n    gap: 10px;\n  }\n  .gal[data-theme="folio"] .pb-top-right {\n    gap: 9px;\n  }\n  .gal[data-theme="folio"] .pb-storage span {\n    display: none;\n  }\n  .gal[data-theme="folio"] .pb-main {\n    padding: 26px 20px 40px;\n  }\n  .gal[data-theme="folio"] .pb-intro h1 {\n    font-size: 30px;\n  }\n  .gal[data-theme="folio"] .pb-tabs {\n    gap: 3px;\n  }\n  .gal[data-theme="folio"] .pb-tabs button {\n    padding: 7px 11px;\n    font-size: 11px;\n  }\n  .gal[data-theme="folio"] .pb-hero {\n    height: 205px;\n    padding: 22px;\n  }\n  .gal[data-theme="folio"] .pb-hero h2 {\n    font-size: 21px;\n  }\n  .gal[data-theme="folio"] .pb-hero-text {\n    max-width: 100%;\n  }\n  .gal[data-theme="folio"] .pb-hero-art {\n    right: -95px;\n    top: 3px;\n    opacity: 0.18;\n  }\n  .gal[data-theme="folio"] .pb-rank-grid {\n    gap: 10px;\n  }\n  .gal[data-theme="folio"] .pb-rank-count {\n    font-size: 9px;\n  }\n  .gal[data-theme="folio"] .pb-rank-info strong {\n    font-size: 10px;\n  }\n  .gal[data-theme="folio"] .pb-cards {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .gal[data-theme="folio"] .pb-cover {\n    height: 175px;\n  }\n  .gal[data-theme="folio"] .pb-drawer-cover {\n    height: 190px;\n  }\n  .gal[data-theme="folio"] .pb-filter-bar {\n    flex-wrap: wrap;\n  }\n  .gal[data-theme="folio"] .pb-section-title h2 small {\n    display: inline-block;\n    margin-left: 7px;\n  }\n  .gal[data-theme="folio"] .pb-drawer-content {\n    padding: 24px 22px 30px;\n  }\n  .gal[data-theme="folio"] .pb-detail-actions {\n    gap: 6px;\n  }\n  .gal[data-theme="folio"] .pb-detail-actions button {\n    padding: 8px 10px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .gal[data-theme="folio"] .pb-drawer {\n    animation: none;\n  }\n  .gal[data-theme="folio"] button.pb-card {\n    transition: none;\n  }\n}\n';

// src/client/index.jsx
var NS = "dsh-gallery";
var TYPES2 = { skill: "Skill", agent: "Agent", mcp: "MCP", workflow: "Workflow" };
var blank = () => ({
  type: "skill",
  name: "",
  description: "",
  tags: [],
  files: [],
  metadata: {},
  references: []
});
var when = (s, language) => s ? new Date(s).toLocaleString(language) : "";
var fail2 = (e) => e?.rpcError?.message || e?.message || String(e);
async function call(remote, name, ...args) {
  const r = await remote[name](...args);
  if (r?.ok === false) throw new Error(r.error?.message || "Gallery \u8BF7\u6C42\u5931\u8D25");
  return r?.ok === true ? r.value : r;
}
var json2 = JSON.stringify;
function download(name, value, type = "application/json") {
  const url = URL.createObjectURL(new Blob([value], { type })), a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function exportResource(content) {
  download(
    `${content.name}.gallery.json`,
    json2(
      {
        format: "dsh-gallery-resource",
        schemaVersion: 2,
        resource: {
          type: content.type,
          name: content.name,
          description: content.description,
          tags: content.tags,
          files: content.files,
          metadata: content.metadata,
          references: content.references
        },
        source: {
          libraryId: content.libraryId,
          id: content.id,
          digest: content.digest
        }
      },
      null,
      2
    )
  );
}
function Icon({ size = 20 }) {
  return /* @__PURE__ */ import_react19.default.createElement(BrandIcon, { size });
}
function GalleryContent({ remote }) {
  const l = useGalleryText();
  const [theme, setTheme] = (0, import_react19.useState)(() => loadTheme(globalThis.localStorage));
  const [paperDark, setPaperDark] = (0, import_react19.useState)(() => {
    try {
      return globalThis.localStorage?.getItem("dsh-gallery-paper-dark") === "true";
    } catch {
      return false;
    }
  });
  const [motionPaused, setMotionPaused] = (0, import_react19.useState)(false);
  const [themeMenu, setThemeMenu] = (0, import_react19.useState)(false);
  const themeMenuRef = (0, import_react19.useRef)(null);
  (0, import_react19.useEffect)(() => {
    if (!themeMenu) return;
    const closeOutside = (event) => {
      if (!themeMenuRef.current?.contains(event.target)) setThemeMenu(false);
    };
    const closeEscape = (event) => {
      if (event.key === "Escape") setThemeMenu(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeEscape);
    };
  }, [themeMenu]);
  const [status, setStatus] = (0, import_react19.useState)(null), [error, setError] = (0, import_react19.useState)(""), [notice, updateNotice] = (0, import_react19.useState)(null), [busy, setBusy] = (0, import_react19.useState)(false);
  function setNotice(message) {
    updateNotice(message ? { message } : null);
  }
  (0, import_react19.useEffect)(() => {
    if (!notice) return;
    const root = document.createElement("div");
    root.className = "gal gal-toast-host";
    root.dataset.theme = theme;
    root.lang = l.language;
    root.dataset.paperDark = String(paperDark);
    const toast = document.createElement("div");
    toast.className = "gal-notice";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    const mark = document.createElement("span");
    mark.textContent = "\u2713";
    mark.setAttribute("aria-hidden", "true");
    const message = document.createElement("span");
    message.textContent = l(notice.message);
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "\xD7";
    close.setAttribute("aria-label", l("\u5173\u95ED\u63D0\u793A"));
    close.addEventListener("click", () => updateNotice(null));
    toast.append(mark, message, close);
    root.append(toast);
    document.body.append(root);
    const timer = setTimeout(() => updateNotice(null), 5e3);
    return () => {
      clearTimeout(timer);
      root.remove();
    };
  }, [notice, theme, paperDark, l]);
  const [boards, setBoards] = (0, import_react19.useState)([]);
  const [items, setItems] = (0, import_react19.useState)([]), [total, setTotal] = (0, import_react19.useState)(0), [type, setType] = (0, import_react19.useState)(""), [scope, setScope] = (0, import_react19.useState)("all"), [q, setQ] = (0, import_react19.useState)(""), [refresh, setRefresh] = (0, import_react19.useState)(0), [offset, setOffset] = (0, import_react19.useState)(0), [loading, setLoading] = (0, import_react19.useState)(false);
  const [selected, setSelected] = (0, import_react19.useState)(null), [editor, setEditor] = (0, import_react19.useState)(null);
  const [creation, setCreation] = (0, import_react19.useState)(null);
  const [skillWizard, setSkillWizard] = (0, import_react19.useState)(false);
  const [agentWizard, setAgentWizard] = (0, import_react19.useState)(false);
  const [mcpWizard, setMcpWizard] = (0, import_react19.useState)(false);
  const [workflowWizard, setWorkflowWizard] = (0, import_react19.useState)(false);
  const [storageSettings, setStorageSettings] = (0, import_react19.useState)(null);
  const [connectionResult, setConnectionResult] = (0, import_react19.useState)("");
  const [confirmation, setConfirmation] = (0, import_react19.useState)(null);
  const confirmAction = (message) => new Promise((resolve) => setConfirmation({ message, resolve }));
  function answerConfirmation(value) {
    const current = confirmation;
    setConfirmation(null);
    current?.resolve(value);
  }
  async function run(fn) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      return await fn();
    } catch (e) {
      setError(l(fail2(e)));
    } finally {
      setBusy(false);
    }
  }
  (0, import_react19.useEffect)(() => {
    let live = true;
    call(remote, "uiStatus").then((x) => {
      if (live) {
        setStatus(x);
        if (x.storage && !x.storage.configured) {
          setStorageSettings(x.storage);
        }
      }
    }).catch((e) => {
      if (live) setError(l(fail2(e)));
    });
    return () => {
      live = false;
    };
  }, []);
  (0, import_react19.useEffect)(() => {
    if (!status?.ready || theme === "folio") return;
    let live = true;
    setLoading(true);
    const timer = setTimeout(
      () => (type ? call(remote, "uiList", json2({ type, scope, q, limit: 48, offset })) : Promise.all(
        Object.keys(TYPES2).map(async (key) => ({
          type: key,
          ...await call(
            remote,
            "uiList",
            json2({ type: key, q, sort: "usage", limit: 10, offset: 0 })
          )
        }))
      )).then((x) => {
        if (live) {
          if (type) {
            setItems(x.items);
            setTotal(x.total);
          } else {
            setBoards(x);
            setTotal(x.reduce((sum, board) => sum + board.total, 0));
          }
        }
      }).catch((e) => {
        if (live) setError(l(fail2(e)));
      }).finally(() => {
        if (live) setLoading(false);
      }),
      180
    );
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [
    status?.ready,
    theme,
    status?.storage?.activeLibraryId,
    type,
    scope,
    q,
    offset,
    refresh
  ]);
  async function load(id) {
    const r = await call(remote, "uiGet", id);
    setSelected(r);
    return r;
  }
  function edit(r, resourceType = type) {
    setNotice("");
    setError("");
    if (!r && !resourceType) return;
    setSelected(null);
    if (!r && ["skill", "agent", "workflow"].includes(resourceType)) {
      setCreation(resourceType);
      return;
    }
    if ((r?.type || resourceType) === "skill") {
      setSkillWizard({ resource: r || null });
      return;
    }
    if ((r?.type || resourceType) === "agent") {
      setAgentWizard({ resource: r || null });
      return;
    }
    if ((r?.type || resourceType) === "mcp") {
      setMcpWizard({ resource: r || null });
      return;
    }
    if ((r?.type || resourceType) === "workflow") {
      setWorkflowWizard({ resource: r || null });
      return;
    }
    const d = r || { ...blank(), type: resourceType };
    setEditor({
      id: r?.id,
      revision: r?.revision,
      resource: structuredClone(d),
      tags: d.tags.join(", "),
      metadata: json2(d.metadata, null, 2),
      references: json2(d.references, null, 2),
      fileIndex: 0,
      newPath: "",
      importError: "",
      initialDraft: draftFingerprint({ resource: d, tags: d.tags.join(", "), metadata: json2(d.metadata, null, 2), references: json2(d.references, null, 2) })
    });
  }
  function startResource(importedResource) {
    const wizard = { resource: null, importedResource };
    if (creation === "workflow") setWorkflowWizard(wizard);
    else if (creation === "skill") setSkillWizard(wizard);
    else setAgentWizard(wizard);
    setCreation(null);
  }
  function change(key, value) {
    setEditor((x) => ({ ...x, [key]: value }));
  }
  function field(key, value) {
    setEditor((x) => ({ ...x, resource: { ...x.resource, [key]: value } }));
  }
  async function upload(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    try {
      if (files.length === 1 && files[0].name.endsWith(".json")) {
        const raw = await files[0].text();
        let bundle;
        try {
          bundle = JSON.parse(raw);
        } catch {
        }
        if (bundle?.format === "dsh-gallery-resource" && [1, 2].includes(bundle.schemaVersion) && bundle.resource) {
          const r = bundle.resource;
          if (r.type !== editor.resource.type)
            throw new Error(
              l("\u8D44\u6E90\u5305\u7C7B\u578B\u4E0D\u5339\u914D\uFF0C\u8BF7\u5728 {0} \u5206\u7C7B\u4E2D\u5BFC\u5165\u3002", TYPES2[r.type] || r.type)
            );
          setEditor((x) => ({
            ...x,
            resource: { ...blank(), ...r },
            tags: (r.tags || []).join(", "),
            metadata: json2(r.metadata || {}, null, 2),
            references: json2(r.references || [], null, 2),
            fileIndex: 0,
            importError: ""
          }));
          return;
        }
      }
      const incoming = [];
      let size = 0;
      for (const f of files) {
        size += f.size;
        if (size > 5 * 1024 * 1024) throw new Error(l("\u6587\u4EF6\u603B\u91CF\u4E0D\u80FD\u8D85\u8FC7 5 MiB"));
        const bytes = new Uint8Array(await f.arrayBuffer());
        let content2, encoding = "utf8";
        try {
          content2 = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
          if (content2.includes("\0")) throw new Error();
        } catch {
          encoding = "base64";
          content2 = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result).split(",")[1]);
            reader.onerror = reject;
            reader.readAsDataURL(f);
          });
        }
        incoming.push({
          path: f.webkitRelativePath || f.name,
          encoding,
          content: content2
        });
      }
      setEditor((x) => {
        const merged = new Map(x.resource.files.map((f) => [f.path, f]));
        for (const f of incoming) merged.set(f.path, f);
        return {
          ...x,
          resource: {
            ...x.resource,
            name: x.resource.name || files[0].name.replace(/\.[^.]+$/, ""),
            files: [...merged.values()]
          },
          importError: ""
        };
      });
    } catch (e) {
      setEditor((x) => ({ ...x, importError: fail2(e) }));
    }
  }
  async function save() {
    const resource = {
      ...editor.resource,
      tags: editor.tags.split(/[,，]/).map((x) => x.trim()).filter(Boolean),
      metadata: JSON.parse(editor.metadata),
      references: JSON.parse(editor.references)
    };
    const r = editor.id ? await call(
      remote,
      "uiUpdate",
      editor.id,
      json2({ resource, expectedRevision: editor.revision })
    ) : await call(remote, "uiCreate", json2(resource));
    setEditor(null);
    await load(r.id);
    setRefresh((x) => x + 1);
    setNotice(l("\u8D44\u6E90\u5DF2\u4FDD\u5B58\u3002"));
  }
  async function closeEditor() {
    if (busy) return;
    const dirty = editor && draftFingerprint({ resource: editor.resource, tags: editor.tags, metadata: editor.metadata, references: editor.references }) !== editor.initialDraft;
    if (!dirty || await confirmAction(l("\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF1F"))) setEditor(null);
  }
  function closeStorage() {
    if (busy) return;
    return run(async () => {
      if (!storageSettings.configured) {
        const storage = await call(remote, "uiConfigureStorage", json2({ type: "internal" }));
        setStatus((x) => ({ ...x, storage }));
      }
      setStorageSettings(null);
    });
  }
  async function removeResource(resource) {
    if (busy || !await confirmAction(
      l("\u5220\u9664\u300C{0}\u300D\uFF1F\u8D44\u6E90\u548C\u7D2F\u8BA1\u8C03\u7528\u8BB0\u5F55\u5C06\u88AB\u5220\u9664\uFF0C\u65E0\u6CD5\u6062\u590D\u3002", resource.name)
    ))
      return;
    await run(async () => {
      await call(
        remote,
        "uiDelete",
        resource.id,
        json2({ expectedRevision: resource.revision })
      );
      setSelected(null);
      setOffset(0);
      setRefresh((x) => x + 1);
      setNotice(l("\u8D44\u6E90\u5DF2\u5220\u9664\u3002"));
    });
  }
  const content = selected;
  const { gatesWithoutInput, needsDev } = (0, import_react19.useMemo)(() => workflowRegistrationInfo(selected), [selected]);
  const registrationWarning = [
    needsDev && l("\u6B64\u6A21\u677F\u542B\u6307\u6807\u5224\u65AD\u6216\u4EC5\u4F20\u76F4\u63A5\u4E0A\u6E38\u7ED3\u679C\u7684\u914D\u7F6E\u3002TeamFlow 0.2.16 \u7A33\u5B9A\u7248\u4F1A\u5FFD\u7565\u8FD9\u4E9B\u8BBE\u7F6E\uFF0C\u8BF7\u4F7F\u7528\u652F\u6301\u5B83\u4EEC\u7684\u5F00\u53D1\u7248\u6267\u884C\u3002"),
    !!gatesWithoutInput?.length && l("\u4EE5\u4E0B\u95E8\u63A7\u7F3A\u5C11\u73AF\u5916\u8F93\u5165\uFF1A{0}\u3002\u542F\u52A8\u524D\u8BF7\u4ECE\u73AF\u5916\u4EFB\u52A1\u8FDE\u5230\u5BF9\u5E94\u5FAA\u73AF\u7684\u9996\u8F6E\u6267\u884C\u8282\u70B9\u3002", new Intl.ListFormat(l.language).format(gatesWithoutInput))
  ].filter(Boolean).join(" ");
  const activeFile = editor?.resource.files[editor.fileIndex];
  const chooseFilter = (t) => {
    setType(t);
    setOffset(0);
  };
  const themePicker = /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-theme-picker", ref: themeMenuRef }, /* @__PURE__ */ import_react19.default.createElement(
    "button",
    {
      className: "gal-icon-button",
      "aria-label": l("\u5207\u6362\u4E3B\u9898"),
      "aria-expanded": themeMenu,
      title: l("\u4E3B\u9898 \xB7 {0}", l(THEMES.find((item) => item.id === theme)?.label)),
      onClick: () => setThemeMenu((open) => !open)
    },
    /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "palette", size: 20 })
  ), themeMenu && /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-theme-menu", role: "group", "aria-label": l("\u9009\u62E9\u4E3B\u9898") }, THEMES.map((item) => /* @__PURE__ */ import_react19.default.createElement(
    "button",
    {
      key: item.id,
      "aria-pressed": theme === item.id,
      onClick: () => {
        saveTheme(globalThis.localStorage, item.id);
        setTheme(item.id);
        setThemeMenu(false);
      }
    },
    /* @__PURE__ */ import_react19.default.createElement(
      "span",
      {
        className: `gal-theme-swatch ${item.id}`,
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ import_react19.default.createElement("span", null, /* @__PURE__ */ import_react19.default.createElement("strong", null, l(item.label)), /* @__PURE__ */ import_react19.default.createElement("small", null, l(item.hint))),
    theme === item.id && /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "check", size: 16 })
  ))));
  const openStorage = () => run(async () => {
    const settings = await call(remote, "uiStorageSettings");
    setStorageSettings(settings);
    setConnectionResult("");
  });
  const publishWorkflow = () => run(async () => {
    const result = await verifyTeamflowRegistration(await call(remote, "uiPublishWorkflow", selected.id));
    setNotice(l("\u5DF2\u6CE8\u518C\u5E76\u786E\u8BA4 TeamFlow \u53EF\u8BFB\u53D6\uFF1A{0} v{1}\u3002\u8BF7\u91CD\u65B0\u6253\u5F00\u6A21\u677F\u5E93\u5237\u65B0\u3002", result.name, result.version));
  });
  return /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal", lang: l.language, "data-theme": theme, "data-motion-paused": motionPaused, "data-paper-dark": paperDark }, theme === "astral" && /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-astral-sky", "aria-hidden": "true" }, /* @__PURE__ */ import_react19.default.createElement("svg", { className: "gal-astral-chart", viewBox: "0 0 540 240", fill: "none" }, /* @__PURE__ */ import_react19.default.createElement("g", { stroke: "currentColor", strokeWidth: "0.7" }, /* @__PURE__ */ import_react19.default.createElement("circle", { cx: "270", cy: "68", r: "144" }), /* @__PURE__ */ import_react19.default.createElement("circle", { cx: "270", cy: "68", r: "126", strokeDasharray: "2 5" }), /* @__PURE__ */ import_react19.default.createElement("circle", { cx: "270", cy: "68", r: "106" }), /* @__PURE__ */ import_react19.default.createElement("path", { d: "M24 68h492M270 0v224M133 0l274 136M407 0L133 136", opacity: ".45" })), /* @__PURE__ */ import_react19.default.createElement("circle", { className: "gal-astral-orbit", cx: "376", cy: "68", r: "3.5", fill: "#fff4c9" }), /* @__PURE__ */ import_react19.default.createElement("path", { d: "M270 43l5 20 20 5-20 5-5 20-5-20-20-5 20-5z", fill: "#fff1c9" })), /* @__PURE__ */ import_react19.default.createElement("span", { className: "gal-astral-meteor" }), /* @__PURE__ */ import_react19.default.createElement("span", { className: "gal-astral-meteor" }), /* @__PURE__ */ import_react19.default.createElement("span", { className: "gal-astral-meteor" })), (theme !== "folio" || !status?.ready) && /* @__PURE__ */ import_react19.default.createElement("header", { className: "gal-header" }, theme === "anime" && /* @__PURE__ */ import_react19.default.createElement(AnimeMascot, null), /* @__PURE__ */ import_react19.default.createElement("div", null, /* @__PURE__ */ import_react19.default.createElement("h1", null, /* @__PURE__ */ import_react19.default.createElement(BrandIcon, { size: 32 }), "Gallery", theme === "astral" && /* @__PURE__ */ import_react19.default.createElement("span", { className: "gal-astral-title" }, l("\u938F\u91D1\u661F\u7A79")))), /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-header-actions" }, theme === "astral" && /* @__PURE__ */ import_react19.default.createElement(
    "button",
    {
      className: "gal-astral-motion",
      type: "button",
      onClick: () => setMotionPaused((paused) => !paused)
    },
    motionPaused ? l("\u7EE7\u7EED\u52A8\u6548") : l("\u6682\u505C\u52A8\u6548")
  ), themePicker, /* @__PURE__ */ import_react19.default.createElement(
    "button",
    {
      className: "gal-icon-button",
      "aria-label": l("\u5B58\u50A8\u8BBE\u7F6E"),
      title: l("\u5B58\u50A8\u8BBE\u7F6E \xB7 ") + l(status?.storage?.libraries.find(
        (l2) => l2.id === status.storage.activeLibraryId
      )?.name || "\u672C\u5730\u8D44\u6E90\u5E93"),
      disabled: busy || !status?.ready,
      onClick: () => run(async () => {
        const settings = await call(remote, "uiStorageSettings");
        setStorageSettings(settings);
        setConnectionResult("");
      })
    },
    /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "settings", size: 20 })
  ))), error && /* @__PURE__ */ import_react19.default.createElement("div", { role: "alert", className: "gal-alert" }, l(error), /* @__PURE__ */ import_react19.default.createElement("button", { "aria-label": l("\u5173\u95ED\u9519\u8BEF"), onClick: () => setError("") }, /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "close" }))), !status?.ready ? /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-empty" }, error ? l("\u8D44\u6E90\u5E93\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u63D0\u793A\u540E\u5237\u65B0\u3002") : l("\u6B63\u5728\u6253\u5F00\u672C\u5730\u8D44\u6E90\u5E93\u2026")) : theme === "folio" ? /* @__PURE__ */ import_react19.default.createElement(
    PaperBrowser,
    {
      remote,
      status,
      refresh,
      busy,
      onError: setError,
      onOpen: (r) => run(() => load(r.id)),
      onCreate: (resourceType) => {
        chooseFilter(resourceType);
        edit(null, resourceType);
      },
      onRefresh: () => {
        setError("");
        setRefresh((x) => x + 1);
      },
      onStorage: openStorage,
      themePicker,
      dark: paperDark,
      onToggleDark: () => setPaperDark((current) => {
        const next = !current;
        try {
          globalThis.localStorage?.setItem("dsh-gallery-paper-dark", String(next));
        } catch {
        }
        return next;
      })
    }
  ) : /* @__PURE__ */ import_react19.default.createElement(import_react19.default.Fragment, null, /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-toolbar" }, /* @__PURE__ */ import_react19.default.createElement("nav", { className: "gal-filters", "aria-label": l("\u8D44\u6E90\u7C7B\u578B") }, /* @__PURE__ */ import_react19.default.createElement(
    "button",
    {
      className: !type ? "active" : "",
      "aria-pressed": !type,
      onClick: () => {
        setScope("all");
        chooseFilter("");
      }
    },
    /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "grid" }),
    l("\u5168\u90E8")
  ), Object.entries(TYPES2).map(([key, label]) => /* @__PURE__ */ import_react19.default.createElement(
    "button",
    {
      key,
      className: type === key ? "active" : "",
      "aria-pressed": type === key,
      onClick: () => chooseFilter(key)
    },
    /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: key }),
    l(label)
  ))), /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-search-wrap" }, /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "search" }), /* @__PURE__ */ import_react19.default.createElement(
    "input",
    {
      "aria-label": l("\u641C\u7D22\u8D44\u6E90"),
      className: "gal-search",
      placeholder: l("\u641C\u7D22\u8D44\u6E90\u3001\u7528\u6237\u540D\u6216\u6807\u7B7E\u2026"),
      value: q,
      onChange: (e) => {
        setQ(e.target.value);
        setOffset(0);
      }
    }
  ))), /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-list-heading" }, /* @__PURE__ */ import_react19.default.createElement("span", null, type ? TYPES2[type] : l("\u8C03\u7528\u699C"), " ", /* @__PURE__ */ import_react19.default.createElement("strong", null, total)), /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-list-actions" }, type && /* @__PURE__ */ import_react19.default.createElement(
    "button",
    {
      className: "gal-primary",
      disabled: busy,
      onClick: () => edit(null)
    },
    /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "plus" }),
    l("\u65B0\u5EFA "),
    TYPES2[type]
  ), /* @__PURE__ */ import_react19.default.createElement(
    "button",
    {
      className: "gal-icon-button",
      title: l("\u5237\u65B0\u8D44\u6E90"),
      "aria-label": l("\u5237\u65B0"),
      disabled: busy,
      onClick: () => setRefresh((x) => x + 1)
    },
    /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "refresh" })
  ))), loading ? /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-empty" }, l("\u6B63\u5728\u52A0\u8F7D\u8D44\u6E90\u2026")) : !type ? /* @__PURE__ */ import_react19.default.createElement(
    Leaderboards,
    {
      boards,
      busy,
      filtered: !!q,
      onOpen: (r) => run(() => load(r.id)),
      onCategory: chooseFilter
    }
  ) : items.length === 0 ? /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-empty" }, /* @__PURE__ */ import_react19.default.createElement(Icon, null), /* @__PURE__ */ import_react19.default.createElement("h3", null, q || type || scope !== "all" ? l("\u6CA1\u6709\u5339\u914D\u7684\u8D44\u6E90") : l("\u6682\u65E0\u8D44\u6E90")), /* @__PURE__ */ import_react19.default.createElement("p", null, q || type || scope !== "all" ? l("\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\u6216\u5206\u7C7B\u3002") : l("\u9009\u62E9\u5206\u7C7B\u540E\u65B0\u5EFA\u8D44\u6E90\u3002"))) : /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-resource-grid" }, items.map((r) => /* @__PURE__ */ import_react19.default.createElement(
    "button",
    {
      key: r.id,
      className: "gal-resource-card",
      title: r.name,
      disabled: busy,
      onClick: () => run(() => load(r.id))
    },
    /* @__PURE__ */ import_react19.default.createElement(ResourceCover, { resource: r }),
    /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-resource-content" }, /* @__PURE__ */ import_react19.default.createElement("h3", null, r.name), r.description && /* @__PURE__ */ import_react19.default.createElement("p", null, r.description)),
    /* @__PURE__ */ import_react19.default.createElement(
      "p",
      {
        className: "gal-card-creator",
        title: l("\u521B\u5EFA\u8005\uFF1A{0}", r.creator?.username || l("\u672A\u8BB0\u5F55"))
      },
      /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "user", size: 15 }),
      r.creator?.username || l("\u672A\u8BB0\u5F55")
    ),
    /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-tags" }, r.tags.slice(0, 2).map((t) => /* @__PURE__ */ import_react19.default.createElement("span", { key: t }, t))),
    /* @__PURE__ */ import_react19.default.createElement("footer", null, hasResourceCover(r.type) && /* @__PURE__ */ import_react19.default.createElement(
      "span",
      {
        title: l("\u7D2F\u8BA1\u8C03\u7528\u6B21\u6570"),
        "aria-label": l("\u7D2F\u8BA1\u8C03\u7528 {0} \u6B21", r.usageCount ?? 0)
      },
      /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "usage", size: 15 }),
      (r.usageCount ?? 0).toLocaleString(l.language),
      l(" \u6B21")
    ), /* @__PURE__ */ import_react19.default.createElement("span", { title: l("\u6587\u4EF6\u6570\u91CF") }, /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "file", size: 15 }), r.fileCount), /* @__PURE__ */ import_react19.default.createElement("span", { title: l("\u66F4\u65B0\u65F6\u95F4") }, /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "clock", size: 15 }), new Date(r.updatedAt).toLocaleDateString(l.language)))
  ))), type && total > 48 && /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-pagination" }, /* @__PURE__ */ import_react19.default.createElement(
    "button",
    {
      disabled: !offset,
      onClick: () => setOffset((x) => Math.max(0, x - 48))
    },
    l("\u4E0A\u4E00\u9875")
  ), /* @__PURE__ */ import_react19.default.createElement("span", null, Math.floor(offset / 48) + 1, " / ", Math.ceil(total / 48)), /* @__PURE__ */ import_react19.default.createElement(
    "button",
    {
      disabled: offset + 48 >= total,
      onClick: () => setOffset((x) => x + 48)
    },
    l("\u4E0B\u4E00\u9875")
  ))), creation && /* @__PURE__ */ import_react19.default.createElement(
    ResourceStart,
    {
      type: creation,
      onClose: () => setCreation(null),
      onBlank: () => startResource(),
      onImported: startResource,
      onBrowse: (payload) => call(remote, "uiImportDirectory", json2(payload)),
      onRead: (payload) => call(remote, "uiImportResource", json2(payload))
    }
  ), workflowWizard && /* @__PURE__ */ import_react19.default.createElement(WorkflowWizard, { onExtract: (resourceId) => call(remote, "uiExtractWorkflowAgent", json2({ resourceId })), onGet: (id) => call(remote, "uiGet", id), onList: async (type2) => {
    const rows = [];
    for (let offset2 = 0; ; offset2 += 100) {
      const page = await call(remote, "uiList", json2({ type: type2, limit: 100, offset: offset2 }));
      rows.push(...page.items);
      if (rows.length >= page.total || !page.items.length) return rows;
    }
  }, resource: workflowWizard.resource, importedResource: workflowWizard.importedResource, onClose: async (dirty) => {
    if (!dirty || await confirmAction(l("\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684 Workflow\uFF1F"))) setWorkflowWizard(false);
  }, onSave: async (resource) => {
    const existing = workflowWizard.resource;
    await (existing ? call(remote, "uiUpdate", existing.id, json2({ resource, expectedRevision: existing.revision })) : call(remote, "uiCreate", json2(resource)));
    setSelected(null);
    setWorkflowWizard(false);
    setRefresh((x) => x + 1);
    setNotice(l("Workflow \u5DF2\u4FDD\u5B58\u3002"));
  } }), mcpWizard && /* @__PURE__ */ import_react19.default.createElement(
    McpWizard,
    {
      resource: mcpWizard.resource,
      onClose: async (dirty) => {
        if (!dirty || await confirmAction(l("\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684 MCP\uFF1F")))
          setMcpWizard(false);
      },
      onCheck: (config) => call(remote, "uiCheckMcp", json2(config)),
      onSave: async (resource) => {
        const existing = mcpWizard.resource;
        await (existing ? call(
          remote,
          "uiUpdate",
          existing.id,
          json2({ resource, expectedRevision: existing.revision })
        ) : call(remote, "uiCreate", json2(resource)));
        setSelected(null);
        setMcpWizard(false);
        setRefresh((x) => x + 1);
        setNotice(l("MCP \u5DF2\u4FDD\u5B58\u3002"));
      }
    }
  ), agentWizard && /* @__PURE__ */ import_react19.default.createElement(
    AgentWizard,
    {
      importedResource: agentWizard.importedResource,
      resource: agentWizard.resource,
      onClose: async (dirty) => {
        if (!dirty || await confirmAction(l("\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684 Agent\uFF1F")))
          setAgentWizard(false);
      },
      onSave: async (resource) => {
        const existing = agentWizard.resource;
        await (existing ? call(
          remote,
          "uiUpdate",
          existing.id,
          json2({ resource, expectedRevision: existing.revision })
        ) : call(remote, "uiCreate", json2(resource)));
        setSelected(null);
        setAgentWizard(false);
        setRefresh((x) => x + 1);
        setNotice(l("Agent \u5DF2\u4FDD\u5B58\u3002"));
      }
    }
  ), skillWizard && /* @__PURE__ */ import_react19.default.createElement(
    SkillWizard,
    {
      importedResource: skillWizard.importedResource,
      resource: skillWizard.resource,
      onClose: async (dirty) => {
        if (!dirty || await confirmAction(l("\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684 Skill\uFF1F")))
          setSkillWizard(false);
      },
      onSave: async (resource) => {
        const existing = skillWizard.resource;
        await (existing ? call(
          remote,
          "uiUpdate",
          existing.id,
          json2({ resource, expectedRevision: existing.revision })
        ) : call(remote, "uiCreate", json2(resource)));
        setSelected(null);
        setSkillWizard(false);
        setRefresh((x) => x + 1);
        setNotice(l("Skill \u5DF2\u4FDD\u5B58\u3002"));
      }
    }
  ), theme === "folio" && selected && !editor && !skillWizard && !agentWizard && !mcpWizard && !workflowWizard && /* @__PURE__ */ import_react19.default.createElement(
    PaperDetail,
    {
      key: selected.id,
      resource: selected,
      busy,
      error: l(error),
      onClose: () => setSelected(null),
      onEdit: () => edit(selected),
      onDelete: () => removeResource(selected),
      onExport: () => exportResource(selected),
      onPublish: publishWorkflow,
      registrationWarning
    }
  ), theme !== "folio" && selected && !editor && !skillWizard && !agentWizard && !mcpWizard && !workflowWizard && /* @__PURE__ */ import_react19.default.createElement(Modal, { onClose: () => !busy && setSelected(null) }, /* @__PURE__ */ import_react19.default.createElement(
    "section",
    {
      tabIndex: -1,
      className: "gal-dialog gal-detail",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": l("\u8D44\u6E90\u8BE6\u60C5")
    },
    /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-dialog-head" }, /* @__PURE__ */ import_react19.default.createElement("div", null, /* @__PURE__ */ import_react19.default.createElement("span", { className: "gal-pill " + selected.type }, /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: selected.type, size: 16 }), TYPES2[selected.type]), /* @__PURE__ */ import_react19.default.createElement("h2", null, content.name), /* @__PURE__ */ import_react19.default.createElement("p", null, l("\u521B\u5EFA\u8005\uFF1A"), content.creator?.username || l("\u672A\u8BB0\u5F55")), /* @__PURE__ */ import_react19.default.createElement("p", null, l("\u66F4\u65B0\u4E8E "), when(selected.updatedAt, l.language))), /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        disabled: busy,
        "aria-label": l("\u5173\u95ED\u8BE6\u60C5"),
        onClick: () => setSelected(null)
      },
      /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "close" })
    )),
    hasResourceCover(content.type) && /* @__PURE__ */ import_react19.default.createElement(ResourceCover, { resource: content }),
    selected.type === "workflow" && selected.metadata?.workflowCanvas?.agents?.some(
      (agent) => agent.skills?.length || agent.mcps?.length
    ) && /* @__PURE__ */ import_react19.default.createElement("p", null, l("\u539F\u6709 Skill \u548C MCP \u5F15\u7528\u4FDD\u7559\u5728 Gallery \u4E2D\u3002TeamFlow \u6309 Agent \u8282\u70B9\u7684\u4E24\u4E2A\u5F00\u5173\u542F\u7528\u8D44\u6E90\u3002")),
    registrationWarning && /* @__PURE__ */ import_react19.default.createElement("p", { role: "status", className: "gal-flow-input-warning" }, registrationWarning),
    /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-detail-actions" }, selected.type === "workflow" && selected.files.some((f) => f.path === "workflow.json") && /* @__PURE__ */ import_react19.default.createElement("button", { disabled: busy, onClick: publishWorkflow }, /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "workflow" }), l("\u6CE8\u518C\u5230 TeamFlow")), selected.canEdit && /* @__PURE__ */ import_react19.default.createElement("button", { disabled: busy, onClick: () => edit(selected) }, /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "edit" }), l("\u7F16\u8F91\u8D44\u6E90")), /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        onClick: () => exportResource(content)
      },
      /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "download" }),
      l("\u4E0B\u8F7D\u8D44\u6E90")
    ), selected.canDelete && /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        className: "gal-delete",
        disabled: busy,
        onClick: () => removeResource(selected)
      },
      /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "trash" }),
      l("\u5220\u9664\u8D44\u6E90")
    )),
    /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-dialog-body" }, error && /* @__PURE__ */ import_react19.default.createElement("p", { role: "alert", className: "gal-error" }, l(error)), hasResourceCover(content.type) && /* @__PURE__ */ import_react19.default.createElement("p", { className: "gal-usage-total" }, /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "usage" }), l(" \u7D2F\u8BA1\u8C03\u7528\u6B21\u6570"), " ", /* @__PURE__ */ import_react19.default.createElement("strong", null, (content.usageCount ?? 0).toLocaleString(l.language)), " ", l("\u6B21")), content.type === "mcp" && /* @__PURE__ */ import_react19.default.createElement("p", null, content.metadata?.mcpVerification?.checkedAt ? l("\u5DF2\u901A\u8FC7\u8FDE\u63A5\u68C0\u67E5") : l("\u672A\u9A8C\u8BC1\u8FDE\u63A5")), /* @__PURE__ */ import_react19.default.createElement("p", { className: "gal-description" }, content.description || l("\u6682\u65E0\u63CF\u8FF0")), /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-tags" }, content.tags.map((t) => /* @__PURE__ */ import_react19.default.createElement("span", { key: t }, t))), content.files.map((f) => /* @__PURE__ */ import_react19.default.createElement("details", { className: "gal-file", key: f.path }, /* @__PURE__ */ import_react19.default.createElement("summary", null, /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "file", size: 16 }), " ", f.path, /* @__PURE__ */ import_react19.default.createElement("span", null, f.bytes ?? new Blob([f.content]).size, " B")), f.encoding === "utf8" ? /* @__PURE__ */ import_react19.default.createElement("pre", null, f.content) : /* @__PURE__ */ import_react19.default.createElement("p", null, l("\u4E8C\u8FDB\u5236\u9644\u4EF6\u5305\u542B\u5728\u4E0B\u8F7D\u7684\u8D44\u6E90\u5305\u4E2D\u3002")))))
  )), editor && /* @__PURE__ */ import_react19.default.createElement(Modal, { onClose: closeEditor }, /* @__PURE__ */ import_react19.default.createElement(
    "section",
    {
      tabIndex: -1,
      className: "gal-dialog gal-editor",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": editor.id ? l("\u7F16\u8F91\u8D44\u6E90") : l("\u65B0\u5EFA\u8D44\u6E90")
    },
    /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-dialog-head" }, /* @__PURE__ */ import_react19.default.createElement("div", null, /* @__PURE__ */ import_react19.default.createElement("h2", null, editor.id ? l("\u7F16\u8F91") : l("\u65B0\u5EFA"), " ", TYPES2[editor.resource.type])), /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        "aria-label": l("\u5173\u95ED\u7F16\u8F91"),
        onClick: closeEditor,
        disabled: busy
      },
      /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "close" })
    )),
    /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-dialog-body" }, /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-form-row" }, /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-type-field" }, /* @__PURE__ */ import_react19.default.createElement("span", null, l("\u7C7B\u578B")), /* @__PURE__ */ import_react19.default.createElement("span", { className: "gal-editor-type" }, /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: editor.resource.type }), TYPES2[editor.resource.type])), /* @__PURE__ */ import_react19.default.createElement("label", { className: "gal-grow" }, l("\u8D44\u6E90\u540D\u79F0"), /* @__PURE__ */ import_react19.default.createElement(
      "input",
      {
        value: editor.resource.name,
        maxLength: 160,
        onChange: (e) => field("name", e.target.value),
        placeholder: l("\u8F93\u5165\u8D44\u6E90\u540D\u79F0")
      }
    ))), /* @__PURE__ */ import_react19.default.createElement("label", null, l("\u63CF\u8FF0"), /* @__PURE__ */ import_react19.default.createElement(
      "textarea",
      {
        rows: 3,
        value: editor.resource.description,
        onChange: (e) => field("description", e.target.value),
        placeholder: l("\u8D44\u6E90\u63CF\u8FF0\uFF08\u9009\u586B\uFF09"),
        maxLength: 1e4
      }
    )), /* @__PURE__ */ import_react19.default.createElement("label", null, l("\u6807\u7B7E"), /* @__PURE__ */ import_react19.default.createElement(
      "input",
      {
        value: editor.tags,
        onChange: (e) => change("tags", e.target.value),
        placeholder: l("\u6807\u7B7E\uFF0C\u7528\u9017\u53F7\u5206\u9694")
      }
    )), /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-file-toolbar" }, /* @__PURE__ */ import_react19.default.createElement("h3", null, l("\u8D44\u6E90\u6587\u4EF6 "), /* @__PURE__ */ import_react19.default.createElement("small", null, editor.resource.files.length, " / 100")), /* @__PURE__ */ import_react19.default.createElement("div", null, /* @__PURE__ */ import_react19.default.createElement("label", { className: "gal-upload" }, /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "upload" }), l("\u4E0A\u4F20\u6587\u4EF6"), /* @__PURE__ */ import_react19.default.createElement(
      "input",
      {
        "aria-label": l("\u4E0A\u4F20\u8D44\u6E90\u6587\u4EF6"),
        type: "file",
        multiple: true,
        onChange: (e) => {
          upload(e.target.files);
          e.target.value = "";
        }
      }
    )), /* @__PURE__ */ import_react19.default.createElement("label", { className: "gal-upload" }, /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "folder" }), l("\u4E0A\u4F20\u6587\u4EF6\u5939"), /* @__PURE__ */ import_react19.default.createElement(
      "input",
      {
        "aria-label": l("\u4E0A\u4F20\u8D44\u6E90\u6587\u4EF6\u5939"),
        type: "file",
        multiple: true,
        webkitdirectory: "",
        onChange: (e) => {
          upload(e.target.files);
          e.target.value = "";
        }
      }
    )))), editor.importError && /* @__PURE__ */ import_react19.default.createElement("p", { className: "gal-error" }, editor.importError), /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-add-file" }, /* @__PURE__ */ import_react19.default.createElement(
      "input",
      {
        "aria-label": l("\u65B0\u6587\u4EF6\u8DEF\u5F84"),
        placeholder: l("\u65B0\u6587\u4EF6\u8DEF\u5F84\uFF0C\u4F8B\u5982 SKILL.md"),
        value: editor.newPath,
        onChange: (e) => change("newPath", e.target.value)
      }
    ), /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        disabled: !editor.newPath.trim(),
        onClick: () => {
          const p = editor.newPath.trim();
          if (editor.resource.files.some((f) => f.path === p)) {
            change("importError", l("\u8BE5\u6587\u4EF6\u5DF2\u5B58\u5728"));
            return;
          }
          setEditor((x) => ({
            ...x,
            newPath: "",
            fileIndex: x.resource.files.length,
            resource: {
              ...x.resource,
              files: [
                ...x.resource.files,
                { path: p, encoding: "utf8", content: "" }
              ]
            }
          }));
        }
      },
      l("\u6DFB\u52A0\u6587\u672C\u6587\u4EF6")
    )), /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-file-editor" }, /* @__PURE__ */ import_react19.default.createElement("nav", null, editor.resource.files.map((f, i) => /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        className: i === editor.fileIndex ? "active" : "",
        key: f.path,
        onClick: () => change("fileIndex", i)
      },
      f.path
    )), !editor.resource.files.length && /* @__PURE__ */ import_react19.default.createElement("p", null, l("\u53EF\u4E0A\u4F20\u5DF2\u6709\u6587\u4EF6\uFF0C\u4E5F\u53EF\u76F4\u63A5\u521B\u5EFA\u6587\u672C\u6587\u4EF6\u3002"))), /* @__PURE__ */ import_react19.default.createElement("div", null, activeFile ? /* @__PURE__ */ import_react19.default.createElement(import_react19.default.Fragment, null, /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-code-head" }, /* @__PURE__ */ import_react19.default.createElement("span", null, activeFile.path), /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        onClick: () => setEditor((x) => ({
          ...x,
          fileIndex: 0,
          resource: {
            ...x.resource,
            files: x.resource.files.filter(
              (_, i) => i !== x.fileIndex
            )
          }
        }))
      },
      l("\u79FB\u9664\u6587\u4EF6")
    )), activeFile.encoding === "utf8" ? /* @__PURE__ */ import_react19.default.createElement(
      "textarea",
      {
        "aria-label": l("\u6587\u4EF6\u5185\u5BB9"),
        spellCheck: "false",
        value: activeFile.content,
        onChange: (e) => setEditor((x) => ({
          ...x,
          resource: {
            ...x.resource,
            files: x.resource.files.map(
              (f, i) => i === x.fileIndex ? { ...f, content: e.target.value } : f
            )
          }
        }))
      }
    ) : /* @__PURE__ */ import_react19.default.createElement("p", null, l("\u4E8C\u8FDB\u5236\u6587\u4EF6\u5DF2\u4E0A\u4F20\uFF0C\u53EF\u79FB\u9664\u540E\u91CD\u65B0\u4E0A\u4F20\u66FF\u6362\u3002"))) : /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-code-placeholder" }, l("\u9009\u62E9\u6587\u4EF6\u4EE5\u67E5\u770B\u6216\u7F16\u8F91"))))),
    /* @__PURE__ */ import_react19.default.createElement("footer", { className: "gal-dialog-footer" }, /* @__PURE__ */ import_react19.default.createElement("button", { disabled: busy, onClick: closeEditor }, l("\u53D6\u6D88")), /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        className: "gal-primary",
        disabled: busy,
        onClick: () => run(save)
      },
      busy ? l("\u4FDD\u5B58\u4E2D\u2026") : l("\u4FDD\u5B58\u8D44\u6E90")
    ))
  )), storageSettings && /* @__PURE__ */ import_react19.default.createElement(Modal, { onClose: closeStorage }, /* @__PURE__ */ import_react19.default.createElement(
    "section",
    {
      tabIndex: -1,
      className: "gal-dialog gal-storage",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "gal-storage-title"
    },
    /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-dialog-head" }, /* @__PURE__ */ import_react19.default.createElement("h2", { id: "gal-storage-title" }, storageSettings.configured ? l("\u8D44\u6E90\u5E93\u5B58\u50A8") : l("\u9009\u62E9\u8D44\u6E90\u5E93\u5B58\u50A8")), /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        "aria-label": l("\u5173\u95ED\u5B58\u50A8\u8BBE\u7F6E"),
        disabled: busy,
        onClick: closeStorage
      },
      /* @__PURE__ */ import_react19.default.createElement(Glyph, { name: "close" })
    )),
    /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-dialog-body" }, /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-storage-providers" }, storageSettings.providers.map((provider) => /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        type: "button",
        key: provider.type,
        className: (storageSettings.type || (storageSettings.activeLibraryId === "center" ? "service" : "internal")) === provider.type ? "active" : "",
        "aria-pressed": (storageSettings.type || (storageSettings.activeLibraryId === "center" ? "service" : "internal")) === provider.type,
        disabled: busy,
        onClick: () => {
          setStorageSettings((x) => ({ ...x, type: provider.type }));
          setConnectionResult("");
        }
      },
      /* @__PURE__ */ import_react19.default.createElement("strong", null, l(provider.name))
    ))), (storageSettings.type || (storageSettings.activeLibraryId === "center" ? "service" : "internal")) === "service" && /* @__PURE__ */ import_react19.default.createElement(import_react19.default.Fragment, null, /* @__PURE__ */ import_react19.default.createElement("label", { className: "gal-username-setting" }, l("\u670D\u52A1\u5730\u5740"), /* @__PURE__ */ import_react19.default.createElement(
      "input",
      {
        type: "text",
        placeholder: "109.105.132.53:8088",
        value: storageSettings.service?.url || "",
        onChange: (e) => {
          setStorageSettings((x) => ({ ...x, service: { ...x.service, url: e.target.value } }));
          setConnectionResult("");
        }
      }
    )), /* @__PURE__ */ import_react19.default.createElement("p", null, l("\u586B\u5199\u670D\u52A1\u5668 IP \u548C\u7AEF\u53E3\u5373\u53EF\uFF0C\u65E0\u9700\u63A5\u5165\u5BC6\u94A5\u6216\u8BC1\u4E66\u3002")), /* @__PURE__ */ import_react19.default.createElement("p", null, l("\u9996\u6B21\u63A5\u5165\u540E\u81EA\u52A8\u4FDD\u5B58\u6B64 DSH \u7684\u72EC\u7ACB\u8EAB\u4EFD\u3002\u6240\u6709\u6210\u5458\u53EF\u67E5\u770B\u548C\u4F7F\u7528\u8D44\u6E90\uFF0C\u4EC5\u521B\u5EFA\u8005\u53EF\u7F16\u8F91\u548C\u5220\u9664\u3002")), /* @__PURE__ */ import_react19.default.createElement("details", null, /* @__PURE__ */ import_react19.default.createElement("summary", null, l("\u8FDE\u63A5\u9009\u9879")), /* @__PURE__ */ import_react19.default.createElement("label", { className: "gal-storage-consent" }, /* @__PURE__ */ import_react19.default.createElement(
      "input",
      {
        type: "checkbox",
        checked: Boolean(storageSettings.service?.useHostProxy),
        onChange: (e) => {
          setStorageSettings((x) => ({ ...x, service: { ...x.service, useHostProxy: e.target.checked } }));
          setConnectionResult("");
        }
      }
    ), l("\u4F7F\u7528\u5BBF\u4E3B\u4EE3\u7406\u8FDE\u63A5\u4E2D\u5FC3\u670D\u52A1")), /* @__PURE__ */ import_react19.default.createElement("p", null, l("\u9ED8\u8BA4\u76F4\u8FDE\u4E2D\u5FC3\u5730\u5740\uFF1B\u4EC5\u5728\u5FC5\u987B\u7ECF\u8FC7\u4EE3\u7406\u624D\u80FD\u8BBF\u95EE\u65F6\u5F00\u542F\u3002\u4E0E MCP \u670D\u52A1\u7684\u4EE3\u7406\u8BBE\u7F6E\u65E0\u5173\u3002"))), /* @__PURE__ */ import_react19.default.createElement("label", { className: "gal-storage-consent" }, /* @__PURE__ */ import_react19.default.createElement(
      "input",
      {
        type: "checkbox",
        checked: Boolean(storageSettings.service?.allowStdio),
        onChange: (e) => setStorageSettings((x) => ({ ...x, service: { ...x.service, allowStdio: e.target.checked } }))
      }
    ), l("\u5141\u8BB8\u4E2D\u5FC3 stdio MCP \u5728\u6B64 DSH \u6267\u884C\u672C\u673A\u547D\u4EE4\uFF08\u4EC5\u4FE1\u4EFB\u8D44\u6E90\u4F5C\u8005\u65F6\u5F00\u542F\uFF09"))), /* @__PURE__ */ import_react19.default.createElement("p", null, l("\u5207\u6362\u540E\u663E\u793A\u5BF9\u5E94\u8D44\u6E90\u5E93\uFF1B\u5DF2\u6709\u8D44\u6E90\u4FDD\u7559\u5728\u539F\u5904\uFF0C\u4E0D\u81EA\u52A8\u8FC1\u79FB\u3002")), /* @__PURE__ */ import_react19.default.createElement("label", { className: "gal-username-setting" }, l("\u7528\u6237\u540D"), /* @__PURE__ */ import_react19.default.createElement(
      "input",
      {
        value: storageSettings.username || "",
        maxLength: 80,
        placeholder: l("\u65B0\u8D44\u6E90\u7684\u521B\u5EFA\u8005\u540D\u79F0"),
        onChange: (e) => setStorageSettings((x) => ({
          ...x,
          username: e.target.value
        }))
      }
    )), /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        disabled: busy || !storageSettings.username?.trim(),
        onClick: () => run(async () => {
          const storage = await call(
            remote,
            "uiSetUsername",
            json2({ username: storageSettings.username })
          );
          setStorageSettings((x) => ({ ...storage, type: x.type, service: x.service || storage.service }));
          setStatus((x) => ({ ...x, storage }));
          setConnectionResult(l("\u7528\u6237\u540D\u5DF2\u4FDD\u5B58\uFF0C\u7528\u4E8E\u4E4B\u540E\u521B\u5EFA\u7684\u8D44\u6E90\u3002"));
        })
      },
      l("\u4FDD\u5B58\u7528\u6237\u540D")
    ), connectionResult && /* @__PURE__ */ import_react19.default.createElement("p", { role: "status" }, l(connectionResult)), error && /* @__PURE__ */ import_react19.default.createElement("p", { role: "alert" }, l(error))),
    /* @__PURE__ */ import_react19.default.createElement("footer", { className: "gal-dialog-footer" }, /* @__PURE__ */ import_react19.default.createElement("span", { className: "gal-local" }, "v0.33.3"), /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        disabled: busy,
        onClick: () => run(async () => {
          await call(
            remote,
            "uiTestStorage",
            json2({ type: storageSettings.type || (storageSettings.activeLibraryId === "center" ? "service" : "internal"), ...storageSettings.service })
          );
          setConnectionResult(l("\u8D44\u6E90\u5E93\u53EF\u7528"));
        })
      },
      l("\u68C0\u67E5\u5B58\u50A8")
    ), /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        className: "gal-primary",
        disabled: busy,
        onClick: () => run(async () => {
          await call(remote, "uiSetUsername", json2({ username: storageSettings.username }));
          const storage = await call(remote, "uiConfigureStorage", json2({
            type: storageSettings.type || (storageSettings.activeLibraryId === "center" ? "service" : "internal"),
            ...storageSettings.service
          }));
          setStatus((x) => ({ ...x, storage }));
          setSelected(null);
          setEditor(null);
          setStorageSettings(null);
          setOffset(0);
          setRefresh((x) => x + 1);
          setNotice(l("\u5B58\u50A8\u8BBE\u7F6E\u5DF2\u4FDD\u5B58"));
        })
      },
      busy ? l("\u5904\u7406\u4E2D\u2026") : l("\u5B8C\u6210")
    ))
  )), confirmation && /* @__PURE__ */ import_react19.default.createElement(Modal, { confirmation: true, onClose: () => answerConfirmation(false) }, /* @__PURE__ */ import_react19.default.createElement(
    "section",
    {
      tabIndex: -1,
      className: "gal-dialog gal-small",
      role: "alertdialog",
      "aria-modal": "true",
      "aria-label": l("\u786E\u8BA4\u64CD\u4F5C")
    },
    /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-dialog-head" }, /* @__PURE__ */ import_react19.default.createElement("h2", null, l("\u786E\u8BA4\u64CD\u4F5C"))),
    /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-dialog-body" }, /* @__PURE__ */ import_react19.default.createElement("p", null, l(confirmation.message))),
    /* @__PURE__ */ import_react19.default.createElement("div", { className: "gal-dialog-footer" }, /* @__PURE__ */ import_react19.default.createElement("button", { autoFocus: true, onClick: () => answerConfirmation(false) }, l("\u53D6\u6D88")), /* @__PURE__ */ import_react19.default.createElement(
      "button",
      {
        className: "gal-primary",
        onClick: () => answerConfirmation(true)
      },
      l("\u786E\u8BA4")
    ))
  )));
}
function Gallery({ remote, t }) {
  return /* @__PURE__ */ import_react19.default.createElement(GalleryLocale, { t }, /* @__PURE__ */ import_react19.default.createElement(GalleryContent, { remote }));
}
var inject = ["remote", "slots", "locale", "inputTriggers"];
async function apply(ctx) {
  await ctx.remote.$mount(REMOTE);
  const remote = ctx.get("remote.gallery");
  ctx.effect(
    () => ctx.locale.register(NS, {
      zh: { title: "Gallery", "language.code": "zh" },
      en: { title: "Gallery", "language.code": "en" }
    })
  );
  ctx.effect(
    () => ctx.inputTriggers.registerSource(createGalleryTrigger(remote, Icon, () => createGalleryText(ctx.locale.bind?.(NS)?.("language.code"))))
  );
  ctx.effect(() => {
    const s = document.createElement("style");
    s.dataset.gallery = "styles";
    s.textContent = styles_default + "\n" + paper_browser_default;
    document.head.appendChild(s);
    return () => s.remove();
  });
  ctx.slots.inject(
    "sidebar.panellist",
    () => ctx.slots.register(
      {
        name: "sidebar.panellist",
        id: "gallery",
        order: 62,
        locale: NS,
        label: () => "Gallery"
      },
      Icon
    )
  );
  ctx.slots.inject(
    "main",
    () => ctx.slots.register(
      { name: "main", key: "gallery", locale: NS, inject: () => ({ remote }) },
      Gallery
    )
  );
}
return module.exports;}});
