#!/usr/bin/env node
/**
 * Copia local del «Estudio DTF · Seritene» (app estática hecha para el cliente).
 *
 *   node scripts/mirror-dtf-studio.mjs            # descarga y escribe public/estudio-dtf/
 *   node scripts/mirror-dtf-studio.mjs --check    # solo compara con lo que hay en disco
 *
 * Parte de index.html y sigue recursivamente todas las URL relativas del mismo origen:
 * href/src del HTML, url()/@import del CSS e import estáticos, import() dinámicos,
 * new Worker('./x.mjs') y new URL('./x', import.meta.url) de los módulos.
 * Los archivos se guardan tal cual llegan (con finales de línea LF, como los normaliza el repo), salvo:
 *  - index.html: se quita el <script> que inyecta Cloudflare (/cdn-cgi/challenge-platform),
 *    que no es de la app y daría 404 fuera de su host;
 *  - index.html: los enlaces a seritene.com (logo, «Volver a Seritene», Privacidad) pasan a
 *    rutas relativas del clon (../ y ../politica-privacidad/), válidas con o sin basePath;
 *  - index.html, app.mjs y style.css: el estudio no muestra la marca en ningún sitio (título, logo,
 *    botones, textos, pie, mensajes de WhatsApp) y los archivos que descarga el cliente (plancha,
 *    semitono, proyecto y diseño de ejemplo) llevan nombres genéricos (`HTML_PATCHES`, `APP_PATCHES`,
 *    `CSS_PATCHES`). Solo quedan la dirección del mailto y la compatibilidad con proyectos «.seritene».
 * WhatsApp, email y los recursos de terceros (Google Fonts; Transformers.js en jsDelivr y el
 * modelo BEN2 en Hugging Face para «Eliminar fondo») se dejan como están.
 */
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ORIGIN = "https://seritene-dtf-studio.cesarfr.chatgpt.site/";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public", "estudio-dtf");
const CHECK = process.argv.includes("--check");

/** Sustituciones en index.html: [descripción, buscar, reemplazar, veces esperadas]. */
const HTML_PATCHES = [
  ["logo y «Volver a Seritene» → home del clon", 'href="https://seritene.com/"', 'href="../"', 2],
  [
    "Privacidad → política de privacidad del clon",
    'href="https://seritene.com/politica-privacidad/"',
    'href="../politica-privacidad/"',
    1,
  ],
  // Archivos que descarga el cliente con nombre genérico, sin la marca (petición de la agencia).
  ["nombre por defecto de la plancha → genérico", 'value="mi-plancha-seritene"', 'value="mi-plancha-dtf"', 1],
  ["abrir proyecto: acepta .json además de .seritene", 'accept=".seritene,application/json"', 'accept=".json,.seritene,application/json"', 1],
  // Estudio sin la marca en ningún texto visible (petición de la agencia).
  ["título de la pestaña", "<title>Estudio DTF · Seritene</title>", "<title>Estudio DTF</title>", 1],
  ["icono de la pestaña con el logo", '<link rel="icon" href="./seritene-logo.webp">', "", 1],
  [
    "logo de la cabecera y su separador",
    '<a class="brand" href="../" target="_blank" rel="noopener"><img src="./seritene-logo.webp" alt="Seritene" width="118" height="48"></a>\n <span class="header-divider"></span>',
    "",
    1,
  ],
  ["enlace de vuelta a la web", "Volver a Seritene <span", "Volver a la web <span", 1],
  ["mensaje de WhatsApp del aviso final", "text=Hola%20Seritene%2C%20he%20preparado", "text=Hola%2C%20he%20preparado", 1],
  ["botón de WhatsApp", "Hablar con Seritene ↗", "Hablar por WhatsApp ↗", 1],
  [
    "email visible (el enlace mailto se mantiene para poder enviar)",
    'También puedes enviarlo a <a href="mailto:info@seritene.com">info@seritene.com</a>.',
    'También puedes enviarlo <a href="mailto:info@seritene.com">por email</a>.',
    1,
  ],
  ["guía: a quién se envía el PNG", "como documento a Seritene, sin hacer espejo.", "como documento al taller, sin hacer espejo.", 1],
  ["pie", "<span>SERITENE® <span class=\"muted\">· FÁBRICA DE IDEAS</span></span>", "<span>ESTUDIO DTF <span class=\"muted\">· FÁBRICA DE IDEAS</span></span>", 1],
];

/**
 * Sustituciones en app.mjs: los archivos que genera el estudio (plancha PNG, semitono, proyecto guardado y
 * diseño de ejemplo) no llevan el nombre de la marca. Los proyectos guardados con el formato antiguo
 * («seritene-dtf», «.seritene») se siguen pudiendo abrir.
 */
const APP_PATCHES = [
  ["nombre de la plancha si se deja vacío", "||'seritene-dtf';", "||'plancha-dtf';", 1],
  ["PNG del semitono", "`seritene-semitono-${", "`semitono-${", 1],
  ["formato del proyecto guardado", "format:'seritene-dtf'", "format:'dtf-proyecto'", 1],
  ["abrir proyecto: formato nuevo y antiguo", "p.format!=='seritene-dtf'", "!['dtf-proyecto','seritene-dtf'].includes(p.format)", 1],
  ["archivo del proyecto guardado", "'mi-proyecto.seritene'", "'mi-proyecto-dtf.json'", 1],
  [
    "diseño de ejemplo (semitono) sin la marca",
    "ctx.fillText('SERITENE · FÁBRICA DE IDEAS',600,1040);",
    "ctx.fillText('FÁBRICA DE IDEAS',600,1040);",
    1,
  ],
  [
    "diseño de ejemplo (Good vibes) sin la marca",
    "ctx.font='bold 30px Arial';ctx.fillStyle='#367b20';ctx.fillText('SERITENE®',600,970);",
    "ctx.font='bold 30px Arial';ctx.fillStyle='#367b20';ctx.fillText('TU LOGO AQUÍ',600,970);",
    1,
  ],
  ["mensaje de WhatsApp tras exportar", "`Hola Seritene, he preparado", "`Hola, he preparado", 1],
];

/** Sustituciones en style.css (solo un comentario con la marca). */
const CSS_PATCHES = [["comentario con la marca", "Seritene 361 C", "verde 361 C", 1]];
const CLOUDFLARE_SCRIPT = /<script>\(function\(\)\{function c\(\)\{[\s\S]*?\/cdn-cgi\/challenge-platform\/[\s\S]*?<\/script>/g;

const TEXT = /\.(html|css|m?js|json|svg|txt)$/i;

/** URL relativas que carga cada tipo de archivo. */
function references(file, text) {
  const refs = new Set();
  const add = (u) => {
    if (!u || /^(data:|blob:|mailto:|tel:|#|javascript:)/i.test(u)) return;
    refs.add(u);
  };
  if (file.endsWith(".html")) {
    for (const m of text.matchAll(/\b(?:href|src)\s*=\s*"([^"]+)"/g)) {
      // Solo recursos: los <a href> a otras webs no se descargan (se filtran por origen abajo).
      add(m[1]);
    }
  }
  if (file.endsWith(".css")) {
    for (const m of text.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) add(m[1]);
    for (const m of text.matchAll(/@import\s+['"]([^'"]+)['"]/g)) add(m[1]);
  }
  if (/\.m?js$/.test(file)) {
    for (const m of text.matchAll(/\b(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]/g)) add(m[1]);
    for (const m of text.matchAll(/\bimport\s*['"]([^'"]+)['"]/g)) add(m[1]);
    for (const m of text.matchAll(/\bimport\(\s*['"]([^'"]+)['"]\s*\)/g)) add(m[1]);
    for (const m of text.matchAll(/new\s+(?:Shared)?Worker\(\s*['"]([^'"]+)['"]/g)) add(m[1]);
    for (const m of text.matchAll(/new\s+URL\(\s*['"]([^'"]+)['"]\s*,\s*import\.meta\.url/g)) add(m[1]);
    for (const m of text.matchAll(/\bfetch\(\s*['"]([^'"]+)['"]/g)) add(m[1]);
    // Cualquier otra cadena './algo.ext' (imágenes, wasm, json…).
    for (const m of text.matchAll(/['"](\.{1,2}\/[\w./-]+\.[a-z0-9]{2,5})['"]/gi)) add(m[1]);
  }
  return [...refs];
}

async function download(url) {
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

function applyPatches(text, patches, file) {
  let out = text;
  for (const [label, find, replace, times] of patches) {
    const count = out.split(find).length - 1;
    if (count !== times) {
      console.warn(`! «${label}»: se esperaban ${times} coincidencias y hay ${count}; revisa ${file}`);
    }
    out = out.split(find).join(replace);
  }
  return out;
}

function patchIndex(text) {
  const out = applyPatches(text.replace(CLOUDFLARE_SCRIPT, ""), HTML_PATCHES, "index.html");
  if (/cdn-cgi|seritene-dtf-studio|chatgpt\.site/.test(out)) {
    console.warn("! index.html sigue mencionando el host original o Cloudflare; revísalo");
  }
  return out;
}

const files = new Map(); // ruta relativa -> Buffer
const queue = ["index.html"];
const external = new Set();
while (queue.length) {
  const rel = queue.shift();
  if (files.has(rel)) continue;
  const url = new URL(rel, ORIGIN).href;
  const body = await download(url === ORIGIN + "index.html" ? ORIGIN : url);
  files.set(rel, body);
  if (!TEXT.test(rel)) continue;
  for (const ref of references(rel, body.toString("utf8"))) {
    const target = new URL(ref, url);
    if (target.origin !== new URL(ORIGIN).origin) {
      external.add(target.origin + target.pathname);
      continue;
    }
    const next = decodeURIComponent(target.pathname.replace(/^\//, "")) || "index.html";
    if (!files.has(next) && !queue.includes(next)) queue.push(next);
  }
}

// El repo normaliza a LF (.gitattributes: text=auto); el origen sirve CRLF. Sin efecto en el navegador.
for (const [rel, body] of files) {
  if (TEXT.test(rel)) files.set(rel, Buffer.from(body.toString("utf8").replace(/\r\n/g, "\n")));
}
files.set("index.html", Buffer.from(patchIndex(files.get("index.html").toString("utf8"))));
files.set("app.mjs", Buffer.from(applyPatches(files.get("app.mjs").toString("utf8"), APP_PATCHES, "app.mjs")));
files.set("style.css", Buffer.from(applyPatches(files.get("style.css").toString("utf8"), CSS_PATCHES, "style.css")));

let existing = [];
try {
  existing = await readdir(OUT, { recursive: true });
} catch {
  /* primera vez */
}
let changed = 0;
for (const [rel, body] of [...files].sort()) {
  const dest = path.join(OUT, rel);
  let prev = null;
  try {
    prev = await readFile(dest);
  } catch {
    /* nuevo */
  }
  const status = prev === null ? "nuevo" : prev.equals(body) ? "igual" : "cambiado";
  if (status !== "igual") changed++;
  console.log(`${status.padEnd(8)} ${String(body.length).padStart(7)} B  ${rel}`);
  if (!CHECK && status !== "igual") {
    await mkdir(path.dirname(dest), { recursive: true });
    await writeFile(dest, body);
  }
}
const stale = existing.filter((f) => /\.\w+$/.test(f) && !files.has(f.split(path.sep).join("/")));
for (const f of stale) console.log(`sobra    ${f} (ya no lo carga la app; bórralo a mano si procede)`);
console.log(`\nEnlaces y recursos de terceros (se quedan en su origen): ${[...external].sort().join(", ") || "ninguno"}`);
console.log(`${files.size} archivos, ${changed} nuevos o cambiados${CHECK ? " (modo --check: no se ha escrito nada)" : ""}.`);
if (CHECK && changed) process.exitCode = 1;
