// Tiny markup -> styled runs.
// $...$ math: letters italic; ~ after a letter adds a vector arrow; _x/_{..} subscript; ^x/^{..} superscript.
// Outside math: ^{..} superscript, _{..} subscript, **bold**.
const ARROW = "⃗";
const UPRIGHT = ["sin", "cos", "tan", "max", "input", "output"];
function parse(str) {
  const runs = [];
  const push = (text, o = {}) => {
    if (!text) return;
    const last = runs[runs.length - 1];
    const key = JSON.stringify({ ...o, text: undefined });
    if (last && last._k === key) { last.text += text; return; }
    runs.push({ text, ...o, _k: key });
  };
  let i = 0, math = false, bold = false;
  const grab = () => { // returns script content after _ or ^
    if (str[i] === "{") { const j = str.indexOf("}", i); const s = str.slice(i + 1, j); i = j + 1; return s; }
    let s = str[i]; i++;
    if (str[i] === "~") { s += "~"; i++; }
    return s;
  };
  const emit = (s, base) => { // emit a chunk with math italics if math
    if (!base.math) { push(s, base); return; }
    let k = 0;
    while (k < s.length) {
      const w = UPRIGHT.find(u => s.startsWith(u, k));
      if (w) { push(w, { ...base, italic: false }); k += w.length; continue; }
      const ch = s[k];
      if (ch === "~") { // arrow on previous char
        const last = runs[runs.length - 1];
        last.text += ARROW; last.arrow = true; k++; continue;
      }
      const isLetter = /[A-Za-zα-ωθλμεγπΦ]/.test(ch) && ch !== "Δ";
      push(ch, { ...base, italic: isLetter });
      k++;
    }
  };
  while (i < str.length) {
    const c = str[i];
    if (c === "$") { math = !math; i++; continue; }
    if (c === "*" && str[i + 1] === "*") { bold = !bold; i += 2; continue; }
    if (c === "_" || c === "^") {
      i++; const s = grab();
      emit(s, { math, bold, sub: c === "_", sup: c === "^" });
      continue;
    }
    // collect plain chunk
    let j = i;
    while (j < str.length && !"$_^".includes(str[j]) && !(str[j] === "*" && str[j + 1] === "*")) j++;
    emit(str.slice(i, j), { math, bold });
    i = j;
  }
  // split arrow chars into own runs flagged for math font
  const out = [];
  for (const r of runs) {
    delete r._k;
    if (r.arrow) {
      // break so only arrowed letter+arrow get math font
      const parts = r.text.split(new RegExp(`(.${ARROW})`, "u")).filter(Boolean);
      for (const p of parts) out.push({ ...r, text: p, arrow: p.includes(ARROW) });
    } else out.push(r);
  }
  return out;
}
module.exports = { parse };
if (require.main === module) console.log(parse("$v~ = v~_0 + a~t$ and $v_H = v cos θ$, g = 9.80 m s^{−2}, $E_K$ **bold**"));
