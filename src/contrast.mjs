const channel = (v) => {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

const parse = (hex) => {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};

const blend = (fgHex, bgHex) => {
  const h = fgHex.replace("#", "");
  if (h.length !== 8) return fgHex;
  const alpha = parseInt(h.slice(6, 8), 16) / 255;
  const f = parse(fgHex);
  const b = parse(bgHex);
  return "#" + f.map((v, i) => Math.round(v * alpha + b[i] * (1 - alpha)).toString(16).padStart(2, "0")).join("");
};

export const luminance = (hex) => {
  const [r, g, b] = parse(hex).map(channel);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const ratio = (fg, bg) => {
  const solidBg = bg.replace("#", "").length === 8 ? bg.slice(0, 7) : bg;
  const l1 = luminance(blend(fg, solidBg));
  const l2 = luminance(solidBg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
};

export function checkTheme(theme, p) {
  const c = theme.colors;
  const results = [];
  const add = (label, fg, bg, min) => results.push({ label, fg, bg, min, ratio: ratio(fg, bg) });

  const syntaxBgs = [
    ["editor", p.bg],
    ["current line", p.lineHighlight],
  ];
  for (const [role, fg] of Object.entries(p.syntax)) {
    for (const [bgName, bg] of syntaxBgs) add(`syntax.${role} on ${bgName}`, fg, bg, 4.5);
  }

  for (const [role, fg] of Object.entries(p.status)) add(`status.${role} on sidebar`, fg, p.panel, 3);

  const ui = [
    ["editor text", c["editor.foreground"], c["editor.background"], 4.5],
    ["active line number", c["editorLineNumber.activeForeground"], c["editor.background"], 4.5],
    ["line numbers", c["editorLineNumber.foreground"], c["editor.background"], 3],
    ["sidebar text", c["sideBar.foreground"], c["sideBar.background"], 4.5],
    ["sidebar title", c["sideBarTitle.foreground"], c["sideBar.background"], 4.5],
    ["active tab", c["tab.activeForeground"], c["tab.activeBackground"], 4.5],
    ["inactive tab", c["tab.inactiveForeground"], c["tab.inactiveBackground"], 4.5],
    ["status bar", c["statusBar.foreground"], c["statusBar.background"], 4.5],
    ["button", c["button.foreground"], c["button.background"], 4.5],
    ["badge", c["badge.foreground"], c["badge.background"], 4.5],
    ["panel title", c["panelTitle.activeForeground"], c["panel.background"], 4.5],
    ["terminal text", c["terminal.foreground"], c["terminal.background"], 4.5],
    ["breadcrumb", c["breadcrumb.foreground"], c["editor.background"], 4.5],
    ["description text", c["descriptionForeground"], c["sideBar.background"], 4.5],
    ["input placeholder", c["input.placeholderForeground"], c["input.background"], 3],
    ["inlay hint", c["editorInlayHint.foreground"], c["editor.background"], 4.5],
    ["list match highlight", c["list.highlightForeground"], c["sideBar.background"], 3],
    ["selected text", c["editor.foreground"], blend(c["editor.selectionBackground"], c["editor.background"]), 4.5],
    ["find match text", c["editor.foreground"], blend(c["editor.findMatchBackground"], c["editor.background"]), 4.5],
  ];
  for (const [label, fg, bg, min] of ui) add(`ui.${label}`, fg, bg, min);

  const ansiSkip = new Set(p.type === "light" ? ["white", "brightWhite"] : ["black"]);
  for (const [role, fg] of Object.entries(p.ansi)) {
    if (ansiSkip.has(role)) continue;
    add(`ansi.${role} on terminal`, fg, c["terminal.background"], 3);
  }

  return results;
}
