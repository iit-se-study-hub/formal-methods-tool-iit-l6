const fs = require("fs");
const en = require("./en.json"), keys = Object.keys(en);
const ids = {}; keys.forEach((k, i) => ids[i + 1] = k);
fs.writeFileSync("ids.json", JSON.stringify(ids, null, 1));
let chunks = [], cur = "", n = 0;
keys.forEach((k, i) => {
  const block = "<<" + (i + 1) + ">>\n" + en[k].replace(/\r/g, "") + "\n";
  if (cur && cur.length + block.length > 7000) { chunks.push(cur); cur = ""; }
  cur += block;
});
chunks.push(cur);
fs.mkdirSync("chunks", { recursive: true });
chunks.forEach((c, i) => fs.writeFileSync("chunks/c" + String(i + 1).padStart(2, "0") + ".txt", c));
console.log(chunks.length, chunks.map(c => c.length).join(" "));
