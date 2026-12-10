import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHighlighter } from "shiki";
import { variants } from "../src/palette.mjs";
import { buildTheme } from "../src/theme.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const samplesDir = join(here, "samples");
const outDir = join(here, "out");
mkdirSync(outDir, { recursive: true });

const samples = [
  { file: "order-list.component.ts", lang: "typescript", git: "M" },
  { file: "OrderService.cs", lang: "csharp", git: "" },
  { file: "order-list.component.html", lang: "angular-html", git: "U" },
  { file: "order-list.component.scss", lang: "scss", git: "" },
  { file: "reports.sql", lang: "sql", git: "M" },
  { file: "forecast.py", lang: "python", git: "" },
  { file: "appsettings.json", lang: "json", git: "" },
  { file: "pipeline.yml", lang: "yaml", git: "D" },
  { file: "NOTES.md", lang: "markdown", git: "" },
];

const themes = variants.map(({ palette }) => ({ palette, theme: buildTheme(palette) }));
const highlighter = await createHighlighter({
  themes: themes.map((t) => t.theme),
  langs: [...new Set(samples.map((s) => s.lang))],
});

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function renderCode(code, lang, themeName, activeLine) {
  const { tokens } = highlighter.codeToTokens(code.trimEnd(), { lang, theme: themeName });
  return tokens
    .map((line, i) => {
      const spans = line
        .map((t) => {
          const st = [`color:${t.color}`];
          if (t.fontStyle & 1) st.push("font-style:italic");
          if (t.fontStyle & 2) st.push("font-weight:600");
          if (t.fontStyle & 4) st.push("text-decoration:underline");
          if (t.fontStyle & 8) st.push("text-decoration:line-through");
          return `<span style="${st.join(";")}">${esc(t.content)}</span>`;
        })
        .join("");
      const cls = i + 1 === activeLine ? "ln active" : "ln";
      return `<div class="${cls}"><span class="num">${i + 1}</span><span class="code">${spans || " "}</span></div>`;
    })
    .join("");
}

function terminal(p) {
  const a = p.ansi;
  return `<div><span style="color:${a.green}">aarsh</span><span style="color:${a.brightBlack}">@</span><span style="color:${a.blue}">arc</span> <span style="color:${a.yellow}">~/arc-vscode-theme</span> <span style="color:${a.magenta}">(main)</span> $ npm run check</div>
<div><span style="color:${a.cyan}">info</span>  ${p.name}: contrast checks</div>
<div><span style="color:${a.green}">  ✓</span> syntax.keyword  <span style="color:${a.brightBlack}">on editor</span></div>
<div><span style="color:${a.yellow}">  !</span> warning: <span style="color:${a.brightYellow}">1 deprecated scope</span></div>
<div><span style="color:${a.red}">  ✗</span> <span style="color:${a.brightRed}">error example</span>  <span style="color:${a.brightBlue}">src/theme.mjs</span>:<span style="color:${a.brightCyan}">42</span></div>
<div>${["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"].map((k) => `<span class="sw" style="background:${a[k]}"></span>`).join("")}  ${["brightBlack", "brightRed", "brightGreen", "brightYellow", "brightBlue", "brightMagenta", "brightCyan", "brightWhite"].map((k) => `<span class="sw" style="background:${a[k]}"></span>`).join("")}</div>`.replace(/\n/g, "");
}

function css(c) {
  return `
* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: ${c["titleBar.activeBackground"]}; font: 13px/1.4 -apple-system, "Segoe UI", Inter, system-ui, sans-serif; color: ${c.foreground}; }
.win { width: 1280px; border: 1px solid ${c["titleBar.border"]}; overflow: hidden; }
.title { height: 32px; display: flex; align-items: center; justify-content: center; background: ${c["titleBar.activeBackground"]}; color: ${c["titleBar.activeForeground"]}; border-bottom: 1px solid ${c["titleBar.border"]}; font-size: 12px; }
.body { display: flex; height: 760px; }
.act { width: 48px; background: ${c["activityBar.background"]}; border-right: 1px solid ${c["activityBar.border"]}; display: flex; flex-direction: column; align-items: center; padding-top: 8px; gap: 18px; }
.act i { width: 22px; height: 22px; border: 2px solid ${c["activityBar.inactiveForeground"]}; border-radius: 4px; display: block; }
.act i.on { border-color: ${c["activityBar.foreground"]}; box-shadow: -13px 0 0 -10px ${c["activityBar.activeBorder"]}; }
.act .badge { position: relative; }
.act .badge::after { content: "3"; position: absolute; right: -8px; bottom: -6px; background: ${c["activityBarBadge.background"]}; color: ${c["activityBarBadge.foreground"]}; font: 600 9px/14px sans-serif; width: 14px; height: 14px; border-radius: 7px; text-align: center; }
.side { width: 250px; background: ${c["sideBar.background"]}; color: ${c["sideBar.foreground"]}; border-right: 1px solid ${c["sideBar.border"]}; }
.side h3 { font: 600 11px/35px sans-serif; letter-spacing: .04em; padding-left: 20px; color: ${c["sideBarTitle.foreground"]}; }
.side .sec { font: 700 11px/22px sans-serif; padding-left: 8px; background: ${c["sideBarSectionHeader.background"]}; }
.side .f { padding: 0 12px 0 28px; line-height: 22px; display: flex; justify-content: space-between; }
.side .f.sel { background: ${c["list.activeSelectionBackground"]}; outline: 1px solid ${c["list.focusOutline"]}; outline-offset: -1px; }
.side .f.M { color: ${c["gitDecoration.modifiedResourceForeground"]}; }
.side .f.U { color: ${c["gitDecoration.untrackedResourceForeground"]}; }
.side .f.D { color: ${c["gitDecoration.deletedResourceForeground"]}; text-decoration: line-through; }
.side .f.I { color: ${c["gitDecoration.ignoredResourceForeground"]}; }
.main { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.tabs { display: flex; height: 35px; background: ${c["editorGroupHeader.tabsBackground"]}; border-bottom: 1px solid ${c["editorGroupHeader.tabsBorder"]}; }
.tab { padding: 0 16px; line-height: 35px; background: ${c["tab.inactiveBackground"]}; color: ${c["tab.inactiveForeground"]}; border-right: 1px solid ${c["tab.border"]}; }
.tab.on { background: ${c["tab.activeBackground"]}; color: ${c["tab.activeForeground"]}; box-shadow: inset 0 1px 0 ${c["tab.activeBorderTop"]}; margin-bottom: -1px; }
.crumbs { height: 22px; line-height: 22px; padding-left: 16px; background: ${c["editor.background"]}; color: ${c["breadcrumb.foreground"]}; font-size: 12px; }
.editor { flex: 1; background: ${c["editor.background"]}; color: ${c["editor.foreground"]}; font: 13.5px/20px "JetBrains Mono", "Cascadia Code", Menlo, Consolas, monospace; overflow: hidden; position: relative; }
.ln { display: flex; white-space: pre; }
.ln.active { background: ${c["editor.lineHighlightBackground"]}; }
.num { width: 56px; text-align: right; padding-right: 22px; color: ${c["editorLineNumber.foreground"]}; flex: none; }
.ln.active .num { color: ${c["editorLineNumber.activeForeground"]}; }
.ln.active .code::after { content: ""; display: inline-block; width: 2px; height: 18px; vertical-align: -4px; background: ${c["editorCursor.foreground"]}; margin-left: 1px; }
.sel { background: ${c["editor.selectionBackground"]}; }
.panel { height: 190px; overflow: hidden; background: ${c["panel.background"]}; border-top: 1px solid ${c["panel.border"]}; }
.ptabs { display: flex; gap: 22px; padding: 0 20px; height: 35px; align-items: center; font-size: 11px; letter-spacing: .04em; }
.ptabs span { color: ${c["panelTitle.inactiveForeground"]}; }
.ptabs span.on { color: ${c["panelTitle.activeForeground"]}; border-bottom: 1px solid ${c["panelTitle.activeBorder"]}; padding-bottom: 4px; }
.term { padding: 4px 20px; background: ${c["terminal.background"]}; color: ${c["terminal.foreground"]}; font: 13px/19px "JetBrains Mono", Menlo, Consolas, monospace; white-space: pre; }
.sw { display: inline-block; width: 18px; height: 12px; margin-right: 3px; vertical-align: middle; }
.status { height: 22px; display: flex; justify-content: space-between; padding: 0 10px; background: ${c["statusBar.background"]}; color: ${c["statusBar.foreground"]}; font-size: 12px; line-height: 22px; }
.status .remote { background: ${c["statusBarItem.remoteBackground"]}; color: ${c["statusBarItem.remoteForeground"]}; padding: 0 10px; margin-left: -10px; margin-right: 10px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: ${c["editorGroup.border"]}; width: 1600px; }
.cell { background: ${c["editor.background"]}; }
.cell .tab { display: block; }
.cell .editor { padding: 8px 0 14px; }
`;
}

function workbench(p, theme, sample) {
  const c = theme.colors;
  const code = readFileSync(join(samplesDir, sample.file), "utf8");
  const files = samples
    .map((s) => `<div class="f ${s.git}${s.file === sample.file ? " sel" : ""}"><span>${s.file}</span><span>${s.git}</span></div>`)
    .join("");
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css(c)}</style></head><body>
<div class="win">
  <div class="title">${sample.file} — arc-vscode-theme</div>
  <div class="body">
    <div class="act"><i class="on"></i><i></i><i class="badge"></i><i></i></div>
    <div class="side"><h3>EXPLORER</h3><div class="sec">⌄ ARC-VSCODE-THEME</div>${files}<div class="f I"><span>node_modules</span><span></span></div></div>
    <div class="main">
      <div class="tabs"><div class="tab on">${sample.file}</div><div class="tab">OrderService.cs</div><div class="tab">reports.sql</div></div>
      <div class="crumbs">src › app › orders › ${sample.file}</div>
      <div class="editor">${renderCode(code, sample.lang, p.name, 24)}</div>
      <div class="panel"><div class="ptabs"><span>PROBLEMS</span><span>OUTPUT</span><span class="on">TERMINAL</span></div><div class="term">${terminal(p)}</div></div>
    </div>
  </div>
  <div class="status"><div><span class="remote">⇄ WSL</span>⎇ main  ⊗ 0  ⚠ 1</div><div>Ln 24, Col 18   Spaces: 2   UTF-8   TypeScript   ${p.name}</div></div>
</div></body></html>`;
}

function gallery(p, theme) {
  const c = theme.colors;
  const cells = samples
    .map((s) => {
      const code = readFileSync(join(samplesDir, s.file), "utf8");
      return `<div class="cell"><div class="tab on">${s.file}</div><div class="editor">${renderCode(code, s.lang, p.name, -1)}</div></div>`;
    })
    .join("");
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css(c)}</style></head><body><div class="grid">${cells}</div></body></html>`;
}

function collection() {
  const code = readFileSync(join(samplesDir, "order-list.component.ts"), "utf8").split("\n").slice(10, 31).join("\n");
  const cells = themes
    .map(({ palette: p, theme }) => {
      const c = theme.colors;
      const vars = `--bg:${c["editor.background"]};--fg:${c["editor.foreground"]};--ln:${c["editorLineNumber.foreground"]};--lna:${c["editorLineNumber.activeForeground"]};--hl:${c["editor.lineHighlightBackground"]};--cur:${c["editorCursor.foreground"]}`;
      return `<div class="cell" style="${vars};background:var(--bg);border-radius:10px;overflow:hidden;border:1px solid ${c["editorGroup.border"]}">
<div style="display:flex;justify-content:space-between;padding:0 14px;line-height:30px;font:600 12px Inter,system-ui,sans-serif;background:${c["statusBar.background"]};color:${c["statusBar.foreground"]}"><span>${p.name}</span><span>${p.type}</span></div>
<div class="editor" style="padding:8px 0 10px;font-size:12px;line-height:18px">${renderCode(code, "typescript", p.name, 14)}</div></div>`;
    })
    .join("");
  const style = `*{box-sizing:border-box;margin:0;padding:0} body{background:#F2EBDD}
.col{display:grid;grid-template-columns:repeat(2,1fr);gap:18px;padding:22px;width:1500px;background:#F2EBDD}
.cell .editor{background:var(--bg);color:var(--fg);font-family:"JetBrains Mono","Cascadia Code",Menlo,Consolas,monospace}
.ln{display:flex;white-space:pre} .ln.active{background:var(--hl)}
.num{width:40px;padding-right:14px;text-align:right;color:var(--ln);flex:none} .ln.active .num{color:var(--lna)}
.ln.active .code::after{content:"";display:inline-block;width:2px;height:16px;vertical-align:-3px;background:var(--cur);margin-left:1px}`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${style}</style></head><body><div class="col">${cells}</div></body></html>`;
}

const written = [];
themes.forEach(({ palette, theme }, i) => {
  const slug = palette.name.toLowerCase().replace(/\s+/g, "-");
  const wb = join(outDir, `${slug}-workbench.html`);
  writeFileSync(wb, workbench(palette, theme, samples[0]));
  written.push(wb);
  if (i < 2) {
    const gl = join(outDir, `${slug}-gallery.html`);
    writeFileSync(gl, gallery(palette, theme));
    written.push(gl);
  }
});
const col = join(outDir, "arc-collection.html");
writeFileSync(col, collection());
written.push(col);
console.log(written.join("\n"));
