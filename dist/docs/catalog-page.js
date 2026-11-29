import { p, page, part } from './content.js';
import { example, mdn } from './examples.js';

const headings = {
  syntax: p('Syntax and values', 'ရေးပုံနဲ့ သုံးလို့ရတဲ့ တန်ဖိုးများ'),
  options: p('Attributes and behavior', 'Attribute နဲ့ အလုပ်လုပ်ပုံ'),
  example: p('Try the example', 'နမူနာကို စမ်းကြည့်ပါ'),
  value: p('Value or syntax', 'တန်ဖိုး သို့မဟုတ် ရေးပုံ'),
  effect: p('What it does', 'အလုပ်လုပ်ပုံ'),
};
const inlineCode = value => '`' + value + '`';

export function referenceLesson({ id, title, intro, rows, code, expected, source, notes, input = false }) {
  const table = language => [['table', [
    [headings.value[language], headings.effect[language]],
    ...rows.map(([value, definition]) => [inlineCode(value), definition[language]]),
  ]]];
  const explanation = {
    ...part('values', input ? headings.options : headings.syntax, p('', '')),
    blocks: p(table('en'), table('my')),
  };
  const sample = example('example', headings.example, notes ?? p('', ''), code, expected, null);
  if (!notes) sample.blocks = p([], []);
  return page(id, title, intro, [explanation, sample], [['MDN · ' + title.en, mdn + source]]);
}
