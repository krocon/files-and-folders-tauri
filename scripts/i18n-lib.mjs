// Pure helpers of scripts/i18n.mjs (design 091 E4, E7).
import ts from 'typescript';

const PAIRS = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ђ: 'đ', е: 'e', ж: 'ž', з: 'z', и: 'i',
  ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm', н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', ћ: 'ć', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'č', џ: 'dž', ш: 'š',
}; // prettier-ignore

const isUpper = (ch) => ch !== undefined && /\p{Lu}/u.test(ch);

/** "Љубав" → "Ljubav", "ЉУБАВ" → "LJUBAV": two letters follow the case of the word. */
function wordToLatin(word) {
  const chars = [...word];
  // "русский", "українська": the name of another language stays as it is written there
  if (chars.some((ch) => PAIRS[ch.toLowerCase()] === undefined)) {
    return word;
  }
  return chars
    .map((ch, i) => {
      const latin = PAIRS[ch.toLowerCase()];
      if (!isUpper(ch)) {
        return latin;
      }
      const whole = isUpper(chars[i + 1] ?? chars[i - 1]);
      return whole ? latin.toUpperCase() : latin[0].toUpperCase() + latin.slice(1);
    })
    .join('');
}

export function toLatin(text) {
  return text.replace(/\p{Script=Cyrillic}+/gu, wordToLatin);
}

/** A source file of `src/app/i18n/sr/` as that of `sr-Latn`. */
export function toLatinFile(source, name) {
  const note = `// Made from ../sr/${name} by \`pnpm i18n:sr-latn\` – change the Cyrillic text instead.\n`;
  // plural forms and dates of the other script
  return note + toLatin(source).replace(/\b(forms|localeFor)\('sr'\)/g, "$1('sr-Latn')");
}

/**
 * `source` without the texts named in `keys` (`ops.conflictDefaults.skip`: catalog, then the way
 * to the text); English is shown for them again. Returns the keys it found, too.
 */
export function dropTexts(source, keys) {
  const file = ts.createSourceFile('x.ts', source, ts.ScriptTarget.Latest, true);
  const cuts = [];
  const found = [];
  for (const statement of file.statements.filter(ts.isVariableStatement)) {
    for (const { name, initializer } of statement.declarationList.declarations) {
      for (const key of keys) {
        const [catalog, ...way] = key.split('.');
        let node = catalog === name.getText(file) ? { initializer } : undefined;
        for (const step of way) {
          const at = node?.initializer;
          node = at && ts.isObjectLiteralExpression(at) ? at.properties.find((p) => named(p) === step) : undefined; // prettier-ignore
        }
        if (node && way.length > 0) {
          cuts.push([node.pos, source[node.end] === ',' ? node.end + 1 : node.end]);
          found.push(key);
        }
      }
    }
  }
  let text = source;
  for (const [from, to] of cuts.sort((a, b) => b[0] - a[0])) {
    text = text.slice(0, from) + text.slice(to);
  }
  return { text, found };
}

const named = (property) =>
  property.name && 'text' in property.name ? property.name.text : undefined;
