import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const rootDirectory = process.cwd();
const activitiesDirectory = resolve(rootDirectory, "src/content/activities");
const outputFile = resolve(rootDirectory, "src/content/activities.generated.ts");
const activityFiles = readdirSync(activitiesDirectory)
  .filter((fileName) => fileName.endsWith(".ts"))
  .sort((left, right) => left.localeCompare(right, "en"));

if (activityFiles.length === 0) {
  throw new Error("Nenhum arquivo de atividade foi encontrado em src/content/activities/.");
}

const imports = activityFiles.map((fileName, index) => {
  const importPath = `./activities/${fileName.slice(0, -3)}`;
  return `import activity${index} from ${JSON.stringify(importPath)};`;
});

for (const fileName of activityFiles) {
  const slug = fileName.slice(0, -3);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(
      `Nome inválido para ${fileName}: use apenas letras minúsculas, números e hífens.`,
    );
  }
}

const activityEntries = activityFiles.map(
  (fileName, index) =>
    `  { fileName: ${JSON.stringify(fileName)}, data: activity${index} },`,
);

const generatedSource = [
  "// Gerado por scripts/generate-activity-registry.mjs. Não edite este arquivo.",
  'import type { Atividade, RascunhoAtividade } from "./types";',
  'import { validateActivity } from "./validate";',
  ...imports,
  "",
  "const activityEntries = [",
  ...activityEntries,
  "] satisfies Array<{ fileName: string; data: RascunhoAtividade }>;",
  "",
  "export const activities: Atividade[] = activityEntries.map(({ fileName, data }) => {",
  '  const slug = fileName.slice(0, -3);',
  "  validateActivity(data, fileName, slug);",
  "  return { ...data, slug };",
  "});",
  "",
].join("\n");

const currentSource = (() => {
  try {
    return readFileSync(outputFile, "utf8");
  } catch {
    return null;
  }
})();

if (currentSource !== generatedSource) {
  writeFileSync(outputFile, generatedSource, "utf8");
}
