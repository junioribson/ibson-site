// Adiciona posts do LinkedIn ao carrossel "Últimos posts no LinkedIn" da home v3.
//
// Uso:
//   node scripts/linkedin-add.mjs <url-ou-urn> [<url-ou-urn> ...]
//   (opcional, com UM post só) --es="frase da arte em espanhol" --en="phrase in English"
//
// Aceita o permalink (https://www.linkedin.com/feed/update/urn:li:activity:<URN>/),
// o link de compartilhamento (/posts/...-activity-<URN>-xxxx) ou o URN puro.
//
// O que faz, por post:
//  1. Lê o permalink público com User-Agent de navegador e pega og:image (arte) e
//     og:description (texto do post). A LISTA de posts do perfil só existe com login
//     (a página pública devolve 999/authwall), por isso o link/URN precisa ser informado.
//  2. Converte a arte para webp (sharp, qualidade 82) em
//     public/assets/posts/ibson-junior-post-<slug>.webp (slug = início do texto).
//  3. Descarta duplicatas (URN que já está no JSON).
//  4. Prepende em src/data/linkedin-posts.json com alt pt/es/en
//     ("Arte de post de Ibson Junior no LinkedIn: <frase>"). Sem tradução informada,
//     es/en repetem a frase original e o console avisa para revisar.
//  5. Mantém no máximo 8 posts (os mais recentes pelo URN), apaga as imagens dos removidos,
//     atualiza src/data/image-dims.json e roda scripts/gen-sitemap-images.mjs.
// Nunca inventa posts nem reações: só entra o que o LinkedIn devolve no permalink.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const RAIZ = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
const JSON_POSTS = path.join(RAIZ, "src/data/linkedin-posts.json");
const DIMS = path.join(RAIZ, "src/data/image-dims.json");
const DIR = path.join(RAIZ, "public/assets/posts");
const MAX = 8;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const PREFIXO = {
  pt: "Arte de post de Ibson Junior no LinkedIn: ",
  es: "Arte de publicación de Ibson Junior en LinkedIn: ",
  en: "Post artwork by Ibson Junior on LinkedIn: ",
};

const args = process.argv.slice(2);
const opc = Object.fromEntries(args.filter((a) => a.startsWith("--")).map((a) => { const [k, ...v] = a.slice(2).split("="); return [k, v.join("=")]; }));
const entradas = args.filter((a) => !a.startsWith("--"));
if (!entradas.length) {
  console.error("Uso: node scripts/linkedin-add.mjs <url-ou-urn> [...] [--es=\"...\" --en=\"...\"]");
  process.exit(1);
}

const urnDe = (s) => (s.match(/activity[:-](\d{16,20})/) || s.match(/^(\d{16,20})$/) || [])[1];
const dataDe = (urn) => new Date(Number(BigInt(urn) >> 22n));
const decodificar = (s) => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const meta = (html, prop) => {
  const m = html.match(new RegExp(`<meta[^>]+(?:property|name)="${prop}"[^>]+content="([^"]*)"`, "i"))
    || html.match(new RegExp(`<meta[^>]+content="([^"]*)"[^>]+(?:property|name)="${prop}"`, "i"));
  return m ? decodificar(m[1]) : "";
};
const slugDe = (txt) => txt.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter(Boolean).slice(0, 6).join("-").slice(0, 60).replace(/-+$/, "") || "post";
// Primeira frase do post (normalmente é a frase da arte). Sem travessão.
const fraseDe = (txt) => {
  const limpo = txt.replace(/\s+/g, " ").replace(/[\u2013\u2014]/g, ",").trim();
  const f = (limpo.match(/^.{20,220}?[.!?](?=\s|$)/) || [limpo.slice(0, 200)])[0].trim();
  return f.charAt(0).toLowerCase() + f.slice(1);
};
const terminar = (s) => (/[.!?]$/.test(s) ? s : s + ".");

const posts = JSON.parse(fs.readFileSync(JSON_POSTS, "utf8"));
const dims = JSON.parse(fs.readFileSync(DIMS, "utf8"));
fs.mkdirSync(DIR, { recursive: true });
let novos = 0;

for (const entrada of entradas) {
  const urn = urnDe(entrada.trim());
  if (!urn) { console.error(`✗ Não achei o URN em: ${entrada}`); continue; }
  if (posts.some((p) => p.urn === urn)) { console.log(`= ${urn} já está no carrossel, ignorado.`); continue; }
  const permalink = `https://www.linkedin.com/feed/update/urn:li:activity:${urn}/`;
  const r = await fetch(permalink, { headers: { "User-Agent": UA, "Accept-Language": "pt-BR,pt;q=0.9" } });
  if (!r.ok) { console.error(`✗ ${urn}: LinkedIn respondeu ${r.status}. Tente de novo mais tarde.`); continue; }
  const html = await r.text();
  const img = meta(html, "og:image");
  const texto = meta(html, "og:description") || meta(html, "description");
  if (!img || /static\.licdn\.com\/aero|\/sc\/h\//.test(img)) { console.error(`✗ ${urn}: o post não tem arte pública (og:image). Ignorado.`); continue; }
  const bin = Buffer.from(await (await fetch(img, { headers: { "User-Agent": UA } })).arrayBuffer());
  let slug = slugDe(texto), arq = `ibson-junior-post-${slug}.webp`;
  for (let i = 2; fs.existsSync(path.join(DIR, arq)); i++) arq = `ibson-junior-post-${slug}-${i}.webp`;
  const info = await sharp(bin).webp({ quality: 82 }).toFile(path.join(DIR, arq));
  const web = `/assets/posts/${arq}`;
  dims[web] = [info.width, info.height];
  const frase = terminar(fraseDe(texto || "arte publicada no LinkedIn"));
  const so = entradas.length === 1;
  const es = so && opc.es ? terminar(opc.es) : frase;
  const en = so && opc.en ? terminar(opc.en) : frase;
  if (!(so && opc.es && opc.en)) console.warn(`! ${urn}: alt em es/en repete o texto original. Revise e traduza em src/data/linkedin-posts.json.`);
  posts.unshift({ urn, image: web, alt: { pt: PREFIXO.pt + frase, es: PREFIXO.es + es, en: PREFIXO.en + en } });
  novos++;
  console.log(`+ ${urn} (${dataDe(urn).toISOString().slice(0, 10)}) → ${web}  [${info.width}x${info.height}]`);
  console.log(`  alt pt: ${PREFIXO.pt + frase}`);
}

// Mais recente primeiro (o URN é ordenável pelo tempo) e no máximo MAX.
posts.sort((a, b) => (BigInt(b.urn) > BigInt(a.urn) ? 1 : -1));
const fora = posts.splice(MAX);
for (const p of fora) {
  if (posts.some((q) => q.image === p.image)) continue;
  const f = path.join(RAIZ, "public", p.image);
  if (fs.existsSync(f)) fs.unlinkSync(f);
  delete dims[p.image];
  console.log(`- removido o mais antigo: ${p.urn} (${p.image})`);
}

if (novos || fora.length) {
  fs.writeFileSync(JSON_POSTS, JSON.stringify(posts, null, 2) + "\n");
  fs.writeFileSync(DIMS, JSON.stringify(dims, null, 2) + "\n");
  execFileSync(process.execPath, [path.join(RAIZ, "scripts/gen-sitemap-images.mjs")], { cwd: RAIZ, stdio: "inherit" });
  console.log(`\n${novos} novo(s). Confira as artes e os alts, rode npm run build e commite.`);
} else {
  console.log("Nada a mudar.");
}
