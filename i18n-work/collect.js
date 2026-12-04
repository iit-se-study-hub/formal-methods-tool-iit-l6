// Files Gemini replies saved to Downloads (named or stuck as .tmp) into out/cNN.txt, matched by their first <<n>> block.
const fs = require("fs"), path = require("path"), os = require("os");
const dl = path.join(os.homedir(), "Downloads");
/* Each batch file is matched by its first block number. fixpartN.txt → out/fixN.txt, uipartN.txt → out/uiN.txt. */
const starts = fs.readdirSync(path.join(__dirname, "chunks")).filter((f) => /^(c|fixpart|uipart)\d+\.txt$/.test(f)).sort()
  .map((f) => [f.replace(/^fixpart/, "fix").replace(/^uipart/, "ui"), +fs.readFileSync(path.join(__dirname, "chunks", f), "utf8").match(/^<<(\d+)>>/)[1]]);
for (const f of fs.readdirSync(dl)) {
  if (!/^fmr-si-.*\.txt$|\.tmp$/.test(f)) continue;
  const p = path.join(dl, f), t = fs.readFileSync(p, "utf8");
  if (/^\s*<<9001>>/.test(t)) { fs.copyFileSync(p, path.join(__dirname, "out", "ui.txt")); fs.unlinkSync(p); console.log(f, "-> ui.txt"); continue; }
  const m = t.match(/^\s*<<(\d+)>>/); if (!m) continue;
  const hit = starts.find(([, s]) => s === +m[1]); if (!hit) continue;
  const n = (t.match(/^<<\d+>>$/gm) || []).length;
  fs.copyFileSync(p, path.join(__dirname, "out", hit[0])); fs.unlinkSync(p);
  console.log(f, "->", hit[0], n, "blocks");
}
