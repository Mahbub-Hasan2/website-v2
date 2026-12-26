// Makes public/resume.pdf from docs/resume.html. Needs Chrome: CHROME=/path/to/chrome npm run resume
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

execFileSync(process.env.CHROME ?? "google-chrome", [
  "--headless", "--no-sandbox", "--allow-file-access-from-files", "--no-pdf-header-footer",
  `--print-to-pdf=${resolve("public/resume.pdf")}`, `file://${resolve("docs/resume.html")}`,
], { stdio: "inherit" });
