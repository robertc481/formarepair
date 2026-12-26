import { cpSync, existsSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const apiDir = path.join("src", "app", "api");
const parkedDir = path.join("src", "app-api-parked");

function parkApi() {
  if (!existsSync(apiDir)) {
    return;
  }
  cpSync(apiDir, parkedDir, { recursive: true });
  rmSync(apiDir, { recursive: true, force: true });
}

function restoreApi() {
  if (!existsSync(parkedDir)) {
    return;
  }
  rmSync(apiDir, { recursive: true, force: true });
  cpSync(parkedDir, apiDir, { recursive: true });
  rmSync(parkedDir, { recursive: true, force: true });
}

parkApi();

const result = spawnSync("pnpm", ["exec", "next", "build"], {
  stdio: "inherit",
  env: {
    ...process.env,
    GITHUB_PAGES: "true",
  },
  shell: true,
});

restoreApi();
process.exit(result.status ?? 1);
