// mkrot.js: builds and checks the Rotations & Talents data.
// Usage: node app/mkrot.js            (writes app/rotd/index.json and app/rotd/<class>.json, fails on any error)
//        node app/mkrot.js --check    (checks only, writes nothing)
// Inputs: app/rot/talents.json (Forever talent trees + class spells, from app/rot/tools/fetch_talents.py),
//         app/rot/icons.json (icon sheet positions, from app/rot/tools/sprites.py), app/rot/classes.js,
//         app/rot/guides/<class>-<spec>.js (one file per spec: builds, talent notes, rotation and situation sections).
// Every guide is checked: talent names, ranks, tier points, prerequisites, the level-by-level order, 51-point cap,
// abilities known to the class and learnable at the level the guide uses them, icons, inline [[Spell]] links,
// internal links, duplicate builds, required fields and how long ago each guide was verified.
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const D = __dirname, ROT = path.join(D, "rot"), OUT = path.join(D, "rotd");
const CHECK = process.argv.includes("--check");
const TAL = JSON.parse(fs.readFileSync(path.join(ROT, "talents.json"), "utf8"));
const ICONS = JSON.parse(fs.readFileSync(path.join(ROT, "icons.json"), "utf8"));
const CLASSES = require(path.join(ROT, "classes.js"));
const HUBS = require(path.join(ROT, "hubs.js"));
const ORDER = ["warrior", "paladin", "hunter", "rogue", "priest", "shaman", "mage", "warlock", "druid"];
const CCOL = {warrior: "#C69B6D", paladin: "#F48CBA", hunter: "#AAD372", rogue: "#FFF468", priest: "#FFFFFF", shaman: "#0070DD", mage: "#3FC7EB", warlock: "#8788EE", druid: "#FF7C0A"};
const ROLE = {0: "Tank", 1: "Healer", 2: "DPS"};
const SPEC_ROLE = {warrior: ["Melee DPS", "Melee DPS", "Tank"], paladin: ["Healer", "Tank", "Melee DPS"], hunter: ["Ranged DPS", "Ranged DPS", "Melee DPS"], rogue: ["Melee DPS", "Melee DPS", "Melee DPS"],
 priest: ["Healer", "Healer", "Ranged DPS"], shaman: ["Ranged DPS", "Melee DPS", "Healer"], mage: ["Ranged DPS", "Ranged DPS", "Ranged DPS"], warlock: ["Ranged DPS", "Ranged DPS", "Ranged DPS"], druid: ["Ranged DPS", "Tank or Melee DPS", "Healer"]};
const SPEC_NAME = {"Feral Combat": "Feral"};
const ACT = {raiding: "Raiding", dungeons: "Dungeons", leveling: "Leveling", solo: "Solo Content", "gold-farming": "Gold Farming", "aoe-farming": "AoE Farming", tanking: "Tanking", pvp: "PvP"};
const FORMATS = ["dps", "heal", "tank", "farm", "level"];
const TYPES = ["steps", "prio", "list", "cards", "phases", "text", "stats", "mistakes"];
const MAXPTS = 51, FIRST = 10; /* first talent point at level 10 (Forever's "Talented" legacy perk can move it to 5-9) */
const slug = s => String(s).toLowerCase().replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const errs = [], warns = [];
const err = (w, m) => errs.push(w + ": " + m), warn = (w, m) => warns.push(w + ": " + m);

/* ---- link targets known to the app (same data mkroutes.js uses) ---- */
const ctx = {IIMG: {}, INAME: {}, TABIMG: {}, SPIMG: {}, CLSIMG: {}, GIMG: {}}; vm.createContext(ctx);
for (const f of ["guides.js", "cons.js", "ench.js", "prof.js"]) vm.runInContext(fs.readFileSync(path.join(D, f), "utf8").replace(/^(const|let) /gm, "var "), ctx);
const BIS = JSON.parse(fs.readFileSync(path.join(D, "bis.json"), "utf8"));
function linkOk(h) {
 const [t, a, b] = h.split("/");
 if (t === "bis") return BIS.specs.some(s => s.k === a + "/" + b);
 if (t === "ench") return (ctx.ESPK || []).some(x => x.c === a && x.k === b);
 if (t === "cons") return ctx.CCLS.some(c => c[0] === a);
 if (t === "classes") { const C = ctx.CLASSES.find(c => c.id === a); return !a || (C && (!b || C.specs.some(s => slug(s.name) === b))); }
 if (t === "prof") return ctx.PROF.some(p => p.id === a);
 if (t === "rot") return true; /* checked after all guides are read */
 return ["atlas", "raids", "passive", "prices", "flip", "today", "profit"].includes(t) && (!a || t === "raids" || t === "profit");
}

/* ---- per class: talent lookup ---- */
function classInfo(c) {
 const C = TAL.classes[c]; const by = {};
 C.trees.forEach((tr, ti) => tr.t.forEach((t, k) => { if (by[t.n]) err(c, "talent name used twice: " + t.n); by[t.n] = {ti, k, t}; }));
 return {C, by};
}
/* Allocation checks: returns per-tree rank arrays */
function alloc(w, c, info, talents) {
 const R = info.C.trees.map(tr => tr.t.map(() => 0));
 let total = 0;
 for (const [n, r] of Object.entries(talents)) {
  const x = info.by[n]; if (!x) { err(w, `unknown talent "${n}"`); continue; }
  if (!(r >= 1 && r <= x.t.m)) err(w, `${n} has ${r} points (max ${x.t.m})`);
  R[x.ti][x.k] = r; total += r;
 }
 if (total > MAXPTS) err(w, `${total} talent points (max ${MAXPTS})`);
 checkState(w, info, R, "");
 return {R, total};
}
function treeBelow(tr, ranks, row) { let s = 0; tr.t.forEach((t, k) => { if (t.r < row) s += ranks[k]; }); return s; }
function checkState(w, info, R, at) {
 info.C.trees.forEach((tr, ti) => tr.t.forEach((t, k) => {
  if (!R[ti][k]) return;
  const below = treeBelow(tr, R[ti], t.r);
  if (below < t.p) err(w, `${at}${t.n} needs ${t.p} points in ${tr.n} above it, has ${below}`);
  for (const [qk, qty] of (t.q || [])) if (R[ti][qk] < qty) err(w, `${at}${t.n} needs ${qty} point${qty > 1 ? "s" : ""} in ${tr.t[qk].n}`);
 }));
}
function expandOrder(w, order) {
 const seq = [];
 for (const step of order) { if (!Array.isArray(step) || typeof step[0] !== "string" || !(step[1] >= 1)) { err(w, "bad order step " + JSON.stringify(step)); continue; } for (let i = 0; i < step[1]; i++) seq.push(step[0]); }
 return seq;
}
/* level at which talent point n (1-based) arrives, without the Talented perk */
const lvlOfPoint = n => FIRST - 1 + n;

/* ---- inline [[Spell]] references ---- */
function refs(w, txt, known) {
 String(txt || "").replace(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, (m, n) => { if (!known(n)) err(w, `text links to unknown spell or talent "${n}"`); return m; });
}

const index = {updated: new Date().toISOString().slice(0, 10), build: TAL.build, classes: []};
const perClass = {};
const routes = [], live = {};
const guideFiles = fs.readdirSync(path.join(ROT, "guides")).filter(f => f.endsWith(".js")).sort();
const GUIDES = guideFiles.map(f => ({f, g: require(path.join(ROT, "guides", f))}));
const today = new Date();

for (const c of ORDER) {
 const info = classInfo(c); const C = info.C;
 const usedAb = new Set();
 const abil = n => C.abilities[n];
 const knownSpell = n => !!(abil(n) || info.by[n]);
 const specs = C.trees.map((tr, ti) => ({n: SPEC_NAME[tr.n] || tr.n, k: slug(SPEC_NAME[tr.n] || tr.n), role: SPEC_ROLE[c][ti], tree: ti}));
 const cls = {k: c, n: CLASSES[c].n, col: CCOL[c], blurb: CLASSES[c].blurb, specs: [], icon0: null};
 const out = {k: c, n: CLASSES[c].n, col: CCOL[c], blurb: CLASSES[c].blurb, build: TAL.build, trees: C.trees.map(tr => ({n: SPEC_NAME[tr.n] || tr.n, t: tr.t.map(t => {
  const ix = ICONS[c][t.i]; if (ix == null) err(c, "no icon on the sheet for talent " + t.n + " (" + t.i + "): run app/rot/tools/sprites.py");
  const o = {n: t.n, r: t.r, c: t.c, m: t.m, x: ix, p: t.p, d: t.d}; if (t.h) o.h = t.h; if (t.q) o.q = t.q; o.s = t.s; return o; })})),
  ab: {}, specs: []};
 for (const sp of specs) {
  const G = GUIDES.filter(x => x.g.cls === c && x.g.slug === sp.k);
  if (G.length > 1) err(c, "two guide files for " + sp.n);
  const g = G[0] && G[0].g;
  const S = {k: sp.k, n: sp.n, role: sp.role, tree: sp.tree, acts: []};
  if (g) {
   const w0 = G[0].f;
   if (g.tree !== sp.tree) err(w0, `tree ${g.tree} should be ${sp.tree} (${sp.n})`);
   for (const f of ["blurb", "difficulty", "strengths", "weaknesses", "activities"]) if (g[f] == null) err(w0, "missing " + f);
   Object.assign(S, {blurb: g.blurb, diff: g.difficulty, pros: g.strengths, cons: g.weaknesses, role: g.role || sp.role});
   for (const A of g.activities || []) {
    const w = `${w0} ${A.id}`;
    if (!ACT[A.id]) err(w, "unknown activity id (use one of " + Object.keys(ACT).join(", ") + ")");
    if (!FORMATS.includes(A.format)) err(w, "unknown format " + A.format);
    for (const f of ["title", "desc", "intro", "verified", "patch", "level", "builds", "sections", "sources"]) if (A[f] == null || (Array.isArray(A[f]) && !A[f].length)) err(w, "missing " + f);
    if (A.desc && (A.desc.length < 110 || A.desc.length > 230)) warn(w, `meta description is ${A.desc.length} characters (aim for 120-200)`);
    const age = (today - new Date(A.verified)) / 864e5; if (!(age >= 0)) err(w, "bad verified date " + A.verified); else if (age > 45) warn(w, `last verified ${Math.round(age)} days ago: re-check against the latest Forever hotfixes`);
    if (TAL.build && A.patch && !TAL.build.startsWith(A.patch)) warn(w, `written for ${A.patch}, talent data is ${TAL.build}`);
    refs(w, A.intro, knownSpell);
    const builds = [];
    const sigs = new Set();
    if (!(A.builds || []).some(b => b.def)) err(w, "no default build (def: true)");
    if ((A.builds || []).filter(b => b.def).length > 1) err(w, "more than one default build");
    for (const b of A.builds || []) {
     const wb = `${w} build ${b.id}`;
     if (b.whyFrom) { const o = (A.builds || []).find(x => x.id === b.whyFrom); if (!o) err(wb, "whyFrom: no build " + b.whyFrom); else b.why = Object.fromEntries(Object.entries(Object.assign({}, o.why, b.why)).filter(([n]) => (b.talents || {})[n])); }
     for (const f of ["id", "name", "summary", "talents", "why", "levels"]) if (b[f] == null) err(wb, "missing " + f);
     const {R, total} = alloc(wb, c, info, b.talents || {});
     const sig = JSON.stringify(R); if (sigs.has(sig)) err(wb, "same talents as another build in this activity"); sigs.add(sig);
     for (const n of Object.keys(b.talents || {})) { const y = (b.why || {})[n]; if (!y) err(wb, `no explanation for ${n}`); else { if (!["core", "flex", "situational"].includes(y[0])) err(wb, `${n}: tag must be core, flex or situational`); if (!y[1] || y[1].length < 20) err(wb, `${n}: explanation too short`); refs(wb, y[1] + " " + (y[2] || ""), knownSpell); } }
     for (const n of Object.keys(b.why || {})) if (!(b.talents || {})[n]) err(wb, `explains ${n}, which the build does not take`);
     let seq = null;
     if (b.order) {
      seq = expandOrder(wb, b.order);
      if (seq.length !== total) err(wb, `level order has ${seq.length} points, build has ${total}`);
      const Rs = C.trees.map(tr => tr.t.map(() => 0));
      seq.forEach((n, i) => {
       const x = info.by[n]; if (!x) { err(wb, `order: unknown talent "${n}"`); return; }
       Rs[x.ti][x.k]++;
       if (Rs[x.ti][x.k] > x.t.m) err(wb, `order: ${n} goes past ${x.t.m} points at level ${lvlOfPoint(i + 1)}`);
       const before = errs.length; checkState(wb, info, Rs, `order, level ${lvlOfPoint(i + 1)}: `);
       if (errs.length > before) errs.splice(before + 1); /* report the first failing step only */
      });
      if (JSON.stringify(Rs) !== JSON.stringify(R)) err(wb, "level order does not end in the build's talents");
      for (const L of Object.keys(b.milestones || {})) if (+L < FIRST || +L > 60) err(wb, "milestone level " + L);
     } else if (A.format === "level") err(wb, "leveling builds need a level order");
     if (b.for && b.for.length > 48) err(wb, `"for" label is ${b.for.length} characters (keep it under 48)`);
     builds.push({id: b.id, n: b.name, def: !!b.def, lv: b.levels, diff: b.diff || 2, for: b.for || "", secs: b.secs || null, sum: b.summary, pros: b.pros || [], cons: b.cons || [], note: b.note || "", respec: b.respec || "",
      tal: R.map(a => a.join("")), why: Object.fromEntries(Object.entries(b.why || {}).map(([n, y]) => { const x = info.by[n]; return [x ? x.ti + "." + x.k : n, y]; })),
      seq: seq ? seq.map(n => { const x = info.by[n]; return x ? x.ti * 32 + x.k : -1; }) : null, ms: b.milestones || null, total});
    }
    /* ability availability by level: abilities from training, talents from this activity's default leveling order */
    const defB = (A.builds || []).find(b => b.def);
    const talLvl = {};
    if (defB && defB.order) expandOrder("", defB.order).forEach((n, i) => { if (talLvl[n] == null) talLvl[n] = lvlOfPoint(i + 1); });
    const learnLvl = n => { const t = info.by[n] ? (talLvl[n] != null ? talLvl[n] : (A.format === "level" ? 99 : null)) : null; const a = abil(n) ? abil(n).lvl : null; return a == null ? t : t == null ? a : Math.min(a, t); };
    const secs = [];
    const allSecs = (A.sections || []).concat(...(A.builds || []).map(b => b.secs || []));
    const TABS = ["Opener", "Single Target", "Cleave", "AoE", "Execute", "Cooldowns", "Tank", "Group", "Mana", "Threat", "Defensives", "Healing"];
    for (const s of allSecs) {
     if (s.tab && !TABS.includes(s.tab)) err(`${w} section ${s.id}`, `unknown tab "${s.tab}" (use one of ${TABS.join(", ")})`);
     if (s.for) for (const id of s.for) if (!(A.builds || []).some(b => b.id === id)) err(`${w} section ${s.id}`, "for: no build " + id);
     const ws = `${w} section ${s.id}`;
     if (!TYPES.includes(s.type)) err(ws, "unknown type " + s.type);
     if (!s.t || !s.items || !s.items.length) err(ws, "missing title or items");
     const chk = (it, minLvl) => {
      refs(ws, it.t + " " + (it.x || "") + " " + (it.w || ""), knownSpell);
      for (const n of [].concat(it.a || [])) {
       if (!knownSpell(n)) { err(ws, `unknown spell or talent "${n}"`); continue; }
       const ab = abil(n); if (ab && ab.race) err(ws, `${n} is a racial spell, not every ${CLASSES[c].n} has it`);
       if (ab) usedAb.add(n);
       if (A.format === "level" && minLvl != null) { const L = learnLvl(n); const at = it.lv || minLvl; if (L != null && L > at) err(ws, `${n} is used from level ${at} but is only learned at level ${L}`); }
       if (!ab && info.by[n] && defB && !defB.talents[n] && !(A.builds || []).some(b => b.talents && b.talents[n])) warn(ws, `${n} is a talent none of the builds take`);
      }
     };
     if (s.type === "phases") {
      let prev = 0;
      for (const ph of s.items) { if (!(ph.from >= 1 && ph.to <= 60 && ph.from <= ph.to)) err(ws, "bad level range"); if (ph.from !== prev + 1) err(ws, `phases leave a gap or overlap at level ${ph.from}`); prev = ph.to; for (const it of ph.items || []) chk(it, ph.from); }
      if (prev !== 60) err(ws, "phases must reach level 60");
     } else for (const it of s.items) chk(it, A.format === "level" ? 60 : null);
     if (s.note) refs(ws, s.note, knownSpell);
     if ((A.sections || []).includes(s)) secs.push(s);
    }
    if (A.sim) { for (const id of Object.keys(A.sim.v || {})) if (!(A.builds || []).some(b => b.id === id)) err(w, "sim: no build " + id); if (!A.sim.tool || !A.sim.setup) err(w, "sim: say which tool and setup produced the numbers"); }
    for (const [h] of A.links || []) if (!linkOk(h)) err(w, "link to a page that does not exist: " + h);
    for (const s of A.sources || []) { if (!/^https:\/\//.test(s[1] || "")) err(w, "source needs an https link: " + s[0]); if (/youtube\.com|youtu\.be|conquestcapped|ownedcore|playerauctions|g2g|eldorado/i.test(s[1])) err(w, "source not allowed on the site: " + s[1]); }
    for (const b of A.builds || []) for (const n of Object.keys(b.talents || {})) { const x = info.by[n]; if (x) usedAb.add("\u0000t" + n); }
    S.acts.push({k: A.id, n: A.name || ACT[A.id], fmt: A.format, title: A.title, desc: A.desc, intro: A.intro, lv: A.level, ver: A.verified, patch: A.patch, builds, secs, links: A.links || [], src: A.sources || [], sim: A.sim || null});
    routes.push(`rot/${c}/${sp.k}/${A.id}`);
    live[`${c}/${sp.k}/${A.id}`] = [A.title, A.desc, A.format, S.n, out.n, A.name || ACT[A.id]];
   }
  }
  out.specs.push(S);
  cls.specs.push({k: S.k, n: S.n, role: S.role, acts: S.acts.map(a => ({k: a.k, n: a.n, lv: a.lv, def: a.builds.find(b => b.def)?.n || ""})), blurb: S.blurb || "", diff: S.diff || 0});
 }
 /* class page sections (app/rot/hubs.js): every guide link, spell name and level is checked */
 const H = HUBS[c];
 if (H) {
  const wh = "hubs.js " + c;
  for (const [t, g, x] of H.pick) { if (!t || !x) err(wh, "pick: missing text"); const [sk, ak] = g.split("/"); if (!out.specs.some(s => s.k === sk && s.acts.some(a => a.k === ak))) err(wh, "pick: no guide " + g); refs(wh, x, knownSpell); }
  let pl = 0;
  const sp = (a, w) => { for (const n of a) { if (!knownSpell(n)) err(wh, `${w}: unknown spell or talent "${n}"`); else if (abil(n)) usedAb.add(n); } };
  for (const [lv, a, x] of H.lvl.rows) { if (!(lv > pl && lv <= 60)) err(wh, "lvl: levels must go up, see " + lv); pl = lv; sp(a, "level " + lv); for (const n of a) if (abil(n) && !info.by[n] && abil(n).lvl > lv) err(wh, `${n} is only learned at level ${abil(n).lvl}, not ${lv}`); refs(wh, x, knownSpell); }
  for (const [a, x] of H.now) { sp(a, "now"); refs(wh, x, knownSpell); }
  out.hub = H;
 }
 /* abilities: every one a guide names, plus any [[link]] in the text */
 const txt = JSON.stringify([out.specs, H || 0]);
 txt.replace(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, (m, n) => { if (abil(n)) usedAb.add(n); return m; });
 for (const n of usedAb) { if (n[0] === "\u0000") continue; const a = abil(n); const ix = ICONS[c][a.i]; if (ix == null) err(c, "no icon on the sheet for " + n); out.ab[n] = {x: ix, lvl: a.lvl, h: a.h, d: a.d, id: a.ranks[a.ranks.length - 1][1], rk: a.ranks.length}; }
 const ip = (out.specs.find(s => s.acts.length) || out.specs[0]);
 cls.has = out.specs.some(s => s.acts.length);
 index.classes.push(cls);
 perClass[c] = out;
}
/* rot/ links between guides */
for (const {f, g} of GUIDES) for (const A of g.activities || []) for (const [h] of A.links || []) if (h.startsWith("rot/") && !routes.includes(h)) err(f, "link to a guide that does not exist: " + h);
for (const {f, g} of GUIDES) if (!ORDER.includes(g.cls)) err(f, "unknown class " + g.cls);
index.routes = routes;
/* app/rot/live.js: the guides that exist, for the router (page titles, links from BiS Gear) and mkroutes.js (which pages to prerender).
   Key "class/spec/activity" -> [title, description, format, spec name, class name, activity name]. */
const ROT_V = require("crypto").createHash("sha1").update(JSON.stringify([index.classes, perClass, fs.statSync(path.join(__dirname, "rotd", "paladin.webp")).size])).digest("hex").slice(0, 8);
/* ROT_V: version of the data files, added to their addresses so a browser never mixes an old file with a new page */
const liveJs = "/* Written by app/mkrot.js from app/rot/guides: do not edit. */\nconst ROT_LIVE=" + JSON.stringify(live) + ";\nconst ROT_V=\"" + ROT_V + "\";\n";

for (const x of warns) console.warn("mkrot warning: " + x);
if (errs.length) { console.error(`mkrot: ${errs.length} problem(s):\n ` + errs.join("\n ")); process.exit(1); }
if (!CHECK) {
 fs.mkdirSync(OUT, {recursive: true});
 fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify(index));
 for (const c of ORDER) fs.writeFileSync(path.join(OUT, c + ".json"), JSON.stringify(perClass[c]));
 fs.writeFileSync(path.join(__dirname, "rot", "live.js"), liveJs);
}
console.log(`mkrot: ${routes.length} guide${routes.length === 1 ? "" : "s"} OK (${routes.join(", ")}), ${warns.length} warning(s)${CHECK ? "" : ", written to app/rotd/"}`);
