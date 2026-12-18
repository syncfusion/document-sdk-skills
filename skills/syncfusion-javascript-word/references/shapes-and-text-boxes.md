# Shapes, text boxes, and group shapes

Preset shapes, text boxes, formatting, rotation, and grouping.

## Table of contents

- [Add shapes](#add-shapes)
- [Format shapes](#format-shapes)
- [Rotate and flip shapes](#rotate-and-flip-shapes)
- [Text boxes](#text-boxes)
- [Format and rotate a text box](#format-and-rotate-a-text-box)
- [Group shapes](#group-shapes)
- [Group a shape, text box, and chart](#group-a-shape-text-box-and-chart)
- [Nested group shapes](#nested-group-shapes)
- [Ungroup shapes](#ungroup-shapes)

Positions and sizes are in points.

## Add shapes

`paragraph.appendShape(AutoShapeType, width, height)` returns the shape. Shape text goes into `shape.textBody`.

```ts
import { WordDocument, BreakType, Color, AutoShapeType } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const section = document.sections[0];

// Rounded rectangle
const rectangleParagraph = section.body.paragraphs[0];
const rectangle = rectangleParagraph.appendShape(AutoShapeType.RoundedRectangle, 150, 100);
rectangle.horizontalPosition = 72;
rectangle.verticalPosition = 72;

const rectangleTextParagraph = rectangle.textBody.appendParagraph();
const rectangleText = rectangleTextParagraph.appendText('This text is in rounded rectangle shape');
rectangleText.characterFormat.textColor = Color.Green;
rectangleText.characterFormat.bold = true;

// Pentagon
const pentagonParagraph = document.sections[0].body.appendParagraph();
pentagonParagraph.appendBreak(BreakType.LineBreak);
const pentagon = pentagonParagraph.appendShape(AutoShapeType.Pentagon, 100, 100);
pentagon.horizontalPosition = 72;
pentagon.verticalPosition = 200;
pentagon.textBody.appendParagraph().appendText('This text is in pentagon shape');
```

`AutoShapeType.Oval` is also used in the documentation (group shapes).

## Format shapes

`fillFormat.transparency` accepts 0–100 (percentage).

```ts
import {
  Color, AutoShapeType, HorizontalOrigin, LineDashing, TextWrappingStyle, TextWrappingType, VerticalOrigin,
} from '@syncfusion/ej2-docx';

const rectangle = paragraph.appendShape(AutoShapeType.RoundedRectangle, 150, 100);
rectangle.horizontalPosition = 72;
rectangle.verticalPosition = 72;

// Fill
rectangle.fillFormat.fill = true;
rectangle.fillFormat.color = Color.LightGray;
rectangle.fillFormat.transparency = 75;

// Wrap formats
rectangle.wrapFormat.textWrappingStyle = TextWrappingStyle.Square;
rectangle.wrapFormat.textWrappingType = TextWrappingType.Right;

// Origins
rectangle.horizontalOrigin = HorizontalOrigin.Margin;
rectangle.verticalOrigin = VerticalOrigin.Page;

// Line
rectangle.lineFormat.dashStyle = LineDashing.Dot;
rectangle.lineFormat.color = Color.DarkGray;

// Internal margins of the text frame
rectangle.textFrame.internalMargin.left = 30;
rectangle.textFrame.internalMargin.right = 24;
rectangle.textFrame.internalMargin.top = 6;
rectangle.textFrame.internalMargin.bottom = 18;
```

## Rotate and flip shapes

```ts
rectangle.rotation = 90;
rectangle.flipHorizontal = true;
```

## Text boxes

`paragraph.appendTextBox(width, height)`; content goes into `textBox.body`.

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const paragraph = document.sections[0].body.appendParagraph();

const textBox = paragraph.appendTextBox(150, 75);

let textBoxParagraph = textBox.body.appendParagraph();
textBoxParagraph.appendText('Text inside text box');

// Picture inside the text box
textBoxParagraph = textBox.body.appendParagraph();
const response = await fetch('Image.png');
const picture = textBoxParagraph.appendImage(new Uint8Array(await response.arrayBuffer()));
picture.height = 75;
picture.width = 50;
```

## Format and rotate a text box

```ts
import { TextDirection, TextWrappingStyle, HorizontalOrigin, VerticalOrigin } from '@syncfusion/ej2-docx';

const textBox = paragraph.appendTextBox(150, 75);
textBox.body.appendParagraph().appendText('Text inside text box');

textBox.textBoxFormat.fillColor = '#90EE90';
textBox.textBoxFormat.lineWidth = 2;
textBox.textBoxFormat.textDirection = TextDirection.Vertical270;
textBox.textBoxFormat.textWrappingStyle = TextWrappingStyle.InFrontOfText;

textBox.horizontalPosition = 200;
textBox.verticalPosition = 200;
textBox.horizontalOrigin = HorizontalOrigin.Page;
textBox.verticalOrigin = VerticalOrigin.Margin;

textBox.textBoxFormat.internalMargin.top = 5;
textBox.textBoxFormat.internalMargin.bottom = 5;

textBox.textBoxFormat.rotation = 90;
textBox.textBoxFormat.flipHorizontal = true;
```

## Group shapes

A `GroupShape` combines shapes, pictures, text boxes, and charts. Create it, add it to a paragraph, and add children with `add`.

```ts
import {
  WordDocument, GroupShape, Shape, Picture, TextBox, AutoShapeType,
  TextWrappingStyle, HorizontalOrigin, VerticalOrigin,
} from '@syncfusion/ej2-docx';

const document = WordDocument.create();
const paragraph = document.sections[0].body.appendParagraph();

const groupShape = new GroupShape(document);
paragraph.items.add(groupShape);

// Shape
const shape = new Shape(document);
shape.autoShapeType = AutoShapeType.RoundedRectangle;
shape.width = 150;
shape.height = 100;
shape.horizontalPosition = 72;
shape.verticalPosition = 72;
shape.wrapFormat.textWrappingStyle = TextWrappingStyle.InFrontOfText;
shape.horizontalOrigin = HorizontalOrigin.Page;
shape.verticalOrigin = VerticalOrigin.Page;
groupShape.add(shape);

// Picture
const image = new Picture(document);
const response = await fetch('Image.png');
image.loadImage(new Uint8Array(await response.arrayBuffer()));
image.width = 100;
image.height = 100;
image.horizontalPosition = 400;
image.verticalPosition = 150;
image.textWrappingStyle = TextWrappingStyle.InFrontOfText;
image.horizontalOrigin = HorizontalOrigin.Page;
image.verticalOrigin = VerticalOrigin.Page;
groupShape.add(image);

// Text box
const textBox = new TextBox(document);
textBox.width = 150;
textBox.height = 75;
textBox.textBoxFormat.textWrappingStyle = TextWrappingStyle.BehindText;
textBox.horizontalPosition = 200;
textBox.verticalPosition = 200;
textBox.horizontalOrigin = HorizontalOrigin.Page;
textBox.verticalOrigin = VerticalOrigin.Page;
textBox.body.appendParagraph().appendText('Text inside text box');
groupShape.add(textBox);
```

## Group a shape, text box, and chart

Build the child items first, add them to a `GroupShape`, then add the group to the paragraph (the order in the documentation sample):

```ts
import { Chart, ChartType } from '@syncfusion/ej2-docx';

const chart = new Chart(document);
chart.width = 446;
chart.height = 270;
chart.wrapFormat.textWrappingStyle = TextWrappingStyle.InFrontOfText;
chart.chartType = ChartType.Pie;
chart.verticalPosition = 350;
chart.chartTitle = 'Best Selling Products';
// …set chart data and series as in charts.md…

const groupShape = new GroupShape(document);
groupShape.horizontalPosition = 72;
groupShape.add(shape);
groupShape.add(textBox);
groupShape.add(chart);
paragraph.items.add(groupShape);
```

## Nested group shapes

A group shape can contain another group shape:

```ts
const nestedGroupShape = new GroupShape(document);

// A separate text box for the nested group
const nestedTextBox = new TextBox(document);
nestedTextBox.width = 150;
nestedTextBox.height = 75;
nestedTextBox.body.appendParagraph().appendText('Text inside text box');
nestedTextBox.textBoxFormat.textWrappingStyle = TextWrappingStyle.BehindText;
nestedTextBox.horizontalPosition = 200;
nestedTextBox.verticalPosition = 200;
nestedTextBox.horizontalOrigin = HorizontalOrigin.Page;
nestedTextBox.verticalOrigin = VerticalOrigin.Page;
nestedGroupShape.add(nestedTextBox);

const ovalShape = new Shape(document);
ovalShape.autoShapeType = AutoShapeType.Oval;
ovalShape.width = 150;
ovalShape.height = 100;
ovalShape.horizontalPosition = 200;
ovalShape.verticalPosition = 72;
ovalShape.horizontalOrigin = HorizontalOrigin.Page;
ovalShape.verticalOrigin = VerticalOrigin.Page;
nestedGroupShape.add(ovalShape);

nestedGroupShape.horizontalPosition = 72;
nestedGroupShape.verticalPosition = 72;

groupShape.add(nestedGroupShape);   // add to the parent group
```

## Ungroup shapes

`unGroup()` splits a group back into its child items:

```ts
import { WordDocument, GroupShape } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const section = document.sections[document.sections.count - 1];
const lastParagraph = section.body.paragraphs[section.body.paragraphs.count - 1];

for (let i = 0; i < lastParagraph.items.count; i++) {
  const item = lastParagraph.items[i];
  if (item instanceof GroupShape) {
    item.unGroup();
    break;
  }
}
```
