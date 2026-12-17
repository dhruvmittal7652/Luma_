import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const node = process.execPath;
const baseEnv = { ...process.env };
const backend = spawn(node, [path.join(root, "Backend", "src", "server.js")], { cwd: root, env: { ...baseEnv, PORT: "4000" }, stdio: "inherit", windowsHide: false });
const frontend = spawn(node, [path.join(root, "node_modules", "vite", "bin", "vite.js"), "--host"], { cwd: root, env: baseEnv, stdio: "inherit", windowsHide: false });
let shuttingDown = false;
function stopAll(code = 0) { if (shuttingDown) return; shuttingDown = true; for (const child of [backend, frontend]) if (!child.killed) child.kill(); setTimeout(() => process.exit(code), 150); }
process.on("SIGINT", () => stopAll(0));
process.on("SIGTERM", () => stopAll(0));
backend.on("error", (error) => console.error(`Backend could not start: ${error.message}. Frontend is still available on http://localhost:3000.`));
frontend.on("error", (error) => { console.error(`Frontend could not start: ${error.message}`); stopAll(1); });
backend.on("exit", (code) => { if (!shuttingDown && code && code !== 0) console.error(`Backend stopped with code ${code}. Fix .env/MongoDB Atlas settings and restart npm run dev. The frontend remains available.`); });
frontend.on("exit", (code) => { if (!shuttingDown) stopAll(code || 0); });
