# Word to PDF

PDF conversion is **browser-only**. It uses two packages separate from `@syncfusion/ej2-docx`:

- `@syncfusion/ej2-docx-renderer` — `DocxRenderer` lays out pages and exports a PDF `Blob`.
- `@syncfusion/ej2-file-utils` — `FontManager` registers fonts; `Save` downloads the file.

CDN global namespaces (all-in-one `ej2.min.js`): `ej.docxrenderer.DocxRenderer`, `ej.fileutils.FontManager`, `ej.fileutils.Save`, `ej.base.registerLicense`.

## Table of contents

- [How it works](#how-it-works)
- [TypeScript example](#typescript-example)
- [CDN example](#cdn-example)
- [Fonts](#fonts)
- [Notes](#notes)

## How it works

1. `FontManager.registerFonts(base64Fonts)` registers fonts (Base64 strings).
2. `await docxRenderer.open(file)` reads the file and lays out pages.
3. `await docxRenderer.exportAsPdfBlob()` returns the PDF `Blob`.
4. `Save.save('Output.pdf', blob)` downloads it.

Accepted input: `.docx`, `.docm`, `.dotx`, `.dotm`, `.html` (the format is detected from content). Wait for fonts to finish loading before converting; otherwise fallback fonts change the layout.

## TypeScript example

```ts
import { FontManager, Save } from '@syncfusion/ej2-file-utils';
import { DocxRenderer } from '@syncfusion/ej2-docx-renderer';

const docxRenderer: DocxRenderer = new DocxRenderer();
const FONTS_BASE_URL = 'https://document.syncfusion.com/content/document-editor-resources/Fonts/';
const FONT_FILES = ['arial.ttf', 'arialbd.ttf', 'arialbi.ttf', 'ariali.ttf', 'calibri.ttf', 'calibrib.ttf',
  'calibrii.ttf', 'calibriz.ttf', 'times.ttf', 'timesbd.ttf', 'timesbi.ttf', 'timesi.ttf',
  'verdana.ttf', 'verdanab.ttf', 'verdanai.ttf', 'verdanaz.ttf', 'segoeui.ttf', 'symbol.ttf'];

async function fontToBase64(fontPath: string): Promise<string | null> {
  try {
    const response = await fetch(fontPath);
    if (!response.ok) { return null; }
    const blob = await response.blob();
    return await new Promise<string | null>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        resolve(result && result.indexOf(',') >= 0 ? result.split(',')[1] : null);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

async function loadFonts(): Promise<void> {
  const fonts = await Promise.all(FONT_FILES.map((name) => fontToBase64(FONTS_BASE_URL + name)));
  FontManager.registerFonts(fonts.filter((font): font is string => !!font));
}

const fontsReady = loadFonts();

async function convert(file: File): Promise<void> {
  await fontsReady;
  await docxRenderer.open(file);
  const blob = await docxRenderer.exportAsPdfBlob();
  Save.save('Output.pdf', blob);
}
```

In the TypeScript guide `FontManager.registeredFontNames()` lists registered fonts (useful for debugging).

## CDN example

```html
<script src="https://cdn.syncfusion.com/ej2/{Version}/dist/ej2.min.js"></script>
<script>
  ej.base.registerLicense(licenseKey);   // from your configuration
  var docxRenderer = new ej.docxrenderer.DocxRenderer();
  // register fonts with ej.fileutils.FontManager.registerFonts([...]) as above
  docxRenderer.open(file)
    .then(function () { return docxRenderer.exportAsPdfBlob(); })
    .then(function (blob) { ej.fileutils.Save.save('Output.pdf', blob); });
</script>
```

Replace `{Version}` with the version you target. Serve over `http(s)://` — font downloads are restricted under `file://`.

## Fonts

Base URL used by the documentation: `https://document.syncfusion.com/content/document-editor-resources/Fonts/`. The guides register these files: `arial*`, `calibri*`, `times*`, `verdana*`, `segoeui.ttf`, `symbol.ttf` (core set). The TypeScript guide's fuller list adds the Aptos family, Batang, `BKANT.TTF`, Cambria, Comic Sans, `micross.ttf`, `MTCORSVA.TTF`, Segoe UI variants, and `wingding.ttf`. Unregistered fonts are replaced, which can change the page layout.

## Notes

- Not for Node.js execution: the renderer needs browser APIs. The documented Node.js guide only serves a page that converts in the browser.
- In SSR frameworks run the conversion only from browser event handlers.
- Framework guides (React `useEffect`/`useRef`, Vue `onMounted`, Angular component constructor) follow the same four steps.
