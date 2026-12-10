import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { variants, mix } from "../src/palette.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "out");

const LIGHT_ID = "{de3dbbcd-f642-433c-8353-8f1df4370aba}";
const DARK_ID = "{1ded0138-47ce-435e-84ef-9ec1f439b749}";

const ids = {
  "ARC Light": "{00c84e58-86d3-421f-97dd-a1a0fb754377}",
  "ARC Dark": "{1c9e643e-2cab-4dbd-ab92-521be52fb3fa}",
  "ARC Paper": "{1b9ffb00-f07f-4e3e-9001-deb75a21ff82}",
  "ARC Glacier": "{70789cee-4056-4a2d-8178-46f9de88a377}",
  "ARC Lilac": "{86f7347c-9516-4302-bf6d-03ec84bb21b7}",
  "ARC Ember": "{c664b645-295d-495c-85cd-53f56ce157b2}",
  "ARC Dusk": "{79c25820-2615-4707-9390-d44a2f100930}",
  "ARC Tide": "{9c4288e7-8351-4fc8-95fa-3bdf8933cbaf}",
  "ARC Ink": "{aef1edab-72d5-471b-88f1-a079a3e5edca}",
  "ARC Graphite": "{1ac19548-56b6-4c5e-ab86-00f005e5605d}",
};

const categories = {
  Shell: "{73708ded-2d56-4aad-b8eb-73b20d3f4bff}",
  ShellInternal: "{5af241b7-5627-4d12-bfb1-2b67d11127d7}",
  Environment: "{624ed9c3-bdfd-41fa-96c3-7c824ea32e3d}",
  TreeView: "{92ecf08e-8b13-4cf4-99e9-ae2692382185}",
  SearchControl: "{f1095fad-881f-45f1-8580-589e10325eb8}",
  Header: "{4997f547-1379-456e-b985-2f413cdfa536}",
  "Text Editor Text Manager Items": "{58e96763-1d3b-4e05-b6ba-ff7115fd0b7b}",
  "Text Editor Language Service Items": "{e0187991-b458-4f7e-8ca9-42c9a573b56c}",
  "Text Editor MEF Items": "{75a05685-00a8-4ded-bae5-e7a50bfa929a}",
};

const flatten = (base, color) =>
  color.length === 9 ? mix(base, color.slice(0, 7), parseInt(color.slice(7), 16) / 255) : color;
const alpha = (color, a) => color.slice(0, 7) + a;

export function colors(p) {
  const dark = p.type === "dark";
  const s = p.syntax;
  const lift = (t) => mix(p.bg, "#FFFFFF", t);
  const sink = (t) => mix(p.bg, "#000000", t);
  const selection = flatten(p.bg, p.selection);
  const selectionInactive = flatten(p.bg, p.selectionInactive);
  const findMatch = flatten(p.bg, p.findMatch);
  const findMatchOther = flatten(p.bg, p.findMatchOther);
  const chrome = p.panel;
  const hover = p.panelAlt;

  const shell = {
    AccentFillDefault: p.accent,
    AccentFillSecondary: alpha(p.accent, "E5"),
    AccentFillTertiary: alpha(p.accent, "CC"),
    AccentFillAlt: p.accentStrong,
    AccentFillSenary: alpha(p.accent, "1F"),
    AccentTextFillPrimary: p.accentStrong,
    AccentTextFillSecondary: p.accentStrong,
    AccentTextFillTertiary: p.accent,
    AccentFillSelectedTextBackground: selection,
    AccentFillSelectedTextBackgroundSubtle: selectionInactive,
    TextFillPrimary: p.fg,
    TextFillSecondary: p.fgMuted,
    TextFillTertiary: p.fgFaint,
    TextFillDisabled: alpha(p.fg, "5C"),
    TextOnAccentFillPrimary: p.accentFg,
    TextOnAccentFillSecondary: alpha(p.accentFg, "B2"),
    TextOnAccentFillSelectedText: p.fg,
    HyperlinkFillPrimary: s.link,
    HyperlinkFillSecondary: s.link,
    HyperlinkFillTertiary: s.link,
    SolidBackgroundFillBase: chrome,
    SolidBackgroundFillBaseAlt: dark ? sink(0.35) : p.border,
    SolidBackgroundFillSecondary: dark ? p.bg : p.bgAlt,
    SolidBackgroundFillTertiary: dark ? hover : lift(0.25),
    SolidBackgroundFillQuaternary: dark ? mix(p.bg, p.fg, 0.11) : lift(0.4),
    SolidBackgroundFillQuinary: dark ? mix(p.bg, p.fg, 0.14) : lift(0.33),
    SolidBackgroundFillSenary: dark ? mix(p.bg, p.fg, 0.16) : lift(0.45),
    SurfaceBackgroundFillDefault: dark ? hover : lift(0.25),
    CardStrokeDefaultSolid: p.border,
    SurfaceStrokeDefault: p.border,
    DividerStrokeDefault: alpha(p.border, "FF"),
    SystemFillCritical: p.status.error,
    SystemFillCaution: p.status.warning,
    SystemFillSuccess: p.status.added,
    SystemFillAttention: p.status.info,
  };

  const shellInternal = {
    EnvironmentBackground: chrome,
    EnvironmentBody: chrome,
    EnvironmentBodyText: p.fg,
    EnvironmentBorder: p.accent,
    EnvironmentBorderInactive: p.border,
    EnvironmentHeader: chrome,
    EnvironmentHeaderInactive: chrome,
    EnvironmentTab: chrome,
    EnvironmentTabInactive: chrome,
    EnvironmentLogo: p.accent,
    EnvironmentIndicator: p.border,
    StatusBarBackgroundFillRest: p.accent,
    StatusBarTextFillRest: p.accentFg,
    StatusBarTextFillDisabled: alpha(p.accentFg, "90"),
    StatusBarControlFillSecondary: alpha(p.accentFg, "20"),
    StatusBarBackgroundFillBuilding: p.accentStrong,
    StatusBarTextFillBuilding: p.accentFg,
    StatusBarBackgroundFillSolutionLoading: p.accentStrong,
    StatusBarTextFillSolutionLoading: p.accentFg,
  };

  const environment = {
    EnvironmentBackground: chrome,
    EnvironmentBackgroundGradientBegin: chrome,
    EnvironmentBackgroundGradientMiddle1: chrome,
    EnvironmentBackgroundGradientMiddle2: chrome,
    EnvironmentBackgroundGradientEnd: chrome,
    CommandBarGradientBegin: chrome,
    CommandBarGradientMiddle: chrome,
    CommandBarGradientEnd: chrome,
    CommandBarToolBarBorder: chrome,
    CommandBarTextActive: p.fg,
    CommandBarTextInactive: p.fgFaint,
    CommandBarTextHover: p.fg,
    CommandBarTextSelected: p.fg,
    CommandBarMenuBackgroundGradientBegin: p.bgAlt,
    CommandBarMenuBackgroundGradientEnd: p.bgAlt,
    CommandBarMenuIconBackground: p.bgAlt,
    CommandBarMenuBorder: p.border,
    CommandBarMenuSeparator: p.border,
    CommandBarMenuSubmenuGlyph: p.fgMuted,
    CommandBarMenuItemMouseOver: hover,
    CommandBarMenuItemMouseOverBorder: hover,
    CommandBarMouseOverBackgroundBegin: hover,
    CommandBarMouseOverBackgroundMiddle1: hover,
    CommandBarMouseOverBackgroundMiddle2: hover,
    CommandBarMouseOverBackgroundEnd: hover,
    CommandBarSelected: hover,
    CommandBarSelectedBorder: hover,
    CommandBarHoverOverSelected: hover,
    MainWindowActiveDefaultBorder: p.border,
    MainWindowInactiveBorder: p.border,
    TitleBarActive: chrome,
    TitleBarActiveGradientBegin: chrome,
    TitleBarActiveGradientMiddle1: chrome,
    TitleBarActiveGradientMiddle2: chrome,
    TitleBarActiveGradientEnd: chrome,
    TitleBarActiveText: p.fg,
    TitleBarActiveBorder: p.border,
    TitleBarInactive: chrome,
    TitleBarInactiveGradientBegin: chrome,
    TitleBarInactiveGradientEnd: chrome,
    TitleBarInactiveText: p.fgMuted,
    ToolWindowBackground: p.bgAlt,
    ToolWindowText: p.fg,
    ToolWindowBorder: p.border,
    ToolWindowContentGrid: p.border,
    ToolWindowTabSelectedTab: p.bgAlt,
    ToolWindowTabSelectedBorder: p.bgAlt,
    ToolWindowTabSelectedText: p.fg,
    ToolWindowTabSelectedActiveText: p.fg,
    ToolWindowTabText: p.fgMuted,
    ToolWindowTabGradientBegin: chrome,
    ToolWindowTabGradientEnd: chrome,
    ToolWindowTabBorder: chrome,
    ToolWindowTabMouseOverBackgroundBegin: hover,
    ToolWindowTabMouseOverBackgroundEnd: hover,
    ToolWindowTabMouseOverText: p.fg,
    FileTabChannelBackground: chrome,
    FileTabBackground: chrome,
    FileTabSelectedBackground: p.bg,
    FileTabSelectedGradientTop: p.bg,
    FileTabSelectedGradientBottom: p.bg,
    FileTabSelectedBorder: p.accent,
    FileTabSelectedText: p.fg,
    FileTabLastActiveGradientTop: p.bg,
    FileTabLastActiveGradientBottom: p.bg,
    FileTabLastActiveText: p.fgMuted,
    FileTabLastActiveDocumentBorderBackground: p.bg,
    FileTabLastActiveDocumentBorderEdge: p.border,
    FileTabInactiveGradientTop: chrome,
    FileTabInactiveGradientBottom: chrome,
    FileTabInactiveText: p.fgMuted,
    FileTabHotGradientTop: hover,
    FileTabHotGradientBottom: hover,
    FileTabHotBorder: hover,
    FileTabHotText: p.fg,
    FileTabDocumentBorderBackground: p.bg,
    FileTabDocumentBorderHighlight: p.accent,
    FileTabDocumentBorderShadow: p.border,
    FileTabInactiveDocumentBorderBackground: p.bg,
    FileTabInactiveDocumentBorderEdge: p.border,
    FileTabProvisionalSelectedActive: p.bg,
    FileTabProvisionalSelectedActiveForeground: p.fg,
    FileTabProvisionalSelectedInactive: p.bg,
    FileTabProvisionalInactive: chrome,
    FileTabProvisionalInactiveForeground: p.fgMuted,
    FileTabProvisionalHover: hover,
    StatusBarDefault: p.accent,
    StatusBarText: p.accentFg,
    StatusBarBuilding: p.accentStrong,
    StatusBarNoSolution: p.accent,
    ScrollBarBackground: p.bg,
    ScrollBarArrowBackground: p.bg,
    ScrollBarArrowGlyph: p.fgFaint,
    ScrollBarArrowGlyphMouseOver: p.fgMuted,
    ScrollBarThumbBackground: p.border,
    ScrollBarThumbMouseOverBackground: p.fgFaint,
    ScrollBarThumbPressedBackground: p.fgMuted,
    ScrollBarThumbGlyph: p.border,
    PanelTitleBar: chrome,
    PanelTitleBarText: p.fgMuted,
    PanelText: p.fg,
    PanelHyperlink: s.link,
    PanelBorder: p.border,
    AutoHideTabBackgroundBegin: chrome,
    AutoHideTabBackgroundEnd: chrome,
    AutoHideTabText: p.fgMuted,
    AutoHideTabBorder: p.border,
    AutoHideTabMouseOverBackgroundBegin: hover,
    AutoHideTabMouseOverText: p.fg,
    ComboBoxBackground: p.bg,
    ComboBoxText: p.fg,
    ComboBoxBorder: p.border,
    ComboBoxGlyph: p.fgMuted,
    ComboBoxPopupBackgroundBegin: p.bgAlt,
    ComboBoxPopupBackgroundEnd: p.bgAlt,
    ComboBoxPopupBorder: p.border,
    ComboBoxItemMouseOverBackground: hover,
    ComboBoxItemMouseOverText: p.fg,
    DropDownBackground: p.bg,
    DropDownText: p.fg,
    DropDownBorder: p.border,
    DropDownGlyph: p.fgMuted,
    DropDownPopupBackgroundBegin: p.bgAlt,
    DropDownPopupBackgroundEnd: p.bgAlt,
    DropDownPopupBorder: p.border,
  };

  const treeView = {
    Background: { bg: p.bgAlt, fg: p.fg },
    SelectedItemActive: { bg: selection, fg: p.fg },
    SelectedItemInactive: { bg: hover, fg: p.fg },
    FocusVisualBorder: { bg: p.accent },
  };

  const searchControl = {
    Unfocused: p.bg,
    UnfocusedBorder: p.border,
    UnfocusedText: p.fg,
    UnfocusedWatermarkText: p.fgFaint,
    MouseOverBackground: p.bg,
    MouseOverBorder: p.fgFaint,
    FocusedBackground: p.bg,
    FocusedBorder: p.accent,
    FocusedBackgroundText: p.fg,
  };

  const header = {
    Default: { bg: chrome, fg: p.fgMuted },
    MouseOver: { bg: hover, fg: p.fg },
    SeparatorLine: { bg: p.border },
  };

  const textManager = {
    "Plain Text": { bg: p.bg, fg: p.fg },
    "Selected Text": { bg: selection },
    "Inactive Selected Text": { bg: selectionInactive },
    "Visible Whitespace": { fg: p.border },
  };

  const languageService = {
    Text: { fg: p.fg },
    Identifier: { fg: s.variable },
    Keyword: { fg: s.keyword },
    Comment: { fg: s.comment },
    String: { fg: s.string },
    Number: { fg: s.number },
    Function: { fg: s.func },
    Error: { fg: s.invalid },
    "XML Name": { fg: s.tag },
    "XML Attribute": { fg: s.attribute },
    "XML Attribute Value": { fg: s.string },
    "XML Attribute Quotes": { fg: s.string },
    "XML Delimiter": { fg: s.punctuation },
    "XML Comment": { fg: s.comment },
    "XML Text": { fg: p.fg },
    "XML Keyword": { fg: s.keyword },
    "XML CData Section": { fg: s.string },
    "XML Processing Instruction": { fg: s.decorator },
    "XAML Name": { fg: s.tag },
    "XAML Attribute": { fg: s.attribute },
    "XAML Attribute Value": { fg: s.string },
    "XAML Attribute Quotes": { fg: s.string },
    "XAML Delimiter": { fg: s.punctuation },
    "XAML Comment": { fg: s.comment },
    "XAML Text": { fg: p.fg },
    "XAML Keyword": { fg: s.keyword },
    "XAML Markup Extension Class": { fg: s.type },
    "XAML Markup Extension Parameter Name": { fg: s.property },
    "XAML Markup Extension Parameter Value": { fg: s.string },
    "SQL String": { fg: s.string },
    "SQL Operator": { fg: s.operator },
    "SQL System Function": { fg: s.func },
    "SQL Stored Procedure": { fg: s.func },
    "SQL System Table": { fg: s.type },
  };

  const mef = {
    "Line Number": { bg: p.bg, fg: p.fgFaint },
    "Selected Text": { bg: selection },
    "Inactive Selected Text": { bg: selectionInactive },
    CurrentLineActiveFormat: { bg: p.lineHighlight, fg: p.border },
    CurrentLineInactiveFormat: { bg: p.lineHighlight, fg: p.border },
    "Caret (Primary)": { fg: p.cursor },
    "Caret (Secondary)": { fg: p.accentStrong },
    "brace matching": { bg: findMatchOther },
    "MarkerFormatDefinition/HighlightedReference": { bg: findMatchOther },
    "MarkerFormatDefinition/HighlightedDefinition": { bg: findMatchOther },
    "MarkerFormatDefinition/HighlightedWrittenReference": { bg: findMatchOther },
    "MarkerFormatDefinition/FindHighlight": { bg: findMatch },
    "outlining.verticalrule": { fg: p.border },
    "outlining.square": { bg: p.bg, fg: p.fgFaint },
    "outlining.collapsehintadornment": { bg: p.bgAlt, fg: p.fgFaint },
    Keyword: { fg: s.keyword },
    "keyword - control": { fg: s.keyword },
    Comment: { fg: s.comment },
    String: { fg: s.string },
    "string - verbatim": { fg: s.string },
    "string - escape character": { fg: s.escape },
    Number: { fg: s.number },
    Operator: { fg: s.operator },
    "operator - overloaded": { fg: s.func },
    punctuation: { fg: s.punctuation },
    Identifier: { fg: s.variable },
    "Preprocessor Keyword": { fg: s.decorator },
    "preprocessor text": { fg: p.fg },
    "class name": { fg: s.type },
    "record class name": { fg: s.type },
    "struct name": { fg: s.type },
    "record struct name": { fg: s.type },
    "interface name": { fg: s.type },
    "enum name": { fg: s.type },
    "delegate name": { fg: s.type },
    "module name": { fg: s.type },
    "type parameter name": { fg: s.type },
    "namespace name": { fg: s.namespace },
    "method name": { fg: s.func },
    "extension method name": { fg: s.func },
    "property name": { fg: s.property },
    "field name": { fg: s.property },
    "event name": { fg: s.property },
    "constant name": { fg: s.constant },
    "enum member name": { fg: s.constant },
    "local name": { fg: s.variable },
    "parameter name": { fg: s.parameter },
    "label name": { fg: s.decorator },
    "xml doc comment - text": { fg: s.comment },
    "xml doc comment - delimiter": { fg: p.fgFaint },
    "xml doc comment - name": { fg: p.fgFaint },
    "xml doc comment - attribute name": { fg: p.fgFaint },
    "xml doc comment - attribute value": { fg: s.comment },
    "xml doc comment - attribute quotes": { fg: p.fgFaint },
    "xml doc comment - cdata section": { fg: s.comment },
    "xml doc comment - entity reference": { fg: s.comment },
    "xml doc comment - processing instruction": { fg: p.fgFaint },
    "xml doc comment - comment": { fg: s.comment },
    "HTML Element Name": { fg: s.tag },
    "HTML Attribute Name": { fg: s.attribute },
    "HTML Attribute Value": { fg: s.string },
    "HTML Tag Delimiter": { fg: s.punctuation },
    "HTML Comment": { fg: s.comment },
    "HTML Operator": { fg: s.operator },
    "HTML Entity": { fg: s.escape },
    "CSS Selector": { fg: s.tag },
    "CSS Property Name": { fg: s.property },
    "CSS Property Value": { fg: s.string },
    "CSS Keyword": { fg: s.keyword },
    "CSS Comment": { fg: s.comment },
  };

  const bgOnly = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { bg: v }]));
  return {
    Shell: bgOnly(shell),
    ShellInternal: bgOnly(shellInternal),
    Environment: bgOnly(environment),
    TreeView: treeView,
    SearchControl: bgOnly(searchControl),
    Header: header,
    "Text Editor Text Manager Items": textManager,
    "Text Editor Language Service Items": languageService,
    "Text Editor MEF Items": mef,
  };
}

function guidBytes(guid) {
  const h = guid.replace(/[{}-]/g, "");
  const b = Buffer.from(h, "hex");
  return Buffer.concat([
    Buffer.from(b.subarray(0, 4)).reverse(),
    Buffer.from(b.subarray(4, 6)).reverse(),
    Buffer.from(b.subarray(6, 8)).reverse(),
    b.subarray(8, 16),
  ]);
}

function rawColor(color) {
  const hex = color.replace("#", "");
  if (!/^[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/.test(hex)) throw new Error(`Bad colour ${color}`);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) : 255;
  return Buffer.from([r, g, b, a]);
}

function int32(n) {
  const b = Buffer.alloc(4);
  b.writeInt32LE(n);
  return b;
}

function colorRecord(name, { bg, fg }) {
  const nameBytes = Buffer.from(name, "utf8");
  const part = (c) => (c ? Buffer.concat([Buffer.from([1]), rawColor(c)]) : Buffer.from([0]));
  return Buffer.concat([int32(nameBytes.length), nameBytes, part(bg), part(fg)]);
}

function categoryData(guid, entries) {
  const records = Object.entries(entries).map(([name, value]) => colorRecord(name, value));
  const body = Buffer.concat([int32(1), guidBytes(guid), int32(records.length), ...records]);
  return Buffer.concat([int32(body.length + 8), int32(11), body]);
}

export function pkgdef(p) {
  const id = ids[p.name];
  if (!id) throw new Error(`No GUID for ${p.name}`);
  const lines = [
    `[$RootKey$\\Themes\\${id}]`,
    `@="${p.name}"`,
    `"Name"="${p.name}"`,
    `"FallbackId"="${p.type === "dark" ? DARK_ID : LIGHT_ID}"`,
  ];
  for (const [category, entries] of Object.entries(colors(p))) {
    const data = [...categoryData(categories[category], entries)].map((x) => x.toString(16).padStart(2, "0")).join(",");
    lines.push("", `[$RootKey$\\Themes\\${id}\\${category}]`, `"Data"=hex:${data}`);
  }
  return "﻿" + lines.join("\r\n") + "\r\n";
}

export const file = (p) => `${p.name.toLowerCase().replace(/ /g, "-")}.pkgdef`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  mkdirSync(outDir, { recursive: true });
  for (const { palette } of variants) {
    writeFileSync(join(outDir, file(palette)), pkgdef(palette), "utf8");
    console.log(`${palette.name} -> vs2022/out/${file(palette)}`);
  }
}
