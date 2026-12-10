# ARC Studio Theme

Warm, calm light and dark themes for VS Code, from the ARC identity. Cream paper, ink type, one vermilion accent. Built to code in for ten hours.

![ARC Light](screenshots/arc-light-workbench.png)

![ARC Dark](screenshots/arc-dark-workbench.png)

## Variants

- **ARC Light**: cream editor, sand sidebar, ink text, vermilion status bar.
- **ARC Dark**: the same palette turned round. Ink editor, cream text, the same vermilion.

## Readable by design

Every syntax colour clears WCAG 4.5:1 contrast against the editor background and the current-line highlight. A build script checks this, not the eye. Run `npm run check` to see every pair.

## Tuned for

C#, TypeScript, Angular templates, SCSS, SQL, Python, JSON, YAML and Markdown, with semantic highlighting on.

![ARC Light across languages](screenshots/arc-light-gallery.png)

![ARC Dark across languages](screenshots/arc-dark-gallery.png)

## Install

From the Marketplace: search **ARC Studio Theme** in the Extensions view, then pick **ARC Light** or **ARC Dark** with `Ctrl+K Ctrl+T`.

From a `.vsix`: Extensions view → `···` → **Install from VSIX…**

## Visual Studio 2022

`vs2022/` packages the same two themes for Visual Studio 2022 and later. The **Visual Studio VSIX** workflow builds the themes, converts them with Microsoft's [Theme Converter](https://github.com/microsoft/theme-converter) and uploads `ArcStudioTheme.vsix` as a build artifact. Install it by double-clicking, then pick the theme under **Tools → Theme**. Release it by raising `Version` in `vs2022/source.extension.vsixmanifest` and pushing to `main`: the workflow publishes to the Visual Studio Marketplace through Trusted Publishing. A push that leaves the version unchanged publishes nothing.

## Develop

```bash
npm install
npm run build
```

Press `F5` in VS Code to open a window with the theme loaded and the sample files in `preview/samples`. Pick the theme with `Ctrl+K Ctrl+T`. After changing colours, run `npm run build` and reload that window (`Ctrl+R`).

| Command | What it does |
| --- | --- |
| `npm run build` | Generates both theme files from `src/palette.mjs` and fails if a contrast check fails |
| `npm run check` | Prints every contrast pair and its ratio |
| `npm run preview` | Renders the samples with both themes to `preview/out/*.html` |
| `npm run package` | Builds and creates the `.vsix` |
| `npm run publish:vscode` | Publishes to the VS Code Marketplace |
| `npm run publish:ovsx` | Publishes to Open VSX (Cursor, VSCodium, Windsurf) |

## Release

Raise `version` in `package.json` and push to `main`. The Publish workflow builds the themes, runs the contrast checks and publishes to the Marketplace through Trusted Publishing, with no token stored anywhere. A push that leaves the version unchanged publishes nothing.

All colours live in `src/palette.mjs`. Never edit `themes/*.json` by hand: they are generated.

## Licence

MIT
