# EM_Test_Zig_GUI

A local-first React and TypeScript design workspace branded for C&S Electric.

## Use the editor

- Click or drag elements from the library. Drag canvas objects to move them; drag the bottom-right selection handle to resize.
- Shift-click to select several objects. Use the inspector to change their color, position, rotation or opacity together.
- Double-click text to edit. The font picker offers over 100 font families; Google fonts need an internet connection.
- Use Layers to select, hide or lock individual elements.
- Open **Help** for shortcuts. On macOS use Command instead of Control.
- Projects automatically save in this browser's local storage. Large image uploads can exceed browser storage limits: download a project file for a durable backup.
- Use **Export** for SVG artwork, an editable `.emzig` file, or the standalone application source ZIP.
- **File → Open project file** restores an exported project.
- **New project** starts a blank or template-based project with a name and custom dimensions. Earlier projects remain available in **Projects** on this device.
- **Resize** changes the actual artboard dimensions, optionally scales its contents and supports undo/redo. Project files and SVG exports preserve the chosen dimensions.
- **File → Bulk create from text** turns lines of text into editable canvas elements.

## Standalone source download

The ZIP available in Export contains the application source, a standard Vite configuration and an HTML entry point without Figma-specific tooling.

To enable the source-download button in an extracted standalone copy, regenerate its archive using `python3 scripts/package-source.py` before running or building it.

Requirements: Node.js 22.12+ and pnpm.

```sh
pnpm install
pnpm dev
```

To produce a static site:

```sh
pnpm build
pnpm preview
```

In the Figma Make workspace the development server is managed automatically; do not start another one.

## Verification

```sh
pnpm build
pnpm exec tsc --noEmit
```

Regenerate the downloadable source package after source changes:

```sh
python3 scripts/package-source.py
```

## Current scope

This is an editor foundation with additional features planned. It includes shapes, text, image uploads, freehand marks, starter charts and tables, templates, multi-selection, grouping, alignment, layers, history, local save/import/export, themes and image adjustments.

Artboards support custom dimensions from 64 to 8,000 px on each side, size presets and optional proportional content scaling. Charts use starter datasets. Advanced cropping, multi-page documents, manual guides, asset folders, mockup rendering, full CSV-driven bulk campaigns, collaboration, accounts and cloud storage are not implemented. There is no server, cloud synchronization or shared team persistence. SVG exports reference selected fonts, so recipients need those fonts installed for identical typography.
