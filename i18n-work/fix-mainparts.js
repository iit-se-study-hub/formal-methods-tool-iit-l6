// Puts "name — meaning" dashes into the Sinhala main-parts block, in the saved Gemini reply and in data-si.js.
const fs = require("fs");
const old = "«SETS» අලුත් types · «CONSTANTS»/«PROPERTIES» වෙනස් නොවන අගයන් සහ ඒවායේ නීති · «VARIABLES» state එක · «INVARIANT» state එක හැමවෙලේම පිළිපදින්න ඕන නීති · «INITIALISATION» පටන් ගන්නා අගයන් · «OPERATIONS» ඔයාට කරන්න පුළුවන් දේවල්.";
const neu = "«SETS» — අලුත් types · «CONSTANTS» / «PROPERTIES» — වෙනස් නොවන අගයන් සහ ඒවායේ නීති · «VARIABLES» — state එක · «INVARIANT» — state එක හැමවෙලේම පිළිපදින්න ඕන නීති · «INITIALISATION» — පටන් ගන්නා අගයන් · «OPERATIONS» — ඔයාට කරන්න පුළුවන් දේවල්.";
for (const f of ["i18n-work/out/c01.txt", "data-si.js"]) {
  const t = fs.readFileSync(f, "utf8");
  if (!t.includes(old)) { console.log("NOT FOUND in", f); continue; }
  fs.writeFileSync(f, t.replace(old, neu)); console.log("updated", f);
}
