import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
const root = new URL("../plugins/", import.meta.url);
const rows = [];
for (const file of (await readdir(root)).sort()) {
  if (!file.endsWith(".json")) continue;
  const bytes = Buffer.from((await readFile(new URL(file, root), 'utf8')).replaceAll('\r\n', '\n'));
  const { id, version, name, description, requiresMcp, instructions, ...unknown } = JSON.parse(bytes);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || id.length > 64 || file !== id + ".json" || !/^\d+\.\d+\.\d+$/.test(version) || !name?.vi || !name?.en || !description?.vi || !description?.en || !Array.isArray(requiresMcp) || typeof instructions !== "string" || !instructions.trim() || instructions.length > 8000 || Object.keys(unknown).length) throw Error("Invalid plugin: " + file);
  for (const [field, limit] of [[name, 96], [description, 600]]) {
    if (Object.keys(field).some(key => !["vi", "en"].includes(key)) || [field.vi, field.en].some(v => typeof v !== "string" || !v.trim() || v.length > limit)) throw Error("Invalid localized text: " + file);
  }
  if (version.length > 40 || requiresMcp.length > 12 || requiresMcp.some(mcp => typeof mcp !== "string" || !/^[\w-]{1,80}$/.test(mcp)) || bytes.length > 65536) throw Error("Invalid package limits: " + file);
  rows.push({ id, version, name, description, requiresMcp, sha256: createHash("sha256").update(bytes).digest("hex") });
}
await writeFile(new URL("../catalog.json", import.meta.url), JSON.stringify(rows, null, 2) + "\n");
