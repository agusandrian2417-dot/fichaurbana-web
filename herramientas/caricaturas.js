// Genera las caricaturas de la web con el mismo motor de los videos (sistema/svg).
// Uso: node herramientas/caricaturas.js [archivo ...]   (desde web/fichaurbana; con nombres genera solo esos)
const fs = require("fs");
const path = require("path");
const SVG = path.resolve(__dirname, "../../../sistema/svg");
const { Resvg } = require(path.join(SVG, "node_modules/@resvg/resvg-js"));
const { personaje, POSES } = require(path.join(SVG, "personaje"));
const P = require(path.join(SVG, "personajes"));

// [archivo, ficha, pose, expresión]
const LISTA = [
  ["anuel", "anuel", "cruzado", "serio"],
  ["karolg", "karolg2026", "parado", "neutral"],
  ["yovngchimi", "yovngchimi", "burla", "burla"],
  ["hades66", "hades66", "cruzado", "serio"],
  ["almighty", "almighty", "senalar_cam", "enojado"],
  ["badbunny", "badbunny", "parado", "neutral"],
  ["jbalvin", "jbalvin", "parado", "sonrisa"],
  ["tekashi", "tekashi", "burla", "burla"],
  ["daddyyankee", "daddyyankee", "parado", "serio"],
  ["mireddys", "mireddys", "cruzado", "serio"],
  ["feid", "feid", "parado", "neutral"],
  ["blessd", "blessd", "parado", "serio"],
  ["molusco", "molusco", "parado", "sonrisa"],
  ["alofoke", "alofoke", "cruzado", "serio"],
  ["yailin", "yailin", "cruzado", "serio"],
  ["raphypina", "raphypina", "parado", "sonrisa"],
  ["nattinatasha", "nattinatasha", "parado", "neutral"],
  ["donomar", "donomar", "cruzado", "serio"],
  ["elalfa", "elalfa", "parado", "sonrisa"],
  ["rochy", "rochy", "burla", "burla"],
  ["cardib", "cardib", "senalar_cam", "enojado"],
  ["nickiminaj", "nickiminaj", "cruzado", "serio"],
  ["bulin47", "bulin47", "parado", "sonrisa"],
];
const solo = process.argv.slice(2);
const out = path.resolve(__dirname, "../img");
for (const [nom, ficha, pose, expr] of LISTA) {
  if (solo.length && !solo.includes(nom)) continue;
  // cuerpo entero (rueda de reconocimiento) y busto (tarjetas)
  for (const [suf, vb, ancho] of [["", "-380 -1300 760 1340", 520], ["-busto", "-330 -1290 660 640", 420]]) {
    const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${personaje(P[ficha], POSES[pose] || POSES.parado, expr, { id: nom })}</svg>`;
    const png = new Resvg(s, { fitTo: { mode: "width", value: ancho }, font: { loadSystemFonts: true } }).render().asPng();
    fs.writeFileSync(path.join(out, `${nom}${suf}.png`), png);
  }
  console.log("ok", nom);
}
