# Working with Tables

## Table of Contents

- [Overview](#overview)
- [Create a table by adding rows](#create-a-table-by-adding-rows)
- [Create a table by adding columns](#create-a-table-by-adding-columns)
- [Append a row](#append-a-row)
- [Insert a row](#insert-a-row)
- [Insert a column](#insert-a-column)
- [Remove a table](#remove-a-table)
- [Common Gotchas](#common-gotchas)

---

## Overview

A table arranges content in rows and columns and must contain at least one row. Create one with `slide.shapes.addTable`. The returned `Table` exposes `rows` and `columns` collections. Each row has `cells`, and each column has `cells`. A cell has a `textBody`.

```typescript
import { Presentation, SlideLayoutType, Table } from '@syncfusion/ej2-pptx';
```

Bounds are in points. `save()` returns a `Uint8Array`. See [Loading and Saving](./loading-and-saving.md).

---

## Create a table by adding rows

```typescript
import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';

const pptxDoc = Presentation.create();
const slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });

const table = slide.shapes.addTable({
  rows: 2,
  columns: 2,
  bounds: { x: 100, y: 120, width: 300, height: 200 },
});

for (let rowIndex = 0; rowIndex < table.rows.count; rowIndex++) {
  const row = table.rows[rowIndex];
  for (let colIndex = 0; colIndex < row.cells.length; colIndex++) {
    row.cells[colIndex].textBody.addParagraph(`(${rowIndex} , ${colIndex})`);
  }
}

const bytes = await pptxDoc.save();
```

---

## Create a table by adding columns

Walk `table.columns` instead of `table.rows`.

```typescript
for (let colIndex = 0; colIndex < table.columns.count; colIndex++) {
  const column = table.columns[colIndex];
  for (let rowIndex = 0; rowIndex < column.cells.length; rowIndex++) {
    column.cells[rowIndex].textBody.addParagraph(`(${rowIndex} , ${colIndex})`);
  }
}
```

---

## Append a row

`table.rows.add()` appends a row at the end and returns it.

```typescript
import { Presentation, Table } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);
const table = pptxDoc.slides[0].shapes[0] as Table;

const row = table.rows.add();
for (let colIndex = 0; colIndex < row.cells.length; colIndex++) {
  row.cells[colIndex].textBody.addParagraph(table.rows.indexOf(row).toString());
}

const bytes = await pptxDoc.save();
```

---

## Insert a row

`rows.insert(index, row)` inserts a copy of the given row at the index. Here the first row is copied to index 1.

```typescript
const table = pptxDoc.slides[0].shapes[0] as Table;
table.rows.insert(1, table.rows[0]);
```

---

## Insert a column

`columns.insert(index, column)` inserts a copy of the given column at the index.

```typescript
const table = pptxDoc.slides[0].shapes[0] as Table;
table.columns.insert(1, table.columns[0]);
```

---

## Remove a table

A table is a shape. Remove it with `slide.shapes.remove`.

```typescript
import { Presentation, Table } from '@syncfusion/ej2-pptx';

const pptxDoc = await Presentation.open(data);
const slide = pptxDoc.slides[0];
const table = slide.shapes[0] as Table;

slide.shapes.remove(table);

const bytes = await pptxDoc.save();
```

---

## Common Gotchas

| Issue | Cause | Fix |
|---|---|---|
| `slide.addTable` is not a function | Older API shape | Use `slide.shapes.addTable({ rows, columns, bounds })` |
| Table bounds ignored | Used `xfrm` instead of `bounds` | Pass `bounds: { x, y, width, height }` in points |
| `shapes[0]` is not a table | The first shape is something else | Scan `slide.shapes` and test `instanceof Table` |
| `getCell` / `asTable` / `removeTable` not found | Older helper functions | Use `rows[i].cells[j]`, a `Table` cast, and `shapes.remove(table)` |
| `rows.insert` seems to duplicate content | It inserts a copy of the row you pass | Clear or overwrite the copied cell text afterwards |
