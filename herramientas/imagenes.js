// Ícono (512) e imagen para compartir (1200x630) de la web.
const fs = require("fs"), path = require("path");
const SVG = path.resolve(__dirname, "../../../sistema/svg");
const { Resvg } = require(path.join(SVG, "node_modules/@resvg/resvg-js"));
const img = (f) => "data:image/png;base64," + fs.readFileSync(path.resolve(__dirname, "../img", f)).toString("base64");
const rayas = (w, h, paso) => Array.from({ length: Math.ceil(h / paso) }, (_, i) => `<rect y="${i * paso}" width="${w}" height="3" fill="#f6eef3" fill-opacity="0.13"/>`).join("");
const png = (s, f) => fs.writeFileSync(path.resolve(__dirname, "../img", f), new Resvg(s, { font: { loadSystemFonts: true } }).render().asPng());

png(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" rx="96" fill="#2b1026"/>${rayas(512, 512, 64)}
<image href="${img("anuel-busto.png")}" x="56" y="40" width="400" height="388"/>
<g transform="rotate(-4 256 420)"><rect x="40" y="356" width="432" height="120" rx="16" fill="#ffd23f" stroke="#120410" stroke-width="10"/>
<text x="256" y="452" text-anchor="middle" font-family="Arial Black" font-weight="900" font-size="96" fill="#120410">FICHA</text></g></svg>`, "icono.png");

const quien = ["almighty", "yovngchimi", "anuel", "karolg", "hades66", "badbunny"];
const fila = quien.map((q, i) => `<image href="${img(q + ".png")}" x="${20 + i * 192}" y="60" width="330" height="582"/>`).join("");
png(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#2b1026"/>${rayas(1200, 630, 56)}
<g transform="translate(-75 0)">${fila}</g>
<g transform="rotate(-2.2 600 520)"><rect x="200" y="452" width="800" height="128" rx="16" fill="#ffd23f" stroke="#120410" stroke-width="8"/>
<text x="600" y="547" text-anchor="middle" font-family="Arial Black" font-weight="900" font-size="88" fill="#120410">FICHA URBANA</text></g></svg>`, "compartir.png");
console.log("ok");
