// Mode 2 execution template (TypeScript, run with `npx tsx`).
// Copy to scripts/temp-<timestamp>.ts, replace the buildDocument() body, run, then delete the copy.
//
// Usage: npx tsx temp-<timestamp>.ts --output <file.pdf> [--input <file.pdf>] [--force]
import * as fs from 'node:fs';
import * as path from 'node:path';
import { registerLicense } from '@syncfusion/ej2-base';
import { PdfDocument, PdfStandardFont, PdfFontFamily, PdfBrush } from '@syncfusion/ej2-pdf';

interface CliOptions {
  input?: string;
  output: string;
  force: boolean;
}

function parseArgs(argv: string[]): CliOptions {
  let input: string | undefined;
  let output: string | undefined;
  let force = false;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--input') { input = argv[++i]; }
    else if (arg === '--output') { output = argv[++i]; }
    else if (arg === '--force') { force = true; }
    else { throw new Error(`Unknown argument: ${arg}`); }
  }
  if (!output) { throw new Error('Missing required --output <file.pdf>'); }
  return { input, output, force };
}

// Resolve against the current working directory and keep the path inside it.
function resolveSafePath(p: string, label: string): string {
  if (p.includes('\0')) { throw new Error(`${label}: invalid path`); }
  const cwd = process.cwd();
  const resolved = path.resolve(cwd, p);
  const rel = path.relative(cwd, resolved);
  if (rel.startsWith('..') || path.isAbsolute(rel)) {
    throw new Error(`${label}: path must be inside the working directory`);
  }
  if (path.extname(resolved).toLowerCase() !== '.pdf') {
    throw new Error(`${label}: must end with .pdf`);
  }
  return resolved;
}

function registerSyncfusionLicense(): void {
  let key = process.env.SYNCFUSION_LICENSE_KEY?.trim();
  const licenseFile = path.join(process.cwd(), 'SyncfusionLicense.txt');
  if (!key && fs.existsSync(licenseFile)) { key = fs.readFileSync(licenseFile, 'utf8').trim(); }
  if (key) { registerLicense(key); }
}

// *** REPLACE THIS BODY WITH THE REQUESTED OPERATION ***
// Returns the prepared document. Mode 2 takes care of saving and verification.
async function buildDocument(inputBytes?: Uint8Array): Promise<PdfDocument> {
  const document = inputBytes ? new PdfDocument(inputBytes) : new PdfDocument();
  const page = document.addPage();
  const font = new PdfStandardFont(PdfFontFamily.helvetica, 12);
  const brush = new PdfBrush({ r: 0, g: 0, b: 0 });
  page.graphics.drawString('Hello from Syncfusion EJ2 PDF!', font,
    { x: 40, y: 40, width: 400, height: 20 }, brush);
  return document;
}

async function main(): Promise<void> {
  const opts = parseArgs(process.argv.slice(2));
  const output = resolveSafePath(opts.output, 'output');
  const input = opts.input ? resolveSafePath(opts.input, 'input') : undefined;
  if (input && !fs.existsSync(input)) { throw new Error('input: file not found'); }
  if (input && path.resolve(input) === output) {
    throw new Error('output must differ from input; the input PDF is never overwritten');
  }
  if (fs.existsSync(output) && !opts.force) {
    throw new Error('output already exists; pass --force only if overwriting was requested');
  }

  registerSyncfusionLicense();
  const inputBytes = input ? new Uint8Array(fs.readFileSync(input)) : undefined;
  const document = await buildDocument(inputBytes);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, document.save());
  document.destroy();

  if (!fs.existsSync(output) || fs.statSync(output).size === 0) {
    throw new Error('output file was not created or is empty');
  }
  const head = fs.readFileSync(output).subarray(0, 5).toString('utf8');
  if (!head.startsWith('%PDF-')) {
    throw new Error('output file is not a valid PDF (header missing %PDF-)');
  }
  console.log(`SUCCESS: ${path.relative(process.cwd(), output)}`);
}

main().catch((err: unknown) => {
  console.error(`ERROR: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
