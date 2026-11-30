// Build one or more lessons into a folder.
//   npm run build -- 4 "C:\path\to\output folder"
//   npm run build -- 4,5 out
// Runs diagrams.py, make_pptx.js, fix_ppr.py and make_docx.js in order. Works on Windows and Mac.
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const lessons = require("./lessons");

const [nums, outArg] = process.argv.slice(2);
if (!nums) { console.error('Usage: npm run build -- <lesson numbers, e.g. 4 or 4,5> [output folder]'); process.exit(1); }
const out = path.resolve(outArg || "out");
fs.mkdirSync(out, { recursive: true });
const here = __dirname;
const python = process.platform === "win32" ? "python" : "python3";
const run = (cmd, args) => execFileSync(cmd, args, { cwd: here, stdio: "inherit" });

fs.mkdirSync(path.join(here, "img"), { recursive: true });
run(python, ["diagrams.py"]);
run(process.execPath, ["make_pptx.js", out, nums]);
const wanted = nums.split(",");
const decks = lessons.filter((L) => wanted.includes(String(L.num))).map((L) => path.join(out, `${L.file} slides.pptx`));
run(python, ["fix_ppr.py", ...decks]);
run(process.execPath, ["make_docx.js", out, nums]);
console.log(`Built lesson ${nums} into ${out}`);
