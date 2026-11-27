import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
const root = new URL("../plugins/", import.meta.url);
const rows = [];
for (const file of (await readdir(root)).sort()) {
  if (!file.endsWith(".json")) continue;
  const bytes = await readFile(new URL(file, root));
  const { id, version, name, description, requiresMcp, instructions, ...unknown } = JSON.parse(bytes);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || id.length > 64 || file !== id + ".json" || !/^\d+\.\d+\.\d+$/.test(version) || !name?.vi || !name?.en || !description?.vi || !description?.en || !Array.isArray(requiresMcp) || typeof instructions !== "string" || !instructions.trim() || instructions.length > 8000 || Object.keys(unknown).length) throw Error("Invalid plugin: " + file);
  rows.push({ id, version, name, description, requiresMcp, sha256: createHash("sha256").update(bytes).digest("hex") });
}
await writeFile(new URL("../catalog.json", import.meta.url), JSON.stringify(rows, null, 2) + "\n");
