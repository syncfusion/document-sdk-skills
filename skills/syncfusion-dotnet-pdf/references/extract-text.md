# PDF Text Extraction

Extract text, retrieve character glyph bounding boxes, and find text with per-glyph positioning using the Syncfusion .NET PDF Library. Use a library build that includes `TextGlyph.GlyphBox` and `MatchedItem.TextGlyphs` for the glyph-box examples; check API availability before choosing a published NuGet version.

*Note: For document creation, loading, and save/close patterns, see [document-structure.md](document-structure.md).*

---

**Common namespaces:**

```csharp
using System;
using System.Collections.Generic;
using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Interactive;
using Syncfusion.Pdf.Parsing;
```

## Extract text from a single page

```csharp
 PdfPageBase page = loadedDocument.Pages[pageIndex];
 string text = page.ExtractText();
 ```

## Extract text from the entire document

```csharp
string allText = string.Empty;
foreach (PdfLoadedPage p in loadedDocument.Pages)
{
    allText += p.ExtractText();
}
```

## Layout‑based extraction (as seen in the viewer)

```csharp
ent.Pages[0];
string laidOut = page.ExtractText(true); // layout mode
```

## Extract text with bounds (lines/words/characters)

On .NET Core (cross-platform), use `TextLineCollection` and iterate `lines.TextLine`. On classic .NET Framework, use `TextLines` and iterate it directly. Both paths expose `TextLine.WordCollection` → `TextWord.Glyphs` → `TextGlyph.GlyphBox`.

The following snippet assumes `loadedDocument` is an open `PdfLoadedDocument`. For cross-platform projects, use drawing types from `Syncfusion.Drawing`.

```csharp
PdfPageBase page = loadedDocument.Pages[0];
TextLineCollection lines; // contains lines → words → glyphs
string pageText = page.ExtractText(out lines);

// Example: iterate lines and get text + bounds
foreach (TextLine line in lines.TextLine)
{
    RectangleF lineBounds = line.Bounds;
    string lineText = line.Text;
    // Gets collection of the words in the line
    List<TextWord> textWordCollection = line.WordCollection;
    foreach(TextWord textWord in textWordCollection)
    {
        // Get Glyph details of the word
        List<TextGlyph> textGlyphCollection = textWord.Glyphs;
        foreach(TextGlyph textGlyph in textGlyphCollection)
        {
            // Get bounds of the character
            RectangleF glyphBounds = textGlyph.Bounds;
            // Get the font-metric character box without changing legacy Bounds
            RectangleF glyphBox = textGlyph.GlyphBox;
            // Get font name of the character
            string glyphFontName = textGlyph.FontName;
            // Get font size of the character
            float glyphFontSize = textGlyph.FontSize;
            // Get font style of the character
            FontStyle glyphFontStyle = textGlyph.FontStyle;
            // Get the character in the word
            char glyphText = textGlyph.Text;
            // Get the color of the character
            Color glyphColor = textGlyph.TextColor;
        }
    }
}
```

## Interpret character glyph boxes

`TextGlyph.GlyphBox` is a read-only `RectangleF` derived from the font's ascender and descender metrics. It represents the font-metric character area, not the exact visible glyph outline. `TextGlyph.Bounds` retains its existing behavior; do not replace it when existing code depends on those bounds.

- `GlyphBox` uses PDF page points and the same coordinate origin as `Bounds`. Page rotation, crop offsets, and text transforms are already applied by the library; do not apply them a second time.
- When required metrics are unavailable, or the font uses a vertical writing mode, `GlyphBox` falls back to `Bounds`. An unavailable box can be `RectangleF.Empty`; a newly constructed `TextGlyph` starts with an empty glyph box.
- Synthesized separator spaces keep their own horizontal bounds and use an adjacent glyph's font-metric vertical extent when available; otherwise they fall back to their own bounds.
- Read `GlyphBox` from the glyphs returned by the structured `ExtractText(out ...)` overload. The string-only extraction overloads do not expose glyph objects, and no new public enable flag is required.

## Find text across all pages

Returns all matching text occurrences with page index and bounds.

```csharp
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("input.pdf");
// Key: Page index
// Value: List of bounding rectangles where text is found
Dictionary<int, List<RectangleF>> matchRects =
    new Dictionary<int, List<RectangleF>>();

loadedDocument.FindText("invoice", out matchRects);
```

## Find text in a specific page

Search only within a single page.

```csharp
List<RectangleF> bounds;
loadedDocument.FindText("Total Amount", pageIndex: 0, out bounds);
```

## Retrieve character glyph boxes for a text match

Use a `FindText` overload that returns `List<MatchedItem>` or `TextSearchResultCollection`. Each `MatchedItem.TextGlyphs` contains only the glyphs associated with that match, in reading order, rather than every glyph on the page. Rectangle-only search overloads do not expose this data.

```csharp
using System;
using System.Collections.Generic;
using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

using (PdfLoadedDocument document = new PdfLoadedDocument("input.pdf"))
{
    List<MatchedItem> matches;
    bool found = document.FindText(new List<string> { "invoice" }, 0, out matches);
    if (found)
    {
        foreach (MatchedItem match in matches)
        {
            Console.WriteLine($"Match: {match.Text}, bounds: {match.Bounds}");
            foreach (TextGlyph glyph in match.TextGlyphs)
            {
                RectangleF glyphBox = glyph.GlyphBox;
                Console.WriteLine($"Character: {glyph.Text}, bounds: {glyph.Bounds}, glyph box: {glyphBox}");
            }
        }
    }
}
```

The page index is zero-based. `MatchedItem.Bounds` remains the existing match rectangle; it is not replaced by a union of glyph boxes. Each returned glyph also supplies font name, size, style, color, rotation angle, and whitespace width.

Treat `TextGlyphs` as read-only even though its public type is `List<TextGlyph>`. The collection is empty when no glyph data is available. Do not assume its count equals `match.Text.Length`: ligatures and surrogate pairs can map multiple text positions to a single rendered glyph. `TextGlyph.Text` remains a `char`, not a complete Unicode grapheme.

## Find multiple text values at once

Efficiently search for multiple keywords in a single pass.

```csharp
List<string> keywords = new List<string> { "Invoice", "Date", "Amount" };
TextSearchResultCollection results;
if (loadedDocument.FindText(keywords, out results))
{
    foreach (var pageResult in results)
    {
        foreach (MatchedItem match in pageResult.Value)
        {
            foreach (TextGlyph glyph in match.TextGlyphs)
            {
                RectangleF glyphBox = glyph.GlyphBox;
            }
        }
    }
}
```

## Find text with search options

Combine `TextSearchOptions` enum flags for case-sensitive, whole-word matching. Use `TextSearchOptions.WholeWords` alone for case-insensitive whole-word matching, or `TextSearchOptions.None` for the default search. The returned matches expose the same `TextGlyphs` and `GlyphBox` data.

```csharp
TextSearchOptions options = TextSearchOptions.CaseSensitive | TextSearchOptions.WholeWords;

TextSearchResultCollection results;
loadedDocument.FindText(
    new List<string> { "invoice" },
    options,
    out results
);
```

## Glyph-box API summary

| API | Purpose |
| --- | --- |
| `TextGlyph.GlyphBox` | Read-only font-metric character rectangle in page points; falls back to `Bounds` when metrics cannot be used |
| `TextGlyph.Bounds` | Existing character bounds; unchanged by the glyph-box API |
| `MatchedItem.TextGlyphs` | Getter-only `List<TextGlyph>` containing matched glyphs in reading order; treat the list as read-only |
| `ExtractText(out TextLineCollection)` | Returns page text and structured lines, words, and glyphs on .NET Core |
| `FindText(List<string>, int, out List<MatchedItem>)` | Searches a zero-based page and returns matches with per-glyph data |
| `FindText(List<string>, out TextSearchResultCollection)` | Searches the document and returns page-grouped matches with per-glyph data |
