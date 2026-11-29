import { p } from './content.js';
import { demoPage } from './examples.js';
import { referenceLesson } from './catalog-page.js';

const r = (value, en, my) => [value, p(en, my)];
const group = (id, en, my, pages) => ({ id, title: p(en, my), pages });
const cards = '<div class="layout">\n  <div class="first">A</div>\n  <div class="second">B</div>\n  <div>C</div>\n</div>';
const flexBase = '.layout { display: flex; width: min(100%, 320px); border: 2px solid teal; box-sizing: border-box; }';
const gridBase = '.layout { display: grid; width: min(100%, 320px); border: 2px solid teal; box-sizing: border-box; }';
const tileStyle = '.layout > div { padding: 8px 12px; background: #def5f5; color: #123; border: 1px solid #81b9b5; box-sizing: border-box; }';

function property(layout, name, intro, rows, rules, result, body = cards, defaultValue) {
  const base = layout === 'flexbox' ? flexBase : gridBase;
  const defaults = defaultValue ? r(defaultValue,
    'Initial value or initial settings for this property.',
    'ဒီ property ရဲ့ မူလတန်ဖိုး သို့မဟုတ် မူလသတ်မှတ်ချက်ပါ။') : null;
  return referenceLesson({
    id: layout + '-' + name,
    title: name === 'grid' ? p('grid shorthand', 'grid shorthand') : p(name, name),
    intro,
    rows: defaults ? [defaults, ...rows] : rows,
    code: demoPage(name + ' example', body, [base, tileStyle, rules].join('\n')),
    expected: result,
    source: 'Web/CSS/Reference/Properties/' + name,
  });
}

const flex = (...args) => property('flexbox', ...args);
const grid = (...args) => property('grid', ...args);

function gapLonghand(layout, name, axis, sampleRules) {
  const isRow = name === 'row-gap';
  const intro = layout === 'grid'
    ? isRow ? p('Set the gap between grid rows.', 'Grid row တွေကြား အကွာအဝေး သတ်မှတ်ပါတယ်။')
      : p('Set the gap between grid columns.', 'Grid column တွေကြား အကွာအဝေး သတ်မှတ်ပါတယ်။')
    : isRow ? p('Set the row gap. In a row flex container this is the distance between flex lines. In a column flex container it separates items within a line.', 'row flex container မှာ flex လိုင်းတွေကြား အကွာအဝေးပါ။ column flex container မှာ လိုင်းတစ်လိုင်းထဲက item တွေကြား အကွာအဝေးပါ။')
      : p('Set the column gap. In a row flex container this separates items within a line. In a column flex container it separates wrapped lines.', 'row flex container မှာ လိုင်းတစ်လိုင်းထဲက item တွေကြား အကွာအဝေးပါ။ column flex container မှာ ခေါက်ဆင်းတဲ့ လိုင်းတွေကြား အကွာအဝေးပါ။');
  return property(layout, name, intro, [
    r('normal', 'The initial value resolves to zero in this layout.', 'ဒီ layout မှာ မူလတန်ဖိုးက သုညအဖြစ် တွက်ပါတယ်။'),
    r('16px', 'Uses a nonnegative length.', 'အနုတ်မပါတဲ့ အလျား သုံးပါတယ်။'),
    r('5%', 'Uses a percentage of the container’s content box on the gap axis.', 'သက်ဆိုင်ရာ axis ပေါ်က container content box အရွယ်ရဲ့ ရာခိုင်နှုန်းကို ယူပါတယ်။'),
  ], sampleRules + '\n.layout { ' + name + ': 16px; }',
  p('Change 16px to 0 and compare the spacing between ' + axis.en + '.', '16px ကို 0 ပြောင်းပြီး ' + axis.my + 'ကြား အကွာအဝေးကို နှိုင်းကြည့်ပါ။'));
}

const alignment = [
  r('start / end', 'Aligns to the logical start or end of the relevant axis.', 'သက်ဆိုင်ရာ axis ရဲ့ စတင်ဘက် ဒါမှမဟုတ် ဆုံးတဲ့ဘက်ကို ညှိပါတယ်။'),
  r('flex-start / flex-end', 'Follows the start or end of the flex axis. Reverse directions can change which edge this is.', 'Flex axis ရဲ့ အစ ဒါမှမဟုတ် အဆုံးကို လိုက်ပါတယ်။ reverse သုံးရင် ဘက်ပြောင်းနိုင်ပါတယ်။'),
  r('center', 'Centers the items or lines along the relevant axis.', 'သက်ဆိုင်ရာ axis တစ်လျှောက် အလယ်တည့်တည့်မှာ ထားပါတယ်။'),
];
const baselines = r('baseline / first baseline / last baseline',
  'Aligns first or last text baselines. baseline is the first-baseline form.',
  'စာသားရဲ့ ပထမ ဒါမှမဟုတ် နောက်ဆုံး baseline ကို ညှိပါတယ်။ baseline က first baseline နဲ့ တူပါတယ်။');
const overflow = r('safe center / unsafe center',
  'The safe modifier falls back to start when centering would cause overflow. Unsafe keeps the requested alignment. These modifiers apply to supported positional values.',
  'အလယ်ညှိရင် ဘောင်ကျော်မယ့်အခါ safe က start ဘက်ကို ပြောင်းညှိပါတယ်။ unsafe က ရွေးထားတဲ့အတိုင်း ထားပါတယ်။ ဒီ modifier တွေကို ပံ့ပိုးထားတဲ့ နေရာချတန်ဖိုးတွေနဲ့ တွဲသုံးပါ။');
const distribution = [
  r('space-between', 'Uses equal gaps between neighbors. The first and last sit at the edges when there is free space and more than one item or line.', 'နေရာပိုရှိပြီး item သို့မဟုတ် လိုင်း တစ်ခုထက်ပိုရင် အစနဲ့အဆုံးကို ဘောင်နားထားပြီး အတွင်းအကွာအဝေးတွေ တူပါတယ်။'),
  r('space-around', 'Uses equal interior gaps. Each outside gap is half as large.', 'အတွင်းအကွာအဝေးတွေ တူပြီး ဘောင်နားက အကွာအဝေးက တစ်ဝက်စီ ဖြစ်ပါတယ်။'),
  r('space-evenly', 'Makes the interior and outside gaps the same size.', 'Item တွေကြားနဲ့ ဘောင်အနားက အကွာအဝေးတွေ အားလုံး တူပါတယ်။'),
];

export const flexboxProperties = [
  group('flex-container-properties', 'Flex container properties', 'Flex Container မှာ သတ်မှတ်တဲ့ Property များ', [
    flex('display', p('Create the flex container on the parent. Its direct children become flex items.', 'Parent ကို flex container လုပ်လိုက်ရင် တိုက်ရိုက် child တွေက flex item ဖြစ်သွားပါတယ်။'), [
      r('flex / block flex', 'Creates a block-level flex container.', 'Block အဖြစ် နေရာယူတဲ့ flex container ဖြစ်ပါတယ်။'),
      r('inline-flex / inline flex', 'Creates a flex container that fits into the surrounding line.', 'အပြင်ဘက် စာကြောင်းထဲမှာ လိုင်းတူ ဆက်နေနိုင်တဲ့ flex container ဖြစ်ပါတယ်။'),
    ], '.layout { display: inline-flex; width: auto; }', p('A, B, and C share the line with the words after the flex container. Change to flex to see the words start below.', 'A၊ B နဲ့ C ရဲ့နောက်က စာသားက လိုင်းတူမှာ ပေါ်ပါမယ်။ flex ပြောင်းရင် စာသားက အောက်လိုင်း စပါမယ်။'), cards + '\n<span>After the container</span>'),

    flex('flex-direction', p('Choose the direction of the main axis. Direction follows the writing mode.', 'Main axis ဘယ်ဘက်ကို သွားမလဲ သတ်မှတ်ပါတယ်။ ဦးတည်ချက်က စာရေးပုံကို လိုက်ပါတယ်။'), [
      r('row', 'Follows the inline text direction. This is the default.', 'စာကြောင်းရေးတဲ့ ဦးတည်ချက်ကို လိုက်ပါတယ်။ မူလတန်ဖိုးပါ။'),
      r('row-reverse', 'Reverses the main axis of row.', 'row ရဲ့ main axis ဘက်ကို ပြောင်းပြန် လှည့်ပါတယ်။'),
      r('column', 'Follows the direction blocks stack, usually top to bottom.', 'Block တွေ စီတဲ့ဘက်ကို လိုက်ပါတယ်။ ပုံမှန်အားဖြင့် အပေါ်ကနေ အောက်ကို စီပါတယ်။'),
      r('column-reverse', 'Reverses the main axis of column.', 'column ရဲ့ main axis ဘက်ကို ပြောင်းပြန် လှည့်ပါတယ်။'),
    ], '.layout { flex-direction: row-reverse; gap: 6px; }', p('A starts at the right in this left-to-right example. Try column to stack the tiles.', 'ဘယ်ကညာ စာရေးတဲ့ ဒီနမူနာမှာ A က ညာဘက်က စပါတယ်။ ဒေါင်လိုက် စီချင်ရင် column စမ်းပါ။')),

    flex('flex-wrap', p('Allow the container to start new flex lines when items do not fit.', 'Item တွေ တစ်လိုင်းထဲ မဆံ့တဲ့အခါ နောက်လိုင်းဆင်းမလား သတ်မှတ်ပါတယ်။'), [
      r('nowrap', 'Uses a single flex line. This is the default.', 'တစ်လိုင်းတည်း သုံးပါတယ်။ မူလတန်ဖိုးပါ။'),
      r('wrap', 'Allows new lines in the normal cross-axis direction.', 'ပုံမှန် cross axis ဘက်ကို လိုင်းဆင်းနိုင်ပါတယ်။'),
      r('wrap-reverse', 'Wraps with the cross-start and cross-end sides swapped.', 'Cross axis အစနဲ့ အဆုံးကို လဲပြီး လိုင်းဆင်းပါတယ်။'),
    ], '.layout { flex-wrap: wrap; gap: 6px; }\n.layout > div { flex: 0 0 42%; }',
    p('C moves to a second line. Change wrap to nowrap to keep all items on one line.', 'C က ဒုတိယလိုင်း ဆင်းပါတယ်။ တစ်လိုင်းတည်းမှာ ထားဖို့ nowrap ပြောင်းပါ။')),

    flex('flex-flow', p('Set flex-direction and flex-wrap in one declaration. The keywords can appear in either order.', 'flex-direction နဲ့ flex-wrap ကို declaration တစ်ခုတည်းနဲ့ ရေးပါတယ်။ Keyword နှစ်ခုကို ရှေ့နောက်လဲ ရေးလို့ရပါတယ်။'), [
      r('row nowrap', 'The initial combination. Uses a single row.', 'မူလသတ်မှတ်ချက်ပါ။ အတန်းတစ်တန်းတည်း စီပါတယ်။'),
      r('row wrap', 'Lays out a row and allows further lines.', 'အတန်းလိုက် စီပြီး မဆံ့ရင် လိုင်းဆင်းနိုင်ပါတယ်။'),
      r('column wrap', 'Stacks items and can start a new column when height is constrained.', 'အပေါ်အောက် စီပြီး အမြင့်ကန့်သတ်ထားရင် column အသစ် စနိုင်ပါတယ်။'),
      r('wrap-reverse', 'Sets wrapping and resets the omitted direction to row.', 'Wrap ပုံကို သတ်မှတ်ပါတယ်။ မရေးထားတဲ့ direction က မူလ row ပြန်ဖြစ်ပါတယ်။'),
    ], '.layout { flex-flow: column wrap; height: 90px; gap: 6px; }\n.layout > div { flex: 0 0 37px; }',
    p('A and B stack in the first column, and C starts a new one. Change column to row to compare.', 'A နဲ့ B က ပထမ column မှာ အပေါ်အောက် စီပြီး C က column အသစ် စပါတယ်။ column ကို row ပြောင်းပြီး နှိုင်းကြည့်ပါ။')),

    flex('justify-content', p('Distribute remaining space along the main axis after flexible sizes and auto margins have been resolved.', 'Item အရွယ်နဲ့ auto margin သတ်မှတ်ပြီးမှ main axis ပေါ် ကျန်တဲ့နေရာလွတ်ကို ခွဲပါတယ်။'), [
      r('normal / stretch', 'In flex layout these behave like flex-start. Use flex-grow to let items expand.', 'Flex layout မှာ flex-start လို အလုပ်လုပ်ပါတယ်။ Item ကို ချဲ့ဖို့ flex-grow သုံးပါ။'),
      ...alignment, ...distribution,
      r('left / right', 'Aligns to a physical side when the main axis is parallel to the inline axis. Otherwise these behave like start.', 'Main axis နဲ့ inline axis အပြိုင်ဖြစ်ရင် ဘယ် သို့မဟုတ် ညာဘက်ကို ညှိပါတယ်။ အခြားအခါ start လို အလုပ်လုပ်ပါတယ်။'),
      overflow,
    ], '.layout { justify-content: space-between; }',
    p('A and C sit at opposite edges. Change to center to put the group in the middle.', 'A နဲ့ C က တစ်ဖက်စီ အစွန်းနားမှာ ရှိပါတယ်။ center ပြောင်းရင် အစုလိုက် အလယ်ရောက်ပါမယ်။'), cards, 'normal'),

    flex('align-items', p('Set the default cross-axis alignment for the items in each flex line.', 'Flex လိုင်းတစ်လိုင်းစီမှာ item တွေရဲ့ မူလ cross axis alignment ကို သတ်မှတ်ပါတယ်။'), [
      r('normal / stretch', 'In flex layout auto-sized items stretch across the line, within their minimum and maximum sizes.', 'Flex layout မှာ အရွယ် auto ဖြစ်တဲ့ item က min နဲ့ max အတွင်း လိုင်းအကျယ်အတိုင်း ဆန့်ပါတယ်။'),
      ...alignment,
      r('self-start / self-end', 'Uses the item’s own writing direction to choose its aligned edge.', 'Item ရဲ့ ကိုယ်ပိုင် စာရေးဦးတည်ချက်ကို ကြည့်ပြီး အစ ဒါမှမဟုတ် အဆုံးဘက်ကို ညှိပါတယ်။'),
      baselines, overflow,
    ], '.layout { min-height: 130px; gap: 6px; align-items: center; }',
    p('The three tiles sit at the vertical center of this row. Try stretch to fill the row height.', 'ဒီ row မှာ အကွက်တွေက အမြင့်အလယ်မှာ ရှိပါတယ်။ အမြင့်အပြည့်ယူစေဖို့ stretch ပြောင်းပါ။'), cards, 'normal'),

    flex('align-content', p('Align flex lines along the cross axis. Use wrapping and leave cross-axis space to see the result.', 'Flex လိုင်းတွေကို cross axis ပေါ်မှာ ညှိပါတယ်။ ရလဒ်မြင်ဖို့ wrap သုံးပြီး cross axis ပေါ်မှာ နေရာလွတ် ချန်ထားပါ။'), [
      r('normal / stretch', 'Stretches the flex lines to fill the available cross-axis space.', 'Cross axis ပေါ်က နေရာလွတ်အတိုင်း flex လိုင်းတွေကို ဆန့်ပါတယ်။'),
      ...alignment, ...distribution, baselines, overflow,
    ], '.layout { flex-wrap: wrap; align-content: space-between; gap: 6px; height: 160px; }\n.layout > div { flex: 0 0 42%; }',
    p('The two lines are pushed to opposite edges of the container. Change to center to bring the lines together.', 'လိုင်းနှစ်လိုင်း ဘောင်တစ်ဖက်စီ ကပ်နေပါတယ်။ center ပြောင်းရင် အလယ်မှာ နီးလာပါမယ်။'), cards, 'normal'),

    flex('gap', p('Add spacing between items and between flex lines. The shorthand sets row-gap followed by column-gap.', 'Item ကြားနဲ့ flex လိုင်းကြား အကွာအဝေး ပေးပါတယ်။ gap မှာ row-gap အရင်၊ column-gap နောက်က ရေးပါတယ်။'), [
      r('normal', 'The initial gap in a flex layout resolves to zero.', 'Flex layout ရဲ့ မူလ gap က သုညပါ။'),
      r('12px / 1rem', 'A single nonnegative length applies to both gaps.', 'အနုတ်မပါတဲ့ အလျားတစ်ခု ပေးရင် gap နှစ်ခုလုံးမှာ သုံးပါတယ်။'),
      r('8px 20px', 'Sets row-gap to 8px and column-gap to 20px. In a row flex container these separate lines and items respectively.', 'row-gap က 8px နဲ့ column-gap က 20px ပါ။ row flex container မှာ 8px က လိုင်းတွေကြား၊ 20px က item တွေကြား အကွာအဝေးပါ။'),
      r('5%', 'Percentages refer to the container size along the relevant axis. In flex layout an indefinite size can make the percentage gap resolve to zero.', 'သက်ဆိုင်ရာ axis ပေါ်က container အရွယ်ကို အခြေခံပါတယ်။ အရွယ် အတိအကျမသိရရင် flex layout မှာ percentage gap က သုည ဖြစ်နိုင်ပါတယ်။'),
    ], '.layout { flex-wrap: wrap; gap: 8px 20px; }\n.layout > div { flex: 0 0 42%; }',
    p('A and B have a wider gap between them than the two lines do. Try gap: 16px.', 'A နဲ့ B ကြားက လိုင်းနှစ်လိုင်းကြားထက် ပိုကျယ်ပါတယ်။ gap: 16px ပြောင်းစမ်းပါ။')),
    gapLonghand('flexbox', 'row-gap', p('flex lines', 'flex လိုင်းတွေ'), '.layout { flex-wrap: wrap; }\n.layout > div { flex: 0 0 42%; }'),
    gapLonghand('flexbox', 'column-gap', p('items', 'item တွေ'), '.layout { flex-wrap: wrap; }\n.layout > div { flex: 0 0 42%; }'),
  ]),
  group('flex-item-properties', 'Flex item properties', 'Flex Item မှာ သတ်မှတ်တဲ့ Property များ', [
    flex('flex-grow', p('Set how much an item takes from positive free space. The factor is a ratio, not a width.', 'နေရာပိုရင် item တစ်ခုစီ ဘယ်လောက် ချဲ့ယူမလဲ သတ်မှတ်ပါတယ်။ တန်ဖိုးက အကျယ်မဟုတ်ဘဲ အချိုးပါ။'), [
      r('0', 'The initial value. The item does not grow.', 'မူလတန်ဖိုးပါ။ Item က နေရာပိုကို မယူပါဘူး။'),
      r('1', 'Takes an equal share when other items also have a factor of 1.', 'တခြား item တွေလည်း 1 ဆို နေရာပိုကို အညီအမျှ ခွဲယူပါတယ်။'),
      r('2 / 0.5', 'Any nonnegative number is accepted. A factor of 2 requests twice the free space of a factor of 1 under typical equal constraints.', 'အနုတ်မပါတဲ့ ကိန်းပေးနိုင်ပါတယ်။ အကန့်အသတ်တူရင် 2 က 1 ထက် နေရာပို နှစ်ဆ ရပါတယ်။'),
    ], '.layout > div { flex-basis: 44px; flex-grow: 1; }\n.layout .first { flex-grow: 2; }', p('A gains twice the extra width of either neighbor. Its total width also includes the starting size.', 'A က ဘေးအကွက်တစ်ခုစီထက် နေရာပို နှစ်ဆရပါတယ်။ စုစုပေါင်းအကျယ်မှာ စတင်အရွယ်လည်း ပါပါတယ်။')),

    flex('flex-shrink', p('Set how much an item can shrink when the combined starting sizes exceed the space. The browser weights the factor by the flex base size.', 'Item တွေရဲ့ စတင်အရွယ်စုစုပေါင်းက ဆံ့တာထက် ကျော်ရင် ဘယ်လောက်ချုံ့နိုင်မလဲ သတ်မှတ်ပါတယ်။ Browser က factor နဲ့ စတင်အရွယ် နှစ်ခုလုံးကို ကြည့်ပါတယ်။'), [
      r('0', 'Prevents shrinkage from flex sizing. The line can overflow.', 'Flex က အဲဒီ item ကို မချုံ့ပါဘူး။ လိုင်းက ဘောင်ကျော်နိုင်ပါတယ်။'),
      r('1', 'The default shrink factor.', 'မူလ ချုံ့နှုန်းပါ။'),
      r('2 / 0.5', 'Another nonnegative factor. With equal starting sizes, 2 requests more shrinkage than 1.', 'အနုတ်မပါတဲ့ တခြား factor ပေးနိုင်ပါတယ်။ စတင်အရွယ် တူရင် 2 က 1 ထက် ပိုချုံ့ပါတယ်။'),
    ], '.layout { max-width: 260px; }\n.layout > div { flex-basis: 110px; min-width: 0; }\n.layout .first { flex-shrink: 0; }', p('A keeps its starting width while B and C shrink. Change A to flex-shrink: 2 and compare.', 'A က စတင်အကျယ်အတိုင်း ရှိပြီး B နဲ့ C က ချုံ့သွားပါမယ်။ A ကို flex-shrink: 2 ပြောင်းကြည့်ပါ။')),

    flex('flex-basis', p('Set the starting size along the main axis before the item grows or shrinks.', 'Item မချဲ့ခင်၊ မချုံ့ခင် main axis ပေါ်က စတင်အရွယ်ကို သတ်မှတ်ပါတယ်။'), [
      r('auto', 'Initial value. Uses width or height along the main axis, then falls back to content sizing if that size is auto.', 'မူလတန်ဖိုးပါ။ Main axis နဲ့ ကိုက်တဲ့ width ဒါမှမဟုတ် height ကို ယူပြီး အဲဒါက auto ဆို content အလိုက် တွက်ပါတယ်။'),
      r('content', 'Starts from the item’s intrinsic content size.', 'Item ထဲက အကြောင်းအရာရဲ့ သဘာဝအရွယ်နဲ့ စပါတယ်။'),
      r('0 / 80px / 25%', 'Sets a length or percentage. Percentages use the container’s inner main size and fall back to content if that size is indefinite.', 'အလျား ဒါမှမဟုတ် ရာခိုင်နှုန်း ပေးပါတယ်။ ရာခိုင်နှုန်းက container အတွင်းက main size ကို အခြေခံပြီး အတိအကျ မသိရရင် content ကို သုံးပါတယ်။'),
      r('min-content / max-content / fit-content', 'Uses an intrinsic sizing keyword. Check support for advanced sizing functions in the formal syntax.', 'Content ရဲ့ သဘာဝအရွယ်ကို အခြေခံတဲ့ keyword တွေပါ။ အသေးစိတ် sizing function တွေကို browser ပံ့ပိုးမှု စစ်ပါ။'),
    ], '.layout > div { flex: 0 0 54px; }\n.layout .first { flex-basis: 110px; }', p('A starts wider than B and C. Try 25% in place of 110px.', 'A ရဲ့ စတင်အကျယ်က B နဲ့ C ထက် ပိုကြီးပါတယ်။ 110px နေရာမှာ 25% စမ်းရေးပါ။')),

    flex('flex', p('Set flex-grow, flex-shrink, and flex-basis together on one item.', 'Item တစ်ခုမှာ flex-grow၊ flex-shrink နဲ့ flex-basis တန်ဖိုးတွေကို တစ်ခါတည်း သတ်မှတ်ပါတယ်။'), [
      r('initial / 0 1 auto', 'Starts from its normal size, can shrink, and does not grow.', 'ပုံမှန်အရွယ်နဲ့ စပါတယ်။ ချုံ့နိုင်ပြီး နေရာပိုကို မယူပါဘူး။'),
      r('auto / 1 1 auto', 'Starts from its normal size and can grow or shrink.', 'ပုံမှန်အရွယ်နဲ့ စပြီး ချဲ့လို့၊ ချုံ့လို့ ရပါတယ်။'),
      r('none / 0 0 auto', 'Keeps its normal size. It can neither grow nor shrink through flex sizing.', 'ပုံမှန်အရွယ်ယူပါတယ်။ Flex sizing က ထပ်မချဲ့၊ မချုံ့ပါဘူး။'),
      r('1', 'Sets grow and shrink to 1. Browsers use a 0% basis for the one-number form.', 'Grow နဲ့ shrink ကို 1 ပေးပါတယ်။ ဂဏန်းတစ်လုံးတည်းရေးရင် browser က basis ကို 0% သုံးပါတယ်။'),
      r('10em / min-content', 'A basis by itself sets both grow and shrink to 1.', 'Basis တန်ဖိုးသီးသန့် ရေးရင် grow နဲ့ shrink နှစ်ခုလုံး 1 ဖြစ်ပါတယ်။'),
      r('2 1 / 2 120px', 'With two values, the second is the shrink factor if it is a number, or the basis if it is a size.', 'တန်ဖိုးနှစ်ခုရေးရင် ဒုတိယက ဂဏန်းသက်သက်ဆို shrink factor ဖြစ်ပြီး အရွယ်တန်ဖိုးဆို basis ဖြစ်ပါတယ်။'),
      r('2 1 120px', 'Grow is 2, shrink is 1, and the starting size is 120px.', 'Grow 2၊ shrink 1၊ စတင်အရွယ် 120px ပါ။'),
    ], '.layout > div { flex: 1; }\n.layout .first { flex: 2; }', p('The tiles divide the available space, and A gets a larger share. Change A to flex: none and compare.', 'အကွက်တွေ နေရာလွတ်ကို ခွဲယူပြီး A က ပိုရပါတယ်။ A ကို flex: none ပြောင်းပြီး နှိုင်းပါ။')),

    flex('align-self', p('Override the container’s cross-axis alignment for one item.', 'Item တစ်ခုရဲ့ cross axis alignment ကို container မှာ သတ်မှတ်ထားတာနဲ့ ကွဲအောင် ပြောင်းနိုင်ပါတယ်။'), [
      r('auto', 'The initial value. Uses the container’s align-items value in normal flex layout.', 'မူလတန်ဖိုးပါ။ ပုံမှန် flex layout မှာ container ရဲ့ align-items ကို ယူပါတယ်။'),
      r('normal / stretch', 'Stretches the auto-sized item in flex layout.', 'Flex layout မှာ အရွယ် auto ဖြစ်တဲ့ item ကို ဆန့်ပါတယ်။'),
      ...alignment,
      r('self-start / self-end', 'Uses the aligned item’s own writing direction.', 'ညှိမယ့် item ရဲ့ ကိုယ်ပိုင် စာရေးဦးတည်ချက်ကို သုံးပါတယ်။'),
      baselines, overflow,
    ], '.layout { height: 140px; align-items: center; gap: 6px; }\n.layout .second { align-self: flex-end; }',
    p('B aligns at the bottom while A and C stay centered. Change B to auto to use the shared alignment.', 'A နဲ့ C က အလယ်မှာပဲ ရှိပြီး B က အောက်ခြေမှာ ရှိပါတယ်။ B ကို auto ပြောင်းရင် အားလုံးနဲ့ တူပါမယ်။')),

    flex('order', p('Change the visual arrangement of an item. Keep the HTML order meaningful for keyboard and screen reader users.', 'Item မြင်ရတဲ့ အစဉ်ကို ပြောင်းနိုင်ပါတယ်။ Keyboard နဲ့ screen reader သုံးသူအတွက် HTML အစဉ်ကို အဓိပ္ပာယ်ရှိအောင် ရေးပါ။'), [
      r('0', 'All items start in this order group. Ties use the source order.', 'မူလအားဖြင့် item အားလုံး 0 အုပ်စုမှာ ပါပါတယ်။ တန်ဖိုးတူရင် HTML အစဉ်ကို လိုက်ပါတယ်။'),
      r('-1', 'Places the item before the default group in visual order.', 'မြင်ရတဲ့အစဉ်မှာ မူလအုပ်စုရဲ့ ရှေ့မှာ ထားပါတယ်။'),
      r('1 / 2', 'Places the item after the default group. Integers are sorted from low to high.', 'မူလအုပ်စုနောက်မှာ ထားပါတယ်။ ကိန်းပြည့်တန်ဖိုးကို ငယ်စဉ်ကြီးလိုက် စီပါတယ်။'),
    ], '.layout { gap: 6px; }\n.layout .second { order: -1; }',
    p('B appears before A. Change -1 to 1 to place B at the end.', 'B က A ရဲ့ ရှေ့မှာ ပေါ်ပါတယ်။ -1 ကို 1 ပြောင်းရင် B က နောက်ဆုံးရောက်ပါမယ်။')),
  ]),
];

const trackValues = [
  r('120px / 25%', 'Sets a fixed length or a percentage of the relevant container size. A percentage can behave like auto when the size depends on its tracks.', 'ပုံသေ အလျား ဒါမှမဟုတ် သက်ဆိုင်ရာ container အရွယ်ရဲ့ ရာခိုင်နှုန်း ပေးပါတယ်။ Container အရွယ်က track ပေါ် ပြန်မူတည်ရင် ရာခိုင်နှုန်းက auto လို အလုပ်လုပ်နိုင်ပါတယ်။'),
  r('1fr / 2fr', 'Uses a fraction of the available space. A track with 2fr takes a twice-as-large share as 1fr when neither is limited by its minimum.', 'ကျန်တဲ့နေရာကို အချိုးနဲ့ ခွဲပါတယ်။ အနည်းဆုံးအရွယ်က မကန့်သတ်ရင် 2fr က 1fr ထက် နေရာနှစ်ဆ ယူပါတယ်။'),
  r('auto / min-content / max-content', 'Sizes the track from its items. min-content uses their minimum intrinsic contribution and max-content uses their maximum intrinsic contribution.', 'Track ထဲက item တွေရဲ့ သဘာဝအရွယ်နဲ့ တွက်ပါတယ်။ min-content က အနည်းဆုံး လိုအပ်တဲ့အရွယ်၊ max-content က အများဆုံး သဘာဝအရွယ်ကို အခြေခံပါတယ်။'),
  r('minmax(80px, 1fr)', 'Keeps the track at least 80px wide or tall and lets it share the remaining space.', 'Track ကို အနည်းဆုံး 80px ထားပြီး ကျန်တဲ့နေရာကို ခွဲယူနိုင်ပါတယ်။'),
  r('fit-content(180px)', 'Uses the content size with an upper limit of 180px when the automatic minimum allows it.', 'Content ရဲ့ အရွယ်ကို အခြေခံပြီး အနည်းဆုံးအရွယ်က ခွင့်ပြုရင် 180px ထက် မကျော်ပါဘူး။'),
];
const explicitTracks = [
  r('none', 'The initial value. This property declares no explicit tracks.', 'မူလတန်ဖိုးပါ။ ဒီ property က explicit track မသတ်မှတ်ပါဘူး။'),
  ...trackValues,
  r('repeat(3, 1fr)', 'Creates three tracks using the same size. auto-fit or auto-fill can repeat columns according to the available space.', '1fr အရွယ်တူ track သုံးခု ဖန်တီးပါတယ်။ auto-fit နဲ့ auto-fill က ရနိုင်တဲ့ နေရာအလိုက် column ထပ်ထည့်နိုင်ပါတယ်။'),
  r('subgrid', 'Uses the parent grid’s tracks on this axis for a grid item that is itself a grid container.', 'Grid item ကို grid container ထပ်လုပ်ထားရင် ဒီ axis မှာ parent grid ရဲ့ track ကို သုံးပါတယ်။'),
];
const lineValues = [
  r('auto', 'Uses automatic placement or the default span for that edge.', 'Browser ရဲ့ အလိုအလျောက် နေရာချမှု ဒါမှမဟုတ် မူလ span ကို သုံးပါတယ်။'),
  r('1 / 3', 'Starts at line 1 and ends at line 3, covering two tracks.', 'Line 1 ကစပြီး line 3 မှာ ဆုံးပါတယ်။ Track နှစ်ခု ဖုံးပါတယ်။'),
  r('2 / -1', 'Starts at line 2 and ends at the last line of the explicit grid.', 'Line 2 ကစပြီး explicit grid ရဲ့ နောက်ဆုံး line မှာ ဆုံးပါတယ်။'),
  r('1 / span 2', 'Starts at line 1 and spans two tracks.', 'Line 1 ကစပြီး track နှစ်ခု ယူပါတယ်။'),
  r('content-start / content-end', 'Uses named lines defined in the track list.', 'Track list ထဲမှာ ပေးထားတဲ့ line နာမည်တွေကို သုံးပါတယ်။'),
];
const gridTwo = '.layout { grid-template-columns: 1fr 1fr; grid-template-rows: 60px 60px; }';
function placementEdge(name, axis, starting) {
  const edge = starting ? 1 : 3;
  const side = starting ? p('start', 'စမယ့်') : p('end', 'ဆုံးမယ့်');
  const counterpart = name.replace(side.en, starting ? 'end' : 'start');
  return grid(name, p(
    'Set the ' + side.en + ' line for a grid item along its ' + axis.en + '.',
    'Grid item ရဲ့ ' + axis.my + ' ပေါ်မှာ ' + side.my + ' line ကို သတ်မှတ်ပါတယ်။',
  ), [
    r('auto', 'Lets the browser resolve this edge using auto-placement or the default span.', 'Browser က အလိုအလျောက် နေရာချတာ ဒါမှမဟုတ် မူလ span ကို သုံးပါတယ်။'),
    r(String(edge), 'Uses an explicit grid line. Negative numbers count backward from the end of the explicit grid.', 'Explicit grid line သုံးပါတယ်။ အနုတ်ဂဏန်းတွေက explicit grid ရဲ့ အဆုံးကနေ ပြန်ရေတွက်ပါတယ်။'),
    r('span 2', 'Spans two tracks from the opposite edge when that edge is known.', 'တစ်ဖက်အစွန်း သတ်မှတ်ထားရင် အဲဒီကနေ track နှစ်ခု ဖုံးပါတယ်။'),
    r('content', 'Uses a named grid line or the matching edge of an area named content.', 'နာမည်ပေးထားတဲ့ grid line ဒါမှမဟုတ် content area ရဲ့ သက်ဆိုင်ရာ အစွန်းကို သုံးပါတယ်။'),
  ], gridTwo + '\n.layout .first { ' + counterpart + ': ' + (4 - edge) + '; ' + name + ': ' + edge + '; }',
  p('A spans two tracks. Try changing this edge by one line to make it span one track.', 'A က track နှစ်ခု ယူပါတယ်။ ဒီအစွန်းကို line တစ်ခု ရွှေ့ပြီး track တစ်ခုပဲ ယူတာကို စမ်းပါ။'));
}

const gridRoom = '.layout { width: min(100%, 320px); height: 155px; grid-template-columns: 56px 56px; grid-template-rows: 45px 45px; gap: 6px; }';
const gridAlign = [
  r('normal', 'Behaves like stretch for most auto-sized grid items. Items with an intrinsic size or aspect ratio normally align to start.', 'အရွယ် auto ဖြစ်တဲ့ grid item အများစုမှာ stretch လို အလုပ်လုပ်ပါတယ်။ သဘာဝအရွယ် ဒါမှမဟုတ် aspect ratio ရှိရင် ပုံမှန် start ဘက်ကို ညှိပါတယ်။'),
  r('stretch', 'Fills the cell along the alignment axis when the item’s size on that axis is auto.', 'သက်ဆိုင်ရာ axis ပေါ်မှာ item အရွယ်က auto ဆို cell အပြည့် ဆန့်ပါတယ်။'),
  r('start / end / center', 'Aligns the item at the logical start, end, or center of its cell.', 'Cell ရဲ့ စဘက်၊ ဆုံးဘက် ဒါမှမဟုတ် အလယ်မှာ ညှိပါတယ်။'),
  r('self-start / self-end', 'Uses the item’s writing direction for the aligned edge.', 'Item ရဲ့ စာရေးဦးတည်ချက်ကို ကြည့်ပြီး အစ သို့မဟုတ် အဆုံးဘက်ကို ညှိပါတယ်။'),
  baselines, overflow,
];
const gridContentAlign = [
  r('normal / stretch', 'Auto-sized tracks can stretch into the remaining space.', 'Auto အရွယ် track တွေက နေရာပိုကို ယူပြီး ဆန့်နိုင်ပါတယ်။'),
  r('start / end / center', 'Aligns the grid tracks within the container.', 'Grid track အစုကို container အတွင်း အစ၊ အဆုံး ဒါမှမဟုတ် အလယ်မှာ ညှိပါတယ်။'),
  ...distribution, overflow,
];

export const gridProperties = [
  group('grid-container-properties', 'Grid container properties', 'Grid Container မှာ သတ်မှတ်တဲ့ Property များ', [
    grid('display', p('Create a grid container. Its direct children become grid items.', 'Grid container တစ်ခု ဖန်တီးပါ။ တိုက်ရိုက် child တွေက grid item ဖြစ်လာပါတယ်။'), [
      r('grid / block grid', 'Creates a block-level grid container.', 'အပြင်မှာ block အဖြစ် နေရာယူတဲ့ grid container ဖန်တီးပါတယ်။'),
      r('inline-grid / inline grid', 'Creates a grid container that sits inline with surrounding content.', 'အနားက စာသားနဲ့ လိုင်းတူနေနိုင်တဲ့ grid container ဖန်တီးပါတယ်။'),
    ], '.layout { display: inline-grid; width: auto; grid-template-columns: repeat(3, auto); }', p('The grid and the text after it share one line. Change to grid to see the text move below.', 'Grid နဲ့ နောက်က စာသား လိုင်းတူပါတယ်။ grid ပြောင်းရင် နောက်ကစာ အောက်လိုင်း ဆင်းသွားတာ မြင်ရပါမယ်။'), cards + '\n<span>After the grid</span>'),

    grid('grid-template-columns', p('Define the explicit columns. List track sizes from inline-start to inline-end.', 'Explicit column တွေကို သတ်မှတ်ပါ။ Track အရွယ်တွေကို inline axis အစကနေ အဆုံးအထိ စဉ်လိုက် ရေးပါတယ်။'), explicitTracks,
    '.layout { grid-template-columns: 1fr 2fr; gap: 6px; }', p('B has a wider column than A. Make both columns 1fr to give them equal space.', 'B ရဲ့ column က A ထက် ပိုကျယ်ပါတယ်။ အကျယ်တူချင်ရင် column နှစ်ခုလုံး 1fr ပေးပါ။')),

    grid('grid-template-rows', p('Define the explicit rows. The values are in block-axis order.', 'Explicit row တွေကို သတ်မှတ်ပါတယ်။ တန်ဖိုးတွေကို block axis အစဉ်အတိုင်း ရေးပါ။'), explicitTracks,
    '.layout { grid-template-columns: 1fr 1fr; grid-template-rows: 42px 76px; }', p('A and B occupy the shorter first row. C occupies the taller second row.', 'A နဲ့ B က ပိုတိုတဲ့ ပထမ row မှာ ရှိပြီး C က ပိုမြင့်တဲ့ ဒုတိယ row မှာ ရှိပါတယ်။')),

    grid('grid-template-areas', p('Draw the grid as named areas. Write each row in quotes and keep each area rectangular.', 'နာမည်ပေးထားတဲ့ area တွေနဲ့ grid ပုံဆွဲပါတယ်။ Row တစ်ခုစီကို quotation mark နဲ့ ရေးပြီး နာမည်တူအကွက်တွေကို စတုဂံပုံ ထားပါ။'), [
      r('none', 'The initial value. Creates no named areas.', 'မူလတန်ဖိုးပါ။ နာမည်ပေးထားတဲ့ area မဖန်တီးပါဘူး။'),
      r('"head head" "side main"', 'Two rows, with a heading area spanning both columns in row one.', 'Row နှစ်ခု ရှိပြီး ပထမ row မှာ head area က column နှစ်ခုလုံး ယူပါတယ်။'),
      r('"side ."', 'A dot is an empty cell.', 'အစက်က နာမည်မပေးထားတဲ့ အကွက်လွတ်ပါ။'),
    ], '.layout { grid-template-columns: 1fr 2fr; grid-template-areas: "head head" "side main"; }\n.first { grid-area: head; }\n.second { grid-area: side; }\n.layout > div:last-child { grid-area: main; }', p('A spans the heading row. B and C share the next row.', 'A က ပထမ row တစ်တန်းလုံး ယူပါတယ်။ B နဲ့ C က နောက် row မှာ နေရာခွဲယူပါတယ်။')),

    grid('grid-auto-columns', p('Size columns the browser creates outside the explicit column list.', 'Explicit column စာရင်းအပြင်ဘက်မှာ ထပ်ပေါ်လာတဲ့ column တွေရဲ့ အကျယ်ကို သတ်မှတ်ပါတယ်။'),
    [r('auto', 'The initial size for implicit columns.', 'အလိုအလျောက် ပေါ်လာတဲ့ column တွေရဲ့ မူလအရွယ်ပါ။'), ...trackValues],
    '.layout { grid-template-columns: 60px; grid-auto-columns: 92px; grid-auto-flow: column; }', p('A uses the explicit 60px column. B and C use the 92px implicit columns.', 'A က သတ်မှတ်ထားတဲ့ 60px column မှာ နေပါတယ်။ B နဲ့ C က ထပ်ပေါ်လာတဲ့ 92px column တွေမှာ နေပါတယ်။')),

    grid('grid-auto-rows', p('Size rows the browser creates outside the explicit row list.', 'Explicit row စာရင်းအပြင်ဘက်မှာ ထပ်ပေါ်လာတဲ့ row တွေရဲ့ အမြင့်ကို သတ်မှတ်ပါတယ်။'),
    [r('auto', 'The initial size for implicit rows.', 'အလိုအလျောက် ပေါ်လာတဲ့ row တွေရဲ့ မူလအရွယ်ပါ။'), ...trackValues],
    '.layout { grid-template-columns: 1fr 1fr; grid-template-rows: 42px; grid-auto-rows: 80px; }', p('C creates a second row that is 80px tall.', 'C ကြောင့် 80px မြင့်တဲ့ ဒုတိယ row တစ်ခု ထပ်ပေါ်ပါတယ်။')),

    grid('grid-auto-flow', p('Tell automatic placement whether to fill rows or columns first and whether to backfill gaps.', 'အလိုအလျောက် နေရာချတဲ့အခါ row အရင်ဖြည့်မလား၊ column အရင်ဖြည့်မလား၊ အရင်ကျန်တဲ့ အကွက်လွတ်ကို ပြန်ဖြည့်မလား သတ်မှတ်ပါတယ်။'), [
      r('row', 'The default. Fills rows and creates extra rows when needed.', 'မူလတန်ဖိုးပါ။ Row လိုက်ဖြည့်ပြီး လိုတဲ့အခါ row ထပ်လုပ်ပါတယ်။'),
      r('column', 'Fills columns and creates extra columns when needed.', 'Column လိုက်ဖြည့်ပြီး လိုတဲ့အခါ column ထပ်လုပ်ပါတယ်။'),
      r('dense / row dense / column dense', 'Can move later items into earlier gaps, changing the visual order. Keep the HTML order logical.', 'နောက်က item ကို အရင်ကျန်ခဲ့တဲ့ အကွက်လွတ်ထဲ ထည့်နိုင်လို့ မြင်ရတဲ့အစဉ် ပြောင်းနိုင်ပါတယ်။ HTML အစဉ်ကို ဖတ်ရလွယ်အောင် ထားပါ။'),
    ], '.layout { grid-template-columns: repeat(3, 1fr); grid-auto-flow: row dense; }\n.first, .second { grid-column: span 2; }', p('C fills the gap after A in the first row. Remove dense to see C stay after B.', 'C က ပထမ row မှာ A ရဲ့နောက် အကွက်လွတ်ကို ဖြည့်ပါတယ်။ dense ဖြုတ်ရင် C က B နောက်မှာ နေပါတယ်။')),

    grid('grid-template', p('Set the explicit rows, columns, and optionally named areas in one declaration.', 'Explicit row၊ column နဲ့ လိုအပ်ရင် နာမည်ပေးထားတဲ့ area ကို declaration တစ်ခုတည်းနဲ့ သတ်မှတ်ပါတယ်။'), [
      r('none', 'Clears all three explicit template properties.', 'Explicit template property သုံးခုလုံးကို ရှင်းပါတယ်။'),
      r('40px 70px / 1fr 2fr', 'Rows go before the slash and columns go after it.', 'Slash ရှေ့မှာ row အရွယ်၊ နောက်မှာ column အရွယ် ရေးပါတယ်။'),
      r('"head head" 40px "side main" 70px / 1fr 2fr', 'Combines an area map with row heights and column widths.', 'Area ပုံစံ၊ row အမြင့်နဲ့ column အကျယ်ကို တွဲရေးပါတယ်။'),
    ], '.layout { grid-template: 40px 70px / 1fr 2fr; }', p('The second row is taller and the second column is wider.', 'ဒုတိယ row က ပိုမြင့်ပြီး ဒုတိယ column က ပိုကျယ်ပါတယ်။')),

    grid('grid', p('Set explicit or implicit grid properties. The shorthand resets omitted template and auto-placement properties to their initial settings.', 'Explicit grid သို့မဟုတ် implicit grid ကို တစ်ကြောင်းတည်း သတ်မှတ်ပါတယ်။ မရေးခဲ့တဲ့ template နဲ့ auto-placement property တွေကို မူလတန်ဖိုး ပြန်ထားပါတယ်။'), [
      r('none', 'Resets the grid template and implicit settings.', 'Grid template နဲ့ implicit သတ်မှတ်ချက်တွေကို မူလအတိုင်း ပြန်ထားပါတယ်။'),
      r('40px 70px / 1fr 2fr', 'Sets explicit rows and columns, like grid-template.', 'grid-template လို explicit row နဲ့ column သတ်မှတ်ပါတယ်။'),
      r('auto-flow 60px / 1fr 1fr', 'Fills rows and uses 60px for implicit rows with two explicit columns.', 'Explicit column နှစ်ခုနဲ့ row လိုက်ဖြည့်ပါတယ်။ ထပ်ပေါ်တဲ့ row တွေက 60px မြင့်ပါတယ်။'),
      r('60px 60px / auto-flow 80px', 'Fills columns and uses 80px for implicit columns with two explicit rows.', 'Explicit row နှစ်ခုနဲ့ column လိုက်ဖြည့်ပါတယ်။ ထပ်ပေါ်တဲ့ column အကျယ်က 80px ပါ။'),
    ], '.layout { grid: auto-flow 60px / 1fr 1fr; }', p('There are two columns, and each new row is 60px tall.', 'Column နှစ်ခုရှိပြီး ထပ်ပေါ်လာတဲ့ row တစ်ခုစီက 60px မြင့်ပါတယ်။')),

    grid('gap', p('Set the spaces between grid rows and columns. Gaps sit between tracks.', 'Grid row တွေကြားနဲ့ column တွေကြား အကွာအဝေး သတ်မှတ်ပါတယ်။ Gap က track တွေကြားမှာ ရှိပါတယ်။'), [
      r('normal', 'The initial gap resolves to zero for grid layout.', 'Grid layout မှာ မူလ gap က သုညပါ။'),
      r('12px', 'Uses the same nonnegative length between rows and between columns.', 'Row ကြားနဲ့ column ကြားမှာ တူညီတဲ့ အနုတ်မပါတဲ့ အလျား ပေးပါတယ်။'),
      r('8px 20px', 'Sets row-gap first and column-gap second.', 'ပထမတန်ဖိုးက row-gap ဖြစ်ပြီး ဒုတိယက column-gap ပါ။'),
      r('5%', 'Uses a percentage of the content box along the relevant axis. Intrinsic sizing can treat a cyclic percentage as zero first.', 'သက်ဆိုင်ရာ axis ပေါ်က content box အရွယ်ရဲ့ ရာခိုင်နှုန်းကို ယူပါတယ်။ အရွယ်တွေ အပြန်အလှန် မူတည်နေချိန်မှာ ပထမဆုံး သုညအဖြစ် တွက်နိုင်ပါတယ်။'),
    ], gridTwo + '\n.layout { gap: 8px 20px; }', p('Column spacing is larger than row spacing. Change to gap: 12px to make them equal.', 'Column ကြားက row ကြားထက် ပိုကျယ်ပါတယ်။ တူချင်ရင် gap: 12px ပြောင်းပါ။')),

    gapLonghand('grid', 'row-gap', p('rows', 'row တွေ'), gridTwo),
    gapLonghand('grid', 'column-gap', p('columns', 'column တွေ'), gridTwo),

    grid('justify-items', p('Set the default inline-axis alignment of items in their cells. This is left-to-right or right-to-left in horizontal writing modes.', 'Cell အတွင်း item တွေရဲ့ inline axis alignment ကို အားလုံးအတွက် သတ်မှတ်ပါတယ်။ အလျားလိုက် စာရေးပုံမှာ ဘယ်ညာ axis ပါ။'),
    [...gridAlign, r('left / right', 'Uses a physical side. legacy values support inherited horizontal alignment for legacy markup.', 'ဘယ်၊ ညာ တိတိကျကျ ညှိပါတယ်။ legacy တန်ဖိုးတွေက ရှေး markup ရဲ့ အလျားလိုက် alignment ဆက်ယူနိုင်ဖို့ သုံးပါတယ်။')],
    gridTwo + '\n.layout { justify-items: center; }', p('A, B, and C sit at the horizontal centers of their cells.', 'A၊ B နဲ့ C က သူတို့ cell ရဲ့ ဘယ်ညာအလယ်မှာ ရှိပါတယ်။')),

    grid('align-items', p('Set the default block-axis alignment of items within their cells.', 'Cell အတွင်း item တွေရဲ့ block axis alignment ကို အားလုံးအတွက် သတ်မှတ်ပါတယ်။'), gridAlign,
    gridTwo + '\n.layout { align-items: center; }', p('Each tile is centered vertically in its cell in this writing mode.', 'ဒီစာရေးပုံမှာ အကွက်တိုင်း သူ့ cell ရဲ့ အပေါ်အောက် အလယ်မှာ ရှိပါတယ်။')),

    grid('justify-content', p('Position the grid columns together on the inline axis when the grid is narrower than its container.', 'Grid column အစုက container ထက် ကျဉ်းတဲ့အခါ inline axis ပေါ်မှာ column အစုကို နေရာချပါတယ်။'),
    [...gridContentAlign, r('left / right', 'Aligns the tracks to a physical side along a horizontal axis.', 'အလျားလိုက် axis ပေါ်မှာ track အစုကို ဘယ် သို့မဟုတ် ညာဘက် တိတိကျကျ ညှိပါတယ်။')],
    gridRoom + '\n.layout { justify-content: space-between; }', p('The two columns sit at opposite horizontal edges.', 'Column နှစ်ခုက အလျားလိုက် တစ်ဖက်စီ အစွန်းနားမှာ ရှိပါတယ်။')),

    grid('align-content', p('Position the grid rows together on the block axis when the grid is shorter than its container.', 'Grid row အစုက container ထက် ပိုတိုတဲ့အခါ block axis ပေါ်မှာ row အစုကို နေရာချပါတယ်။'),
    [...gridContentAlign, baselines],
    gridRoom + '\n.layout { align-content: end; }', p('Both rows sit near the bottom of the container in this horizontal writing mode.', 'ဒီအလျားလိုက် စာရေးပုံမှာ row နှစ်ခုလုံး container အောက်နား ရောက်ပါတယ်။')),

    grid('place-items', p('Set align-items and justify-items together on the container.', 'Container မှာ align-items နဲ့ justify-items ကို တစ်ခါတည်း သတ်မှတ်ပါတယ်။'), [
      r('center', 'Applies center to both axes.', 'Axis နှစ်ခုလုံး အလယ်ညှိပါတယ်။'),
      r('start end', 'Sets align-items to start and justify-items to end.', 'align-items က start၊ justify-items က end ဖြစ်ပါတယ်။'),
      r('stretch', 'Stretches auto-sized items on both axes.', 'အရွယ် auto ဖြစ်တဲ့ item ကို axis နှစ်ခုလုံးမှာ ဆန့်ပါတယ်။'),
    ], gridTwo + '\n.layout { place-items: center; }', p('All tiles are centered in both directions in their cells.', 'အကွက်အားလုံး သူတို့ cell ရဲ့ ဘယ်ညာ၊ အပေါ်အောက် အလယ်မှာ ရှိပါတယ်။')),

    grid('place-content', p('Set align-content and justify-content together for the tracks inside the container.', 'Container အတွင်းက track အစုအတွက် align-content နဲ့ justify-content ကို တစ်ခါတည်း သတ်မှတ်ပါတယ်။'), [
      r('center', 'Centers the entire grid on both axes.', 'Grid အစုကို axis နှစ်ခုလုံး အလယ်ညှိပါတယ်။'),
      r('end space-between', 'Sets block-axis alignment to end and distributes inline-axis free space between tracks.', 'Block axis အဆုံးဘက် ညှိပြီး inline axis မှာ track ကြား နေရာပိုကို ခွဲပေးပါတယ်။'),
    ], gridRoom + '\n.layout { place-content: center; }', p('The grid of tracks sits in the middle of its outer border.', 'Track အစုက container ဘောင်ရဲ့ အလယ်မှာ ရှိပါတယ်။')),
  ]),
  group('grid-item-properties', 'Grid item properties', 'Grid Item မှာ သတ်မှတ်တဲ့ Property များ', [
    grid('grid-column', p('Choose where an item starts and ends along the columns. This shorthand sets grid-column-start and grid-column-end.', 'Column တွေတစ်လျှောက် item ရဲ့ စမယ့် line နဲ့ ဆုံးမယ့် line ကို ရွေးပါတယ်။ grid-column-start နဲ့ grid-column-end ကို တစ်ခါတည်း သတ်မှတ်ပါတယ်။'),
    lineValues, gridTwo + '\n.layout .first { grid-column: 1 / 3; }', p('A spans both columns. B and C sit in the next row.', 'A က column နှစ်ခုလုံး ယူပါတယ်။ B နဲ့ C က နောက် row မှာ ရှိပါတယ်။')),

    grid('grid-row', p('Choose where an item starts and ends along the rows. This shorthand sets grid-row-start and grid-row-end.', 'Row တွေတစ်လျှောက် item ရဲ့ စမယ့် line နဲ့ ဆုံးမယ့် line ကို ရွေးပါတယ်။ grid-row-start နဲ့ grid-row-end ကို တစ်ခါတည်း သတ်မှတ်ပါတယ်။'),
    lineValues, gridTwo + '\n.layout .first { grid-row: 1 / 3; }', p('A spans both rows on the left. B and C stay in the right column.', 'A က ဘယ်ဘက် row နှစ်ခုလုံး ယူပြီး B နဲ့ C က ညာဘက် column မှာ ရှိပါတယ်။')),

    placementEdge('grid-column-start', p('columns', 'column axis'), true),
    placementEdge('grid-column-end', p('columns', 'column axis'), false),
    placementEdge('grid-row-start', p('rows', 'row axis'), true),
    placementEdge('grid-row-end', p('rows', 'row axis'), false),

    grid('grid-area', p('Place one item in a named area or set all four placement edges.', 'Item တစ်ခုကို နာမည်ပေးထားတဲ့ area မှာ ထားနိုင်သလို ဘောင်လေးဖက်ကို တန်ဖိုးနဲ့လည်း သတ်မှတ်နိုင်ပါတယ်။'), [
      r('head', 'Uses the area named head in grid-template-areas.', 'grid-template-areas ထဲက head area မှာ နေရာချပါတယ်။'),
      r('1 / 1 / 2 / 3', 'The order is row-start, column-start, row-end, column-end.', 'row-start၊ column-start၊ row-end၊ column-end အစဉ်အတိုင်း ရေးပါတယ်။'),
      r('auto', 'Lets the automatic placement algorithm find the item’s position.', 'Browser က item နေရာကို အလိုအလျောက် ရှာပါတယ်။'),
    ], gridTwo + '\n.layout .first { grid-area: 1 / 1 / 2 / 3; }', p('A occupies the first row across both columns.', 'A က ပထမ row မှာ column နှစ်ခုလုံး ယူပါတယ်။')),

    grid('justify-self', p('Override the inline-axis alignment for one grid item.', 'Grid item တစ်ခုတည်းရဲ့ inline axis alignment ကို ပြောင်းပါတယ်။'),
    [r('auto', 'Uses the container’s justify-items alignment in normal grid layout.', 'ပုံမှန် grid layout မှာ container ရဲ့ justify-items ကို ယူပါတယ်။'), ...gridAlign],
    gridTwo + '\n.layout .second { justify-self: end; }', p('B hugs the inline end of its cell. A and C keep the default alignment.', 'B က သူ့ cell ရဲ့ inline axis အဆုံးနား ကပ်ပါတယ်။ A နဲ့ C က မူလ alignment အတိုင်းပါ။')),

    grid('align-self', p('Override the block-axis alignment for one grid item.', 'Grid item တစ်ခုတည်းရဲ့ block axis alignment ကို ပြောင်းပါတယ်။'),
    [r('auto', 'Uses the container’s align-items alignment in normal grid layout.', 'ပုံမှန် grid layout မှာ container ရဲ့ align-items ကို ယူပါတယ်။'), ...gridAlign],
    gridTwo + '\n.layout .second { align-self: end; }', p('B sits at the bottom of its cell in this writing mode.', 'ဒီစာရေးပုံမှာ B က သူ့ cell ရဲ့ အောက်ခြေမှာ ရှိပါတယ်။')),

    grid('place-self', p('Set align-self and justify-self together for one item.', 'Item တစ်ခုတည်းအတွက် align-self နဲ့ justify-self ကို တစ်ခါတည်း ရေးပါတယ်။'), [
      r('auto', 'Uses the alignment set by the container on both axes.', 'Axis နှစ်ခုလုံးမှာ container ရဲ့ alignment ကို ယူပါတယ်။'),
      r('center', 'Centers this item within the cell on both axes.', 'ဒီ item တစ်ခုတည်းကို cell ရဲ့ ဘယ်ညာ၊ အပေါ်အောက် အလယ်မှာ ထားပါတယ်။'),
      r('end start', 'Aligns the item at block-end and inline-start.', 'Block axis အဆုံးနဲ့ inline axis အစဘက်ကို ညှိပါတယ်။'),
    ], gridTwo + '\n.layout .second { place-self: end start; }', p('B sits at the lower-left corner of its cell in this left-to-right example.', 'ဘယ်ကညာ စာရေးတဲ့ ဒီနမူနာမှာ B က သူ့ cell အောက်ဘယ်ထောင့်မှာ ရှိပါတယ်။')),

    grid('order', p('Change the order the grid uses for automatic placement. Keep the source order logical for reading and keyboard navigation.', 'Grid က အလိုအလျောက် နေရာချတဲ့အစဉ်ကို ပြောင်းပါတယ်။ ဖတ်ရလွယ်ပြီး keyboard နဲ့ ရွှေ့ရလွယ်ဖို့ HTML အစဉ်ကို သေချာရေးပါ။'), [
      r('0', 'The default order group. Items with the same value keep their source order.', 'မူလအုပ်စုပါ။ တန်ဖိုးတူရင် HTML အစဉ်ကို လိုက်ပါတယ်။'),
      r('-1 / 1', 'Negative values move before the default group and positive values after it for automatic placement.', 'အလိုအလျောက် နေရာချချိန် အနုတ်တန်ဖိုးက မူလအုပ်စုရှေ့၊ အပေါင်းတန်ဖိုးက မူလအုပ်စုနောက်မှာ ရောက်ပါတယ်။'),
    ], gridTwo + '\n.layout .second { order: -1; }', p('B is placed in the first cell, then A and C.', 'B က ပထမ cell မှာ နေရာယူပါတယ်။ ပြီးမှ A နဲ့ C လိုက်ပါတယ်။')),
  ]),
];
