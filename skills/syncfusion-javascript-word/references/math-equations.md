# Mathematical equations (Math DOM)

Build and edit equations as an object model. For the LaTeX string approach see [latex-equations.md](latex-equations.md).

## Table of contents

- [Structure of an equation](#structure-of-an-equation)
- [Accent](#accent) · [Bar](#bar) · [Box](#box) · [Border box](#border-box) · [Delimiter](#delimiter)
- [Equation array](#equation-array) · [Fraction](#fraction) · [Function](#function) · [Group character](#group-character)
- [Limit](#limit) · [Matrix](#matrix) · [N-Array](#n-array) · [Radical](#radical) · [Phantom](#phantom)
- [SubSuperscript](#subsuperscript) · [Left SubSuperscript](#left-subsuperscript) · [Right SubSuperscript](#right-subsuperscript)
- [Modify an existing equation](#modify-an-existing-equation)

## Structure of an equation

```
paragraph.appendMath()                    → Math
  math.mathParagraph.maths.add()          → OfficeMath
    officeMath.functions.add(MathFunctionType.X)   → OfficeMathX
      <part>.functions.add(MathFunctionType.RunElement) → OfficeMathRunElement
        runElement.item = new TextRange(document); (item as TextRange).text = '…'
```

Every leaf is an `OfficeMathRunElement` whose `item` is a `TextRange` (so `characterFormat` applies). The snippets below repeat this pattern; shorten it with a local helper if you write many:

```ts
import { MathFunctionType, OfficeMathRunElement, TextRange, WordDocument } from '@syncfusion/ej2-docx';

function addRun(functions: OfficeMath['functions'], document: WordDocument, text: string): OfficeMathRunElement {
  const run = functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
  run.item = new TextRange(document);
  (run.item as TextRange).text = text;
  return run;
}
```

(`OfficeMath` must also be imported from `@syncfusion/ej2-docx`.) All snippets assume:

```ts
const document = WordDocument.create();
const math = document.lastParagraph.appendMath();
const officeMath = math.mathParagraph.maths.add();
// ... build ...
await document.save('Equation.docx');
```

## Accent

```ts
const mathAccent = officeMath.functions.add(MathFunctionType.Accent) as OfficeMathAccent;
mathAccent.accentCharacter = '̆';
const run = mathAccent.equation.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
const textRange = run.item as TextRange;
textRange.text = 'a';
textRange.characterFormat.bold = true;
textRange.characterFormat.italic = true;
```

## Bar

```ts
const mathBar = officeMath.functions.add(MathFunctionType.Bar) as OfficeMathBar;
mathBar.barTop = true;
const run = mathBar.equation.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'a';
```

## Box

```ts
const mathBox = officeMath.functions.add(MathFunctionType.Box, 0) as OfficeMathBox;

let run = officeMath.functions.add(MathFunctionType.RunElement, 0) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'a+b';

mathBox.operatorEmulator = true;       // box and contents behave as a single operator
mathBox.enableDifferential = true;     // box acts as a mathematical differential
mathBox.break = officeMath.breaks.add();

run = mathBox.equation.functions.add(MathFunctionType.RunElement, 0) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = '==';
run = mathBox.equation.functions.add(MathFunctionType.RunElement, 1) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'adx';
```

## Border box

```ts
const mathBorderBox = officeMath.functions.add(MathFunctionType.BorderBox) as OfficeMathBorderBox;
mathBorderBox.strikeDiagonalUp = true;
mathBorderBox.strikeDiagonalDown = true;
mathBorderBox.strikeHorizontal = true;
mathBorderBox.strikeVertical = true;
mathBorderBox.hideBottom = true;
mathBorderBox.hideLeft = true;
mathBorderBox.hideRight = false;
mathBorderBox.hideTop = false;
const run = mathBorderBox.equation.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'a+b-c';
```

## Delimiter

```ts
const mathDelimiter = officeMath.functions.add(MathFunctionType.Delimiter) as OfficeMathDelimiter;
mathDelimiter.beginCharacter = '[';
mathDelimiter.endCharacter = ']';
mathDelimiter.isGrow = true;                                   // grow to argument height
mathDelimiter.delimiterShape = MathDelimiterShapeType.Match;
const run = mathDelimiter.equations.add().functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'a+b';
```

## Equation array

```ts
const mathEquationArray = officeMath.functions.add(MathFunctionType.EquationArray) as OfficeMathEquationArray;
mathEquationArray.verticalAlignment = MathVerticalAlignment.Center;
mathEquationArray.expandEquationContainer = true;
mathEquationArray.expandEquationContent = true;
mathEquationArray.rowSpacingRule = SpacingRule.Multiple;

let run = mathEquationArray.equations.add().functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'x+y+z=0';
run = mathEquationArray.equations.add().functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'x+y-z=1';
```

## Fraction

```ts
const mathFraction = officeMath.functions.add(MathFunctionType.Fraction) as OfficeMathFraction;
let run = mathFraction.numerator.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'a';
run = mathFraction.denominator.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'b';
mathFraction.fractionType = MathFractionType.NormalFractionBar;
```

## Function

```ts
const mathFunction = officeMath.functions.add(MathFunctionType.Function) as OfficeMathFunction;
let run = mathFunction.functionName.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'sin';
run = mathFunction.equation.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = '90';
```

## Group character

```ts
const group = officeMath.functions.add(MathFunctionType.GroupCharacter) as OfficeMathGroupCharacter;
group.groupCharacter = '⏞';
group.hasAlignTop = true;
group.hasCharacterTop = true;
const run = group.equation.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'a-b';
```

## Limit

A limit sits inside a function's `functionName`:

```ts
const mathFunction = officeMath.functions.add(MathFunctionType.Function) as OfficeMathFunction;
const mathLimit = mathFunction.functionName.functions.add(MathFunctionType.Limit) as OfficeMathLimit;

let run = mathLimit.equation.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'lim';
mathLimit.limitType = MathLimitType.LowerLimit;

const limitRun = mathLimit.limit.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
limitRun.item = new TextRange(document);
(limitRun.item as TextRange).text = 'n=0';

run = mathFunction.equation.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'x';
```

## Matrix

```ts
const mathMatrix = officeMath.functions.add(MathFunctionType.Matrix) as OfficeMathMatrix;
mathMatrix.verticalAlignment = MathVerticalAlignment.Center;
mathMatrix.columnWidth = 1;
mathMatrix.columnSpacingRule = SpacingRule.OneAndHalf;
mathMatrix.columnSpacing = 3;
mathMatrix.hidePlaceHolders = true;
mathMatrix.rowSpacingRule = SpacingRule.Double;
mathMatrix.rowSpacing = 2;

mathMatrix.columns.add();
mathMatrix.rows.add();
mathMatrix.columns.getItem(0).horizontalAlignment = MathHorizontalAlignment.Left;

// Cell argument = rows.getItem(r).arguments.getItem(c)
let cell = mathMatrix.rows.getItem(0).arguments.getItem(0);
let run = cell.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = '1';

mathMatrix.columns.add();
mathMatrix.rows.add();
cell = mathMatrix.rows.getItem(0).arguments.getItem(1);   // then add run elements '2', '3', '4' the same way
```

Add a column and a row before addressing each new cell, as the sample does.

## N-Array

Large operators (sum, integral, union, product, …):

```ts
const nArray = officeMath.functions.add(MathFunctionType.NArray) as OfficeMathNArray;
nArray.nArrayCharacter = '∑';
nArray.hasGrow = false;
nArray.hideLowerLimit = false;
nArray.hideUpperLimit = false;
nArray.subSuperscriptLimit = true;

let run = nArray.subscript.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'n=1';
run = nArray.superscript.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = '10';
run = nArray.equation.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'x';
```

## Radical

```ts
const radical = officeMath.functions.add(MathFunctionType.Radical) as OfficeMathRadical;
radical.hideDegree = false;
let run = radical.degree.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = '2';
run = radical.equation.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'x';
```

## Phantom

```ts
const radical = officeMath.functions.add(MathFunctionType.Radical) as OfficeMathRadical;
const phantom = radical.equation.functions.add(MathFunctionType.Phantom) as OfficeMathPhantom;
phantom.show = true;
phantom.transparent = true;
phantom.zeroAscent = true;
phantom.zeroDescent = true;
phantom.zeroWidth = true;
const run = phantom.equation.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'a-b';
```

## SubSuperscript

```ts
const script = officeMath.functions.add(MathFunctionType.SubSuperscript) as OfficeMathScript;
script.scriptType = MathScriptType.Superscript;
let run = script.script.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = '2';
run = script.equation.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
run.item = new TextRange(document);
(run.item as TextRange).text = 'x';
```

## Left SubSuperscript

```ts
const left = officeMath.functions.add(MathFunctionType.LeftSubSuperscript) as OfficeMathLeftScript;
// left.subscript, left.superscript, left.equation each take a RunElement
```

## Right SubSuperscript

```ts
const right = officeMath.functions.add(MathFunctionType.RightSubSuperscript) as OfficeMathRightScript;
right.isSkipAlign = true;
// right.subscript, right.superscript, right.equation each take a RunElement
```

## Modify an existing equation

Navigate by index; replace nodes through the owning `functions` collection; `mathFormat.style` sets the math style.

```ts
import {
  WordDocument, MathFunctionType, TextRange, MathStyleType, Math,
  OfficeMathDelimiter, OfficeMathFraction, OfficeMathNArray, OfficeMathRadical, OfficeMathScript, OfficeMathRunElement,
} from '@syncfusion/ej2-docx';

const document = WordDocument.open(inputBytes);
const paragraph = document.sections[0].body.paragraphs[0];
const math = paragraph.items[0] as Math;

const mathRadical = math.mathParagraph.maths[0].functions[1] as OfficeMathRadical;
const mathFraction = mathRadical.equation.functions[0] as OfficeMathFraction;
const mathNArray = mathFraction.numerator.functions[0] as OfficeMathNArray;
const mathScript = mathNArray.equation.functions[0] as OfficeMathScript;
const mathDelimiter = mathScript.equation.functions[0] as OfficeMathDelimiter;

mathScript.equation.functions.remove(mathDelimiter);
const item = mathScript.equation.functions.add(MathFunctionType.RunElement) as OfficeMathRunElement;
item.item = new TextRange(document);
(item.item as TextRange).text = 'x';
(item.item as TextRange).characterFormat.italic = true;
(item.item as TextRange).characterFormat.fontSize = 20;
item.mathFormat.style = MathStyleType.Italic;
await document.save('Result.docx');
```

Indexes (`functions[1]`, …) depend on the input document's equation; inspect the structure first.
