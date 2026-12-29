#!/usr/bin/env node
// The texts of the languages (design 091). English and German come with every change; the
// others may lag behind – until then English is shown. Before a release:
//
//   pnpm i18n:missing [lang …] [--keys]  what is not translated, and what changed in English since
//   pnpm i18n:done                       everything is translated: remember the English texts of now
//   pnpm i18n:prune                      remove texts that English no longer has
//   pnpm i18n:drop <catalog.key …>       remove texts whose meaning changed: English is shown
//   pnpm i18n:sr-latn                    write Srpski (Latin) from Српски (Cyrillic)
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { dropTexts, toLatinFile } from './i18n-lib.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const [command, ...rest] = process.argv.slice(2);

/** Runs the catalog spec: only there the texts exist as they are in the app. */
function spec(env) {
  const run = spawnSync(
    'pnpm',
    ['exec', 'ng', 'test', '--watch=false', '--include', 'src/app/core/i18n/catalogs.spec.ts'],
    { cwd: ROOT, encoding: 'utf8', env: { ...process.env, ...env } },
  );
  return { ok: run.status === 0, output: `${run.stdout}${run.stderr}` };
}

function missing() {
  const dir = mkdtempSync(join(tmpdir(), 'fnf-i18n-'));
  const file = join(dir, 'report.json');
  try {
    const { ok, output } = spec({ I18N_REPORT: file });
    let report;
    try {
      report = JSON.parse(readFileSync(file, 'utf8'));
    } catch {
      console.error(output);
      process.exit(1);
    }
    const keys = rest.includes('--keys');
    const only = rest.filter((a) => !a.startsWith('--'));
    let gaps = report.changed.length;
    for (const [lang, list] of Object.entries(report.missing)) {
      if (only.length > 0 && !only.includes(lang)) continue;
      gaps += list.length;
      if (list.length > 0) console.log(`${lang}: ${list.length} missing`);
      if (keys) list.forEach((k) => console.log(`  ${k}`));
    }
    if (report.changed.length > 0) {
      console.log(`changed in English since the last translation: ${report.changed.length}`);
      report.changed.forEach((k) => console.log(`  ${k}`));
    }
    console.log(gaps === 0 ? 'Every text is translated.' : 'Then: pnpm i18n:done');
    if (!ok) console.log('The catalog spec has other findings – see `pnpm test`.');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** Property assignments that TypeScript calls unknown in `src/app/i18n/<lang>/`. */
function prune() {
  const unknown = new Set([2353, 2561]);
  const config = ts.getParsedCommandLineOfConfigFile(
    join(ROOT, 'tsconfig.app.json'),
    { noEmit: true },
    { ...ts.sys, onUnRecoverableConfigFileDiagnostic: (d) => console.error(d.messageText) },
  );
  let removed = 0;
  // TypeScript names one unknown key per object at a time
  for (let round = 0; round < 50; round++) {
    const program = ts.createProgram(config.fileNames, config.options);
    const cuts = new Map();
    for (const source of program.getSourceFiles()) {
      if (!relative(ROOT, source.fileName).startsWith(join('src', 'app', 'i18n'))) continue;
      for (const d of program.getSemanticDiagnostics(source)) {
        if (!unknown.has(d.code)) continue;
        let node = ts.getTokenAtPosition(source, d.start);
        while (node && !ts.isPropertyAssignment(node)) node = node.parent;
        if (!node) continue;
        const text = source.text;
        const end = text[node.end] === ',' ? node.end + 1 : node.end;
        cuts.set(source.fileName, [...(cuts.get(source.fileName) ?? []), [node.pos, end]]);
        console.log(`${relative(ROOT, source.fileName)}: ${node.name.getText(source)}`);
        removed++;
      }
    }
    if (cuts.size === 0) break;
    for (const [file, ranges] of cuts) {
      let text = readFileSync(file, 'utf8');
      for (const [from, to] of ranges.sort((a, b) => b[0] - a[0])) {
        text = text.slice(0, from) + text.slice(to);
      }
      writeFileSync(file, text);
    }
  }
  console.log(`${removed} removed`);
}

function drop() {
  const base = join(ROOT, 'src/app/i18n');
  const count = new Map(rest.map((key) => [key, 0]));
  for (const file of readdirSync(base, { recursive: true }).filter((f) => f.endsWith('.ts'))) {
    const path = join(base, file);
    const { text, found } = dropTexts(readFileSync(path, 'utf8'), rest);
    if (found.length > 0) {
      writeFileSync(path, text);
      found.forEach((key) => count.set(key, count.get(key) + 1));
    }
  }
  count.forEach((n, key) => console.log(`${key}: removed in ${n} languages`));
  process.exitCode = [...count.values()].includes(0) ? 1 : 0;
}

function serbianLatin() {
  const from = join(ROOT, 'src/app/i18n/sr');
  const to = join(ROOT, 'src/app/i18n/sr-Latn');
  const files = readdirSync(from).filter((f) => f.endsWith('.ts'));
  for (const old of readdirSync(to).filter((f) => f.endsWith('.ts') && !files.includes(f))) {
    rmSync(join(to, old));
  }
  for (const file of files) {
    writeFileSync(join(to, file), toLatinFile(readFileSync(join(from, file), 'utf8'), file));
  }
  spawnSync('pnpm', ['exec', 'prettier', '--write', `${relative(ROOT, to)}/*.ts`], { cwd: ROOT });
  console.log(`${files.length} files written`);
}

switch (command) {
  case 'missing':
    missing();
    break;
  case 'done': {
    const { ok, output } = spec({ I18N_DONE: '1' });
    console.log(ok ? 'src/app/i18n/source.json written' : output);
    process.exitCode = ok ? 0 : 1;
    break;
  }
  case 'prune':
    prune();
    break;
  case 'drop':
    drop();
    break;
  case 'sr-latn':
    serbianLatin();
    break;
  default:
    console.error('i18n.mjs missing [lang …] [--keys] | done | prune | drop <key …> | sr-latn');
    process.exitCode = 2;
}
