import { spawn, execSync } from "node:child_process";

execSync("node scripts/copy-vendor.mjs", { stdio: "inherit" });

const twBin = process.platform === "win32" ? "npx.cmd" : "npx";
const tailwind = spawn(
  twBin,
  ["@tailwindcss/cli", "-i", "src/css/input.css", "-o", "dist/output.css", "--watch"],
  { stdio: "inherit", shell: true }
);

const server = spawn("node", ["scripts/dev-server.mjs"], {
  stdio: "inherit",
});

function shutdown() {
  tailwind.kill();
  server.kill();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
