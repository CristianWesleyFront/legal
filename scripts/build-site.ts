import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "1-brasil-somente");
const out = join(root, "_site");

const pages = [
  ["politica-privacidade.md", "politica-privacidade", "Política de Privacidade"],
  ["termos-de-uso.md", "termos-de-uso", "Termos de Uso"],
  ["historico.md", "historico", "Histórico"],
] as const;

function repoBasePath(): string {
  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const name = repo.split("/")[1] ?? "legal";
  if (!name || name.endsWith(".github.io")) return "";
  return `/${name}`;
}

function rewriteLinks(html: string, base: string): string {
  return html
    .replaceAll('href="URL"', `href="${base}/politica-privacidade/"`)
    .replace(/href="[^"]*politica-privacidade\.md"/g, `href="${base}/politica-privacidade/"`)
    .replace(/href="[^"]*termos-de-uso\.md"/g, `href="${base}/termos-de-uso/"`)
    .replace(/href="[^"]*historico\.md"/g, `href="${base}/historico/"`);
}

function navClass(slug: string, current: string): string {
  return slug === current ? ' class="is-active"' : "";
}

function pageShell(title: string, body: string, base: string, current: string): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="index,follow">
  <title>${title} — Documentos legais</title>
  <link rel="stylesheet" href="${base}/assets/style.css">
</head>
<body>
  <header class="site-header">
    <a class="brand" href="${base}/">Documentos legais</a>
    <nav>
      <a href="${base}/politica-privacidade/"${navClass("politica-privacidade", current)}>Política de Privacidade</a>
      <a href="${base}/termos-de-uso/"${navClass("termos-de-uso", current)}>Termos de Uso</a>
      <a href="${base}/historico/"${navClass("historico", current)}>Histórico</a>
    </nav>
  </header>
  <main class="doc">
    ${body}
  </main>
  <footer class="site-footer">
    <p>Cristian Wesley Correia de Oliveira — pessoa física, desenvolvedor autônomo.</p>
    <p>Contato: <a href="mailto:suportccapps@gmail.com">suportccapps@gmail.com</a></p>
    <p>Operação exclusiva no Brasil. Este site não publica CPF, telefone nem endereço de rua.</p>
  </footer>
</body>
</html>
`;
}

function indexHtml(base: string): string {
  const body = `
    <h1>Documentos legais</h1>
    <p>Política de Privacidade e Termos de Uso dos aplicativos publicados na Google Play por Cristian Wesley Correia de Oliveira. Versão para operação exclusiva no Brasil.</p>
    <ul class="cards">
      <li><a href="${base}/politica-privacidade/"><strong>Política de Privacidade</strong><span>Quais dados existem, bases legais LGPD e como exercer seus direitos.</span></a></li>
      <li><a href="${base}/termos-de-uso/"><strong>Termos de Uso</strong><span>Licença, assinaturas, premium vitalício e direito de arrependimento.</span></a></li>
      <li><a href="${base}/historico/"><strong>Histórico</strong><span>O que mudou em cada versão publicada.</span></a></li>
    </ul>
  `;
  return pageShell("Documentos legais", body, base, "index");
}

function css(): string {
  return `:root {
  --bg: #f6f3ee;
  --ink: #1c1916;
  --muted: #5c564e;
  --line: #ddd6cc;
  --accent: #1f4d3a;
  --card: #fffdf8;
}
* { box-sizing: border-box; }
html { color-scheme: light; }
body {
  margin: 0;
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  background: var(--bg);
  color: var(--ink);
  line-height: 1.55;
}
.site-header, .site-footer, .doc { width: min(760px, calc(100% - 32px)); margin: 0 auto; }
.site-header {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
  justify-content: space-between;
  align-items: baseline;
  padding: 28px 0 18px;
  border-bottom: 1px solid var(--line);
}
.brand { font-weight: 700; color: var(--ink); text-decoration: none; }
nav { display: flex; flex-wrap: wrap; gap: 8px 16px; }
nav a { color: var(--muted); text-decoration: none; font-size: 0.95rem; }
nav a.is-active, nav a:hover { color: var(--accent); }
.doc { padding: 28px 0 64px; }
.doc h1 { font-size: 2rem; line-height: 1.2; margin: 0 0 16px; }
.doc h2 { margin-top: 2rem; }
.doc a { color: var(--accent); }
.doc table { width: 100%; border-collapse: collapse; font-size: 0.92rem; }
.doc th, .doc td { border: 1px solid var(--line); padding: 8px 10px; text-align: left; vertical-align: top; }
.doc blockquote { margin: 1rem 0; padding: 8px 16px; border-left: 3px solid var(--accent); background: var(--card); }
.cards { list-style: none; padding: 0; display: grid; gap: 12px; }
.cards a {
  display: block;
  background: var(--card);
  border: 1px solid var(--line);
  padding: 16px 18px;
  text-decoration: none;
  color: inherit;
}
.cards a span { display: block; color: var(--muted); margin-top: 4px; }
.site-footer {
  padding: 20px 0 40px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 0.92rem;
}
.site-footer a { color: var(--accent); }
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #161412;
    --ink: #f3eee6;
    --muted: #b7b0a6;
    --line: #3a342c;
    --accent: #8fceaf;
    --card: #1f1b17;
  }
}
`;
}

function writePage(dir: string, html: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html, "utf8");
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const base = repoBasePath();

writeFileSync(join(out, "index.html"), indexHtml(base), "utf8");
for (const [filename, slug, title] of pages) {
  const html = rewriteLinks(await marked.parse(readFileSync(join(src, filename), "utf8")), base);
  writePage(join(out, slug), pageShell(title, html, base, slug));
}

mkdirSync(join(out, "assets"));
writeFileSync(join(out, "assets", "style.css"), css(), "utf8");
writeFileSync(join(out, ".nojekyll"), "", "utf8");
console.log(`Site gerado em ${out} (base=${base || "/"})`);
