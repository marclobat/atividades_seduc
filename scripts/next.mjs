import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const nextCliPath = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url));
const child = spawn(process.execPath, [nextCliPath, ...process.argv.slice(2)], {
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  stdio: "inherit",
});

child.on("error", (error) => {
  console.error("Não foi possível iniciar o Next.js:", error);
  process.exitCode = 1;
});

child.on("exit", (code) => {
  process.exitCode = code ?? 1;
});
