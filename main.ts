import * as fs from "node:fs";
import * as path from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line =
  "It works on my machine — because my laptop still runs the 2021 Node build, the .env I never committed, and the 2 a.m. hotfix that broke at 9 a.m. while Priya was demoing it.";

fs.mkdirSync(outputDir, { recursive: true });
const outPath = path.join(outputDir, "entry.txt");
fs.writeFileSync(outPath, line + "\n", { encoding: "utf8", mode: 0o644 });
fs.chmodSync(outPath, 0o644);
