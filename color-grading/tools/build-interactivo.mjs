// Genera interactivo.html (comparador antes/después) a partir de assets/recetas.json.
// Uso (desde la carpeta color-grading): node tools/build-interactivo.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const rec = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/recetas.json"), "utf8"));
const META = [
  { name: "Lago", cam: "iPhone 17 Pro Max · ProRes RAW" },
  { name: "Barichara", cam: "iPhone 17 Pro Max · Apple Log" },
  { name: "Páramo", cam: "Sony 4K · S-Log" },
];
// Matices por familia de color medidos con tools/analizar-matices.py (REC.709 -> grade del héroe).
const MAT = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/matices.json"), "utf8"));
const data = rec.camaras.map((c, i) => ({ ...META[i], clips: c.clips, heroe: c.heroe, receta: c.receta, ajustes: c.ajustes_por_clip || {},
  intencion: c.intencion, partida: c.partida, matices: MAT[c.heroe] }));
const EXTRA = { no_usado: rec.no_usado, vineta: rec.vineta_detalle };

// Imágenes incrustadas (base64) para que la página funcione abierta sola, sin la carpeta assets.
const IMG = {};
for (const f of fs.readdirSync(path.join(ROOT, "assets/web"))) if (f.endsWith(".jpg")) IMG[f.slice(0, -4)] = "data:image/jpeg;base64," + fs.readFileSync(path.join(ROOT, "assets/web", f)).toString("base64");

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Proceso de color · interactivo</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Oswald:wght@400&family=JetBrains+Mono&display=swap" rel="stylesheet" />
<style>
  :root { --bg:#0b0b0c; --panel:#141416; --ink:#f4f4f4; --muted:#a9a9ad; --line:rgba(157,184,232,.55); --blue:#9DB8E8; --amber:#E8A54B; }
  * { box-sizing:border-box; }
  body { margin:0; background:var(--bg); color:var(--ink); font-family:Inter, system-ui, sans-serif; }
  header { padding:48px 16px 24px; max-width:1280px; margin:0 auto; }
  .box { display:inline-block; border:2px solid var(--blue); padding:6px 18px 2px; font-family:Oswald, sans-serif; font-size:clamp(28px,5vw,52px); letter-spacing:.08em; }
  header p { color:var(--muted); max-width:760px; line-height:1.5; }
  main { max-width:1280px; margin:0 auto; padding:0 16px 64px; }
  h2 { font-size:14px; letter-spacing:.2em; text-transform:uppercase; color:var(--blue); margin:48px 0 16px; }
  .hero { background:var(--panel); border:1px solid #222; margin-bottom:28px; }
  .hero .top { display:flex; flex-wrap:wrap; gap:12px; justify-content:space-between; align-items:center; padding:14px 16px; }
  .hero h3 { margin:0; font-family:Oswald, sans-serif; font-weight:400; font-size:28px; letter-spacing:.05em; }
  .hero .cam { color:var(--muted); font-size:14px; }
  .tabs { display:flex; flex-wrap:wrap; gap:6px; }
  .tabs button { background:transparent; color:var(--ink); border:1px solid #3a3a3f; padding:8px 12px; font:600 12px Inter, sans-serif; letter-spacing:.14em; text-transform:uppercase; cursor:pointer; }
  .tabs button[aria-pressed="true"] { border-color:var(--blue); color:#fff; background:rgba(157,184,232,.12); }
  .stage { position:relative; aspect-ratio:16/9; overflow:hidden; background:#000; }
  .stage img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; transition:opacity .35s ease, clip-path .5s ease; }
  .lbl { position:absolute; top:12px; font:700 12px Inter, sans-serif; letter-spacing:.16em; padding:4px 8px; background:rgba(8,8,9,.6); opacity:0; transition:opacity .3s; }
  .split .lbl { opacity:1; }
  .sep { position:absolute; top:0; bottom:0; width:1px; background:rgba(255,255,255,.55); opacity:0; transition:opacity .3s; }
  .split .sep { opacity:1; }
  .vals { display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:4px 24px; padding:14px 16px 18px; min-height:96px; }
  .v { display:flex; justify-content:space-between; font-size:14px; border-bottom:1px solid #222; padding:4px 0; }
  .v b { font-family:'JetBrains Mono', monospace; font-weight:400; }
  .v.c b { color:var(--amber); }
  .vh { grid-column:1/-1; font-size:12px; letter-spacing:.16em; color:var(--muted); text-transform:uppercase; margin-top:14px; }
  .vh:first-child { margin-top:0; }
  .vh.c { color:var(--amber); }
  .v small { display:block; color:var(--muted); font-size:12px; margin-top:2px; }
  .v > div { min-width:0; }
  .note { grid-column:1/-1; color:#cfcfd2; font-size:13px; line-height:1.5; }
  .note b { color:var(--ink); font-weight:600; }
  .hues { grid-column:1/-1; display:grid; gap:2px; font-size:13px; }
  .hrow { display:grid; grid-template-columns:minmax(120px,1.4fr) 56px minmax(130px,1.2fr) 96px 64px; gap:10px; align-items:center; padding:6px 0; border-bottom:1px solid #222; }
  .hrow.hd { color:var(--muted); font-size:11px; letter-spacing:.12em; text-transform:uppercase; }
  .hrow .mono { font-family:'JetBrains Mono', monospace; }
  .sw { display:inline-flex; align-items:center; gap:6px; }
  .sw i { width:16px; height:16px; border-radius:3px; display:inline-block; border:1px solid rgba(255,255,255,.15); }
  .bar { height:6px; background:#2a2a2e; position:relative; }
  .bar span { position:absolute; left:0; top:0; bottom:0; background:var(--blue); }
  .steps { grid-column:1/-1; margin:0; padding-left:20px; color:#d6d6d6; font-size:13px; line-height:1.6; }
  .steps b { color:var(--ink); font-weight:600; }
  @media (max-width:560px) { .hrow { grid-template-columns:1fr auto 64px; } .hrow .opt { display:none; } }
  .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(360px,1fr)); gap:20px; }
  @media (max-width:420px) { .grid { grid-template-columns:1fr; } }
  .card { background:var(--panel); border:1px solid #222; }
  .wipe { position:relative; aspect-ratio:16/9; overflow:hidden; background:#000; cursor:ew-resize; touch-action:none; }
  .wipe img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; pointer-events:none; user-select:none; }
  .wipe .g { clip-path: inset(0 50% 0 0); }
  .handle { position:absolute; top:0; bottom:0; left:50%; width:2px; margin-left:-1px; background:#fff; box-shadow:0 0 10px rgba(0,0,0,.6); pointer-events:none; }
  .handle::after { content:"◀ ▶"; position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); background:#fff; color:#000; font-size:10px; padding:6px 8px; border-radius:14px; white-space:nowrap; }
  .wipe .tl, .wipe .tr { position:absolute; top:10px; font:700 11px Inter, sans-serif; letter-spacing:.16em; padding:3px 7px; background:rgba(8,8,9,.6); }
  .wipe .tl { left:10px; } .wipe .tr { right:10px; }
  .wipe input { position:absolute; inset:0; width:100%; height:100%; opacity:0; cursor:ew-resize; margin:0; }
  .meta { padding:10px 14px 14px; }
  .meta .id { font-family:'JetBrains Mono', monospace; font-size:15px; }
  .meta .grp { color:var(--muted); font-size:12px; letter-spacing:.12em; text-transform:uppercase; margin-top:2px; }
  .meta .aj { margin-top:8px; font-size:13px; line-height:1.45; }
  .meta .aj span { color:var(--amber); font-weight:700; letter-spacing:.12em; font-size:11px; }
  .meta .aj code { font-family:'JetBrains Mono', monospace; color:#d6d6d6; font-size:12px; }
  footer { color:var(--muted); font-size:13px; max-width:1280px; margin:0 auto; padding:0 16px 48px; line-height:1.5; }
  :focus-visible { outline:2px solid var(--blue); outline-offset:2px; }
</style>
</head>
<body>
<header>
  <div class="box">CORRECCIÓN DE COLOR</div>
  <p>Vértice Visual · proceso LOG → REC.709 → GRADE en Lumetri Color (Premiere Pro). Cambia de etapa en los clips héroe y arrastra el divisor en cada clip para comparar el material LOG con el grade final. Todos los valores son los aplicados en el proyecto.</p>
</header>
<main>
  <h2>Clips héroe · por etapas</h2>
  <div id="heroes"></div>
  <h2>Los 12 clips · antes / después</h2>
  <div class="grid" id="grid"></div>
</main>
<footer>Las imágenes son fotogramas del proyecto en cada etapa y comparten el mismo instante y encuadre. El LOG de los clips RAW sale del proxy de cámara; corrección y grade salen de Premiere. Los clips verticales (C033, C047, C3677) se muestran recortados a 16:9. Los matices por color se midieron píxel a píxel entre la corrección REC.709 y el grade de cada clip héroe.</footer>
<script>
const DATA = ${JSON.stringify(data)};
const IMG = ${JSON.stringify(IMG)};
const ES = { Exposure:"Exposición", Contrast:"Contraste", Highlights:"Resaltados", Shadows:"Sombras", Whites:"Blancos", Blacks:"Negros", Temperature:"Temperatura", Tint:"Matiz", Saturation:"Saturación", Vibrance:"Intensidad", Vignette:"Viñeta" };
const CORR = ["Exposure","Contrast","Highlights","Shadows","Whites","Blacks"];
const GRADE = ["Temperature","Tint","Saturation","Vibrance","Vignette"];
function fmt(k, v) {
  if (k === "Saturation") return String(v);
  const d = k === "Exposure" ? 2 : k === "Vignette" ? 1 : 0;
  return (v > 0 ? "+" : v < 0 ? "\\u2212" : "") + Math.abs(v).toFixed(d);
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));
const EXTRA = ${JSON.stringify(EXTRA)};
const DESC = {
  Exposure: "Nivel general; deja los medios en clave baja como la referencia",
  Contrast: "Separa luces y sombras: saca la imagen del aspecto plano del LOG",
  Highlights: "Recupera detalle en cielo y reflejos",
  Shadows: "Densidad de los tonos bajos",
  Whites: "Fija el punto blanco: las altas llegan arriba",
  Blacks: "Fija el punto negro: negros densos",
  Temperature: "Cálido (+) / frío (\\u2212): calienta toda la imagen",
  Tint: "Magenta (+) / verde (\\u2212): quita la dominante verde",
  Saturation: "Saturación global (100 = sin cambio)",
  Vibrance: "Satura los colores apagados y protege la piel",
  Vignette: "Oscurece bordes y lleva la mirada al centro",
};
const pct = (v) => (v > 0 ? "+" : v < 0 ? "\\u2212" : "") + Math.abs(v) + " %";
const sgn = (v, d) => (v > 0 ? "+" : v < 0 ? "\\u2212" : "") + Math.abs(v).toFixed(d);
const row = (g, k, cls) => '<div class="v ' + (cls || "") + '"><div>' + ES[k] + "<small>" + DESC[k] + "</small></div><b>" + fmt(k, g.receta[k]) + "</b></div>";
const plain = (label, val, cls) => '<div class="v ' + (cls || "") + '"><div>' + label + "</div><b>" + val + "</b></div>";
const sw = (h) => '<i style="background:hsl(' + h + ',62%,50%)"></i>';

function corrHTML(g) {
  return '<div class="vh">Corrección técnica · Lumetri › Corrección básica › Luz</div>' +
    CORR.map((k) => row(g, k)).join("") +
    '<div class="note"><b>Punto de partida:</b> ' + esc(g.partida) + " Sin LUT de entrada, HDR desactivado, secuencia Rec.709. " +
    "En esta etapa el color queda neutro (Temperatura 0, Matiz 0, Saturación 100): solo se fija el rango tonal.</div>";
}
function gradeHTML(g) {
  const r = g.receta, m = g.matices, vn = EXTRA.vineta;
  let h = '<div class="vh c">Grade creativo · intención</div><div class="note">' + esc(g.intencion) + "</div>";
  h += '<div class="vh c">1 · Balance de color · Corrección básica › Color</div>' + ["Temperature", "Tint", "Saturation"].map((k) => row(g, k, "c")).join("");
  h += '<div class="vh c">2 · Creativa</div>' + row(g, "Vibrance", "c") +
    plain("Look / LUT creativo", "ninguno", "c") + plain("Película desvaída", "0", "c") + plain("Nitidez", "0", "c") + plain("Saturación creativa", "100", "c");
  h += '<div class="vh c">3 · Viñeta</div>' + plain("Cantidad", fmt("Vignette", r.Vignette), "c") +
    plain("Punto medio", vn.Midpoint, "c") + plain("Redondez", vn.Roundness, "c") + plain("Calado", vn.Feather, "c");
  if (m) {
    h += '<div class="vh c">4 · Matices por color · cómo cambia cada familia (REC.709 → grade)</div>';
    h += '<div class="hues"><div class="hrow hd"><span>Familia</span><span class="opt">Área</span><span>Giro de matiz</span><span>Saturación</span><span class="opt">Luz</span></div>' +
      m.familias.map((f) => '<div class="hrow"><span class="sw">' + sw(f.hue_desde) + esc(f.familia) + "</span>" +
        '<span class="mono opt">' + f.area.toFixed(0) + " %</span>" +
        '<span class="sw mono">' + sw(f.hue_desde) + "→" + sw(f.hue_hasta) + sgn(f.giro, 0) + "°</span>" +
        '<span class="mono">' + pct(f.sat) + "</span>" +
        '<span class="mono opt">' + sgn(f.luz, 1) + "</span></div>").join("") + "</div>";
    h += '<div class="note">Global: saturación ' + pct(m.global.sat) + ", luz " + sgn(m.global.luz, 1) + " puntos. Área = parte del cuadro que ocupa cada familia; giro negativo = el color rota en el círculo cromático hacia el lado amarillo-rojo; positivo = hacia azul-magenta. " +
      "No se usaron curvas de matiz ni HSL secundaria: estos giros salen del balance cálido, el matiz magenta y la saturación actuando sobre cada color.</div>";
  }
  const aj = Object.entries(g.ajustes).map(([c, a]) => c + " (" + a.nota + "): " +
    Object.entries(a).filter(([k]) => k !== "nota").map(([k, x]) => ES[k] + " " + fmt(k, x)).join(", ")).join("; ");
  h += '<div class="vh c">Cómo llegar a este look · paso a paso</div><ol class="steps">' +
    "<li>Secuencia Rec.709, Lumetri Color en el clip, <b>sin LUT de entrada</b>.</li>" +
    "<li><b>Rango tonal</b> (Luz): Contraste " + fmt("Contrast", r.Contrast) + ", Negros " + fmt("Blacks", r.Blacks) + ", Blancos " + fmt("Whites", r.Whites) + "; luego Resaltados " + fmt("Highlights", r.Highlights) + " y Sombras " + fmt("Shadows", r.Shadows) + ".</li>" +
    "<li><b>Nivel</b>: Exposición " + fmt("Exposure", r.Exposure) + " hasta que los medios queden en clave baja.</li>" +
    "<li><b>Balance</b> (Color): Temperatura " + fmt("Temperature", r.Temperature) + " y Matiz " + fmt("Tint", r.Tint) + "; Saturación " + r.Saturation + ".</li>" +
    "<li><b>Creativa</b>: Intensidad " + fmt("Vibrance", r.Vibrance) + "; sin Look.</li>" +
    "<li><b>Viñeta</b>: Cantidad " + fmt("Vignette", r.Vignette) + ", punto medio " + vn.Midpoint + ", calado " + vn.Feather + ".</li>" +
    "<li><b>Copiar</b> el Lumetri al resto de clips del grupo" + (aj ? " y retocar por clip: " + esc(aj) + "." : ".") + "</li></ol>";
  h += '<div class="note">Sin usar: ' + esc(EXTRA.no_usado) + "</div>";
  return h;
}

// ---- héroes ----
const heroesEl = document.getElementById("heroes");
DATA.forEach((g, gi) => {
  const id = g.heroe;
  const el = document.createElement("section");
  el.className = "hero";
  el.innerHTML = \`
    <div class="top">
      <div><h3>0\${gi + 1} — \${esc(g.name.toUpperCase())}</h3><div class="cam">\${esc(g.cam)} · clip \${esc(id)}</div></div>
      <div class="tabs" role="group" aria-label="Etapa">
        <button data-s="log">LOG</button><button data-s="mid">Corrección · REC.709</button><button data-s="grade">Grade</button><button data-s="split">Dividido</button>
      </div>
    </div>
    <div class="stage">
      <img class="i-log" src="\${IMG[id + "_log"]}" alt="\${id} LOG" />
      <img class="i-mid" src="\${IMG[id + "_mid"]}" alt="\${id} corrección REC.709" />
      <img class="i-grade" src="\${IMG[id + "_grade"]}" alt="\${id} grade" />
      <div class="sep" style="left:33.333%"></div><div class="sep" style="left:66.667%"></div>
      <div class="lbl" style="left:12px">LOG</div><div class="lbl" style="left:calc(33.333% + 12px)">REC.709</div><div class="lbl" style="left:calc(66.667% + 12px)">GRADE</div>
    </div>
    <div class="vals"></div>\`;
  heroesEl.appendChild(el);
  const stage = el.querySelector(".stage"), vals = el.querySelector(".vals");
  const imgs = { log: el.querySelector(".i-log"), mid: el.querySelector(".i-mid"), grade: el.querySelector(".i-grade") };
  const rows = (keys, cls) => keys.map((k) => \`<div class="v \${cls}"><span>\${ES[k]}</span><b>\${fmt(k, g.receta[k])}</b></div>\`).join("");
  function set(s) {
    el.querySelectorAll(".tabs button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.s === s)));
    stage.classList.toggle("split", s === "split");
    if (s === "split") {
      imgs.log.style.opacity = 1; imgs.mid.style.opacity = 1; imgs.grade.style.opacity = 1;
      imgs.mid.style.clipPath = "inset(0 0 0 33.333%)"; imgs.grade.style.clipPath = "inset(0 0 0 66.667%)";
    } else {
      imgs.mid.style.clipPath = "inset(0 0 0 0)"; imgs.grade.style.clipPath = "inset(0 0 0 0)";
      imgs.log.style.opacity = 1;
      imgs.mid.style.opacity = s === "mid" || s === "grade" ? 1 : 0;
      imgs.grade.style.opacity = s === "grade" ? 1 : 0;
    }
    if (s === "log") vals.innerHTML = '<div class="vh">Material original de cámara · sin ajustes</div><div class="note">' + esc(g.partida) + "</div>";
    else if (s === "mid") vals.innerHTML = corrHTML(g);
    else vals.innerHTML = corrHTML(g) + gradeHTML(g);
  }
  el.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => set(b.dataset.s)));
  set("log");
});

// ---- 12 clips con cortinilla ----
const grid = document.getElementById("grid");
DATA.forEach((g) => g.clips.forEach((c) => {
  const aj = g.ajustes[c];
  let ajHtml = "";
  if (aj) {
    const v = Object.entries(aj).filter(([k]) => k !== "nota").map(([k, x]) => \`\${ES[k]} \${fmt(k, x)}\`).join(" · ");
    ajHtml = \`<div class="aj"><span>AJUSTE POR CLIP</span><br>\${esc(aj.nota.charAt(0).toUpperCase() + aj.nota.slice(1))}<br><code>\${esc(v)}</code></div>\`;
  }
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = \`
    <div class="wipe">
      <img src="\${IMG[c + "_log"]}" alt="\${c} LOG" />
      <img class="g" src="\${IMG[c + "_grade"]}" alt="\${c} grade" />
      <div class="handle"></div>
      <div class="tl">GRADE</div><div class="tr">LOG</div>
      <input type="range" min="0" max="100" value="50" step="0.1" aria-label="Comparar LOG y grade de \${c}" />
    </div>
    <div class="meta"><div class="id">\${c}\${c === g.heroe ? " · héroe" : ""}</div><div class="grp">\${esc(g.name)} · \${esc(g.cam)}</div>\${ajHtml}</div>\`;
  grid.appendChild(card);
  const input = card.querySelector("input"), gimg = card.querySelector(".g"), handle = card.querySelector(".handle");
  const upd = () => { const p = input.value; gimg.style.clipPath = \`inset(0 \${100 - p}% 0 0)\`; handle.style.left = p + "%"; };
  input.addEventListener("input", upd); upd();
}));
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(ROOT, "..", "public", "color-grading", "index.html"), html);
console.log("ok public/color-grading/index.html");
