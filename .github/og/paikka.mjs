// Tämän sivuston rivit ja kuvaukset lv-opsin rekisterin kopioon vain tätä piirtoa varten.
import fs from 'node:fs';
const [ops, tieto] = process.argv.slice(2); const E = JSON.parse(fs.readFileSync(tieto, 'utf8')); const S = 'laplandluxuryvillas-new';
const p = `${ops}/scripts/sivustot.json`; const d = JSON.parse(fs.readFileSync(p, 'utf8')); const s = (Array.isArray(d) ? d : d.sivustot).find((x) => x.dir === S);
Object.assign(s, { taglineKesa: E.rivit.en, taglineTalvi: E.rivit.en, taglineKesaFi: E.rivit.fi, taglineTalviFi: E.rivit.fi }); s.og = { ...s.og, kuvaus: E.kuvaus };
fs.writeFileSync(p, JSON.stringify(d, null, 2)); const q = `${ops}/scripts/og/tekstit/etusivut.json`; const e = JSON.parse(fs.readFileSync(q, 'utf8')); e[S] = E.rivitKesa ? { kesa: E.rivitKesa, talvi: E.rivit } : { molemmat: E.rivit }; fs.writeFileSync(q, JSON.stringify(e, null, 2));
