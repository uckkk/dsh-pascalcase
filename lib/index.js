import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "帕斯卡命名";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "pascalcase",
    description: "把文本转为帕斯卡命名（PascalCase）。",
    parameters: {"text":{"type":"string","required":true,"description":"如 hello world"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const s = String(a.text).replace(/[-_\s]+/g, " ").replace(/(?:^\w|\b\w)/g, (w) => w.toUpperCase()).replace(/\s+/g, ""); return { output: s }; })(args),
  }));
}

export { apply, inject, name };
