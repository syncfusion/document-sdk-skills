# LaTeX equations

`paragraph.appendMath(latexString)` creates an equation from a LaTeX string. In a TypeScript string literal every backslash must be doubled (`'\\dot{a}'`). For the object-model approach see [math-equations.md](math-equations.md).

## Table of contents

- [Create an equation](#create-an-equation)
- [LaTeX syntax shown in the documentation](#latex-syntax-shown-in-the-documentation)
- [Format characters](#format-characters)
- [Justification](#justification)
- [Read or modify an existing equation](#read-or-modify-an-existing-equation)

## Create an equation

```ts
import { WordDocument } from '@syncfusion/ej2-docx';

const document = WordDocument.create();
document.lastParagraph.appendMath('\\dot{a}');
await document.save('Accent.docx');
```

`appendMath()` without an argument creates an empty `Math` for the DOM approach.

## LaTeX syntax shown in the documentation

Strings below are the raw LaTeX (double the backslashes in code).

| Structure | LaTeX |
|---|---|
| Accent | `\dot{a}` `\ddot{a}` `\dddot{a}` `\hat{a}` `\check{a}` `\acute{a}` `\grave{a}` `\breve{a}` `\widetilde{a}` `\bar{a}` `\bar{\bar{a}}` `\vec{a}` `\hvec{a}` `\widehat{AAA}` |
| Bar | `\overline{a}` `\underline{abc}` |
| Box | `\box{a}` |
| Border box | `\boxed{ {x}^{2}+{y}^{2}={z}^{2} }` |
| Delimiter | `\left(a\right)` `\left[a\right]` `\left\{a\right\}` `\left\lfloora\right\rfloor` `\left\lceila\right\rceil` `\left\|a\right\|` `\left(a\middle\|b\right)` `\left\langlea\middle\|b\right\rangle` `\left(a\right.` `\left. a\right)` `\binom{a}{b}` (open-ended delimiters use `\right.` / `\left.`) |
| Equation array | `\eqarray{a@&b}` |
| Fraction | `{\frac{dy}{dx}}` `\sfrac{dy}{dx}` |
| Function | `\sin{\theta}` `\cos` `\tan` `\csc` `\sec` `\cot`; inverse `\sin^{-1}{\theta}`; hyperbolic `\sinh` `\cosh` `\tanh` `\csch` `\sech` `\coth`; `\arcsin` `\arccos` `\arctan` `\arccsc` `\arcsec` `\arccot` |
| Group character | `\overbrace{a-b}` `\underbrace{a}` |
| Limit | `\lim\below{b}{a}` `\min\below{b}{a}` `\max\below{b}{a}` |
| Matrix | `\begin{matrix}a&b\\\end{matrix}` |
| N-array | `\sum{a}` `\sum_{l}^{u}a` `\sum_{l}a` `\prod{a}` `\amalg{a}` `\bigcup{a}` `\bigcap{a}` `\bigvee{a}` `\bigwedge{a}` |
| Radical | `\sqrt{a}` `\sqrt[b]{a}` |
| Sub/superscript | `{a}^{b}` `{a}_{b}` |
| Left sub/superscript | `{_{40}^{20}}{100}` |
| Right sub/superscript | `{100}_{40}^{20}` |

Examples:

```ts
document.lastParagraph.appendMath('\\boxed{ {x}^{2}+{y}^{2}={z}^{2} }');
document.lastParagraph.appendMath('\\eqarray{a@&b}');
document.lastParagraph.appendMath('\\lim\\below{b}{a}');
document.lastParagraph.appendMath('\\begin{matrix}a&b\\\\\\end{matrix}');
document.lastParagraph.appendMath('{_{40}^{20}}{100}');
```

## Format characters

```ts
document.lastParagraph.appendMath('\\dot{\\mathbf{a}}');   // bold
document.sections[0].body.appendParagraph().appendMath('\\dot{\\mathbit{a}}');   // bold italic
// Other styles shown: \mathbb (double-struck), \mathfrak, \mathsf, \mathcal, \mathscr, \mathrm (roman)
```

## Justification

```ts
import { WordDocument, MathJustification } from '@syncfusion/ej2-docx';

const math = document.lastParagraph.appendMath('\\boxed{ {x}^{2}+{y}^{2}={z}^{2} }');
math.mathParagraph.justification = MathJustification.Left;
```

## Read or modify an existing equation

`math.mathParagraph.latex` gets or sets the LaTeX of an existing equation.

```ts
import { WordDocument, Math, Paragraph } from '@syncfusion/ej2-docx';

const document = WordDocument.open(data);
const paragraph = document.sections[0].body.items[2] as Paragraph;
const math = paragraph.items[0] as Math;
if (math) {
  const latex = math.mathParagraph.latex;
  math.mathParagraph.latex = latex.replaceAll('x', 'k');
}
await document.save('Result.docx');
```
