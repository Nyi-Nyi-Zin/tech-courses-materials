import { p, page } from './content.js';
import { demoPage, mdn } from './examples.js';
import { referenceLesson } from './catalog-page.js';

const ref = 'Web/CSS/Reference/Selectors/';
const row = (syntax, en, my) => [syntax, p(en, my)];
const group = (id, en, my, pages, intro) => ({ id, title: p(en, my), pages, intro });
const paragraphs = '<p class="notice">Registration opens Monday.</p>\n<p id="location">Meet in Room 2.</p>\n<h2>Workshop</h2>';
const nested = '<section>\n  <p>Direct child</p>\n  <div><p>Nested paragraph</p></div>\n</section>\n<p>Outside the section</p>';
const siblings = '<section>\n  <h2>Workshop</h2>\n  <p>Registration opens Monday.</p>\n  <hr>\n  <p>Bring a notebook.</p>\n</section>\n<p>Outside the section.</p>';
const items = '<ul>\n  <li>Check in</li>\n  <li>Pick up materials</li>\n  <li>Find a seat</li>\n  <li>Start the activity</li>\n</ul>';
const buttons = '<button type="button">Open schedule</button>\n<button type="button" disabled>Unavailable</button>';
const css = (id, title, subtitle, rows, rule, body, result, doc = id) => referenceLesson({
  id: 'selector-' + id, title, intro: subtitle, rows, code: demoPage(title.en, body, rule),
  expected: result, source: ref + doc,
});

export const selectorOverview = page('selectors', p('CSS Selectors', 'CSS Selector များ'), p(
  'A CSS selector tells the browser which elements a rule applies to. The main groups below include five basic selectors, selector lists, combinators, pseudo-classes, and pseudo-elements. Combinators express relationships, while pseudo-classes and pseudo-elements each contain many individual selectors.',
  'CSS selector က CSS rule ကို ဘယ် element တွေမှာ သုံးရမလဲ သတ်မှတ်ပါတယ်။ အောက်မှာ အခြေခံ selector ၅ မျိုး၊ selector list၊ combinator၊ pseudo-class နဲ့ pseudo-element ဆိုပြီး စုထားပါတယ်။ Combinator က element တွေကြား ဆက်နွှယ်ပုံကို ကြည့်ပြီး pseudo-class နဲ့ pseudo-element အုပ်စုတွေထဲမှာ selector အမျိုးအစားတွေ ထပ်ရှိပါတယ်။',
), [], [['MDN · CSS selectors', mdn + ref]]);

export const selectors = [
  group('basic-selectors', 'Basic selectors (5)', 'အခြေခံ Selector (၅) မျိုး', [
    css('universal', p('Universal Selector (*)', 'Universal Selector (*)'), p(
      'Use * to match any element. Combine it with another selector to limit the match to one part of the page.',
      '* က မည်သည့် element ကိုမဆို ရွေးနိုင်ပါတယ်။ တစ်နေရာတည်းမှာ သုံးချင်ရင် တခြား selector နဲ့ တွဲရေးပါ။',
    ), [
      row('*', 'Matches all elements in the current context.', 'သက်ဆိုင်ရာ နေရာအတွင်း element အားလုံးကို ရွေးပါတယ်။'),
      row('.panel *', 'Matches every descendant of an element with class panel, at any depth.', 'panel class ပါတဲ့ element အတွင်း အဆင့်တိုင်းက element အားလုံးကို ရွေးပါတယ်။'),
    ], '.panel * { outline: 1px dashed teal; outline-offset: 2px; }',
    '<section class="panel"><h2>Workshop</h2><p>Bring a <strong>notebook</strong>.</p></section>\n<p>Outside the panel.</p>',
    p('The heading, paragraph, and bold word inside the panel have outlines. The final paragraph stays unchanged.', 'Panel ထဲက ခေါင်းစဉ်၊ စာပိုဒ်နဲ့ စာလုံးထူမှာ outline ပေါ်ပါတယ်။ အပြင်က စာပိုဒ်က ပုံမှန်အတိုင်းပါ။'),
    'Universal_selector'),

    css('type', p('Type Selector', 'Tag နာမည်နဲ့ ရွေးခြင်း (Type Selector)'), p(
      'A type selector matches elements by their tag name.',
      'Type selector က element ကို tag နာမည်ကြည့်ပြီး ရွေးပါတယ်။',
    ), [row('p', 'Matches paragraph elements.', 'စာပိုဒ် <p> တွေကို ရွေးပါတယ်။'), row('h2', 'Matches level-two headings.', '<h2> ခေါင်းစဉ်တွေကို ရွေးပါတယ်။')],
    'p { color: teal; }', paragraphs, p('Both paragraphs turn teal. Change p to h2 to style the heading.', 'စာပိုဒ်နှစ်ခုလုံး စိမ်းပြာရောင် ဖြစ်ပါမယ်။ ခေါင်းစဉ်ကို ပြင်ချင်ရင် p ကို h2 ပြောင်းကြည့်ပါ။'), 'Type_selector'),

    css('class', p('Class Selector (.)', 'Class Selector (.)'), p(
      'Use a dot before a class name. You can reuse a class on several elements and give an element several classes.',
      'Class နာမည်ရှေ့မှာ အစက်ရေးပါ။ Class တစ်ခုကို element အများကြီးမှာ သုံးနိုင်သလို element တစ်ခုကို class အများကြီးလည်း ပေးနိုင်ပါတယ်။',
    ), [row('.notice', 'Matches an element with notice in its class list.', 'class ထဲမှာ notice ပါတဲ့ element ကို ရွေးပါတယ်။'), row('p.notice', 'Matches paragraphs with the notice class.', 'notice class ပါတဲ့ <p> ကိုပဲ ရွေးပါတယ်။'), row('.notice.urgent', 'Matches elements that have both classes.', 'notice နဲ့ urgent class နှစ်ခုလုံးပါတဲ့ element ကို ရွေးပါတယ်။')],
    '.notice { color: teal; }\n.notice.urgent { font-weight: bold; }', '<p class="notice urgent">Bring your ID.</p>\n<p class="notice">Doors open at 9.</p>\n<p>Parking is free.</p>',
    p('Two paragraphs turn teal. Only the paragraph with both classes is bold.', 'စာပိုဒ်နှစ်ခု စိမ်းပြာရောင်ဖြစ်ပြီး class နှစ်မျိုးလုံးပါတဲ့ စာပိုဒ်တစ်ခုတည်း စာလုံးထူပါမယ်။'), 'Class_selectors'),

    css('id', p('ID Selector (#)', 'ID Selector (#)'), p(
      'Use # before an ID. Give each ID to just one element in the document.',
      'ID နာမည်ရှေ့မှာ # ထည့်ပါ။ ID တန်ဖိုးတစ်ခုကို document ထဲက element တစ်ခုမှာပဲ သုံးပါ။',
    ), [row('#location', 'Matches the element with id="location".', 'id="location" ပါတဲ့ element ကို ရွေးပါတယ်။'), row('p#location', 'Matches that ID only if the element is a paragraph.', 'အဲဒီ ID ပါပြီး <p> လည်း ဖြစ်မှ ရွေးပါတယ်။')],
    '#location { color: teal; font-weight: bold; }', paragraphs, p('Only the room location changes.', 'Room 2 လို့ ရေးထားတဲ့ စာပိုဒ်တစ်ခုတည်း ပြောင်းပါမယ်။'), 'ID_selectors'),

    css('attribute', p('Attribute Selector ([…])', 'Attribute Selector ([…])'), p(
      'Use brackets to match an attribute by its presence or by a pattern in its value.',
      'Attribute ပါမပါ ဒါမှမဟုတ် တန်ဖိုး ဘယ်လိုရှိလဲ ကြည့်ပြီး ရွေးဖို့ [ ] သုံးပါ။',
    ), [
      row('[required]', 'The attribute exists.', 'required attribute ပါပါတယ်။'),
      row('[type="email"]', 'The value is email.', 'type တန်ဖိုးက email ဖြစ်ပါတယ်။'),
      row('[class~="notice"]', 'notice is a whole word in a whitespace-separated list.', 'space နဲ့ ခွဲထားတဲ့ class စာရင်းထဲမှာ notice တစ်လုံးအဖြစ် ပါပါတယ်။'),
      row('[lang|="en"]', 'The value is en or starts with en-.', 'တန်ဖိုးက en ဖြစ်ပါတယ်၊ ဒါမှမဟုတ် en- နဲ့ စပါတယ်။'),
      row('[href^="https:"]', 'The value starts with https:.', 'တန်ဖိုးက https: နဲ့ စပါတယ်။'),
      row('[href$=".pdf"]', 'The value ends with .pdf.', 'တန်ဖိုးက .pdf နဲ့ ဆုံးပါတယ်။'),
      row('[href*="guide"]', 'The value contains guide.', 'တန်ဖိုးထဲမှာ guide ပါပါတယ်။'),
      row('[data-region="mm" i]', 'The i flag makes ASCII letter matching case-insensitive. Use s for case-sensitive matching where supported.', 'i သုံးရင် ASCII စာလုံး အကြီး၊ အသေး မခွဲဘဲ ရွေးပါတယ်။ Browser က ပံ့ပိုးရင် s နဲ့ အကြီး၊ အသေး ခွဲနိုင်ပါတယ်။'),
    ], 'input[type="email"] { border: 2px solid teal; }\n[required] { background: #eff9ff; }',
    '<label>Email <input type="email" required></label>\n<label>Name <input type="text"></label>',
    p('The email field gets a border and a pale background. The text field matches neither rule.', 'Email field မှာ ဘောင်နဲ့ နောက်ခံရောင် ပေါ်ပါတယ်။ Name field က rule နှစ်ခုလုံးနဲ့ မကိုက်ပါဘူး။'), 'Attribute_selectors'),
  ]),
  group('grouping-selectors', 'Selector lists', 'Selector List', [
    css('list', p('Selector List (,)', 'Selector List (,)'), p(
      'Separate selectors with commas to apply one rule to anything that matches any selector in the list.',
      'Selector အသီးသီးကို comma နဲ့ ခွဲရေးရင် တစ်ခုခုနဲ့ ကိုက်တဲ့ element အားလုံးမှာ rule တစ်ခုတည်း သုံးနိုင်ပါတယ်။',
    ), [row('h2, .notice', 'Matches all h2 elements and all elements with class notice.', '<h2> တွေနဲ့ notice class ပါတဲ့ element အားလုံးကို ရွေးပါတယ်။'), row('h2.notice', 'Matches only an h2 that also has class notice.', 'notice class ပါတဲ့ <h2> ကိုပဲ ရွေးပါတယ်။')],
    'h2, .notice { color: teal; }', paragraphs, p('The heading and notice change color. Remove the comma to see the difference.', 'ခေါင်းစဉ်နဲ့ notice စာပိုဒ် အရောင်ပြောင်းပါမယ်။ Comma ဖြုတ်ပြီး ကွာခြားချက်ကို ကြည့်ပါ။'), 'Selector_list'),
  ]),
  group('combinators', 'Combinators', 'Combinator များ', [
    css('descendant', p('Descendant Combinator (space)', 'Descendant Combinator (space)'), p('A space matches elements inside another element, at any nesting depth.', 'Space တစ်ခုခြားရင် ရှေ့ element ရဲ့ အထဲမှာ ရှိတဲ့ element တွေကို အဆင့်ဘယ်လောက်နက်နက် ရွေးပါတယ်။'),
    [row('section p', 'Matches paragraphs anywhere inside a section.', '<section> အတွင်း အဆင့်တိုင်းက <p> ကို ရွေးပါတယ်။')], 'section p { color: teal; }', nested,
    p('Both paragraphs inside the section turn teal.', 'Section ထဲက စာပိုဒ်နှစ်ခုလုံး စိမ်းပြာရောင် ဖြစ်ပါမယ်။'), 'Descendant_combinator'),
    css('child', p('Child Combinator (>)', 'Child Combinator (>)'), p('Choose only direct children of the first selector.', 'ရှေ့မှာ ရေးထားတဲ့ selector နဲ့ ကိုက်တဲ့ element ရဲ့ တိုက်ရိုက် child တွေကို ရွေးပါတယ်။'),
    [row('section > p', 'Matches p elements whose immediate parent is section.', 'တိုက်ရိုက် parent က section ဖြစ်တဲ့ <p> ကို ရွေးပါတယ်။')], 'section > p { color: teal; }', nested,
    p('Only the first paragraph turns teal. The nested paragraph has a div as its immediate parent.', 'ပထမစာပိုဒ်ပဲ စိမ်းပြာရောင် ဖြစ်ပါတယ်။ အတွင်းထပ်ဝင်ထားတဲ့ စာပိုဒ်ရဲ့ တိုက်ရိုက် parent က div ပါ။'), 'Child_combinator'),
    css('next-sibling', p('Next-sibling Combinator (+)', 'Next-sibling Combinator (+)'), p('Choose an element that comes immediately after another element under the same parent.', 'Parent တူတဲ့ element တွေထဲမှာ ရှေ့ element နောက် ကပ်လျက်မှာရှိတာကို ရွေးပါတယ်။'),
    [row('h2 + p', 'Matches a p only when its immediately preceding element sibling is an h2.', 'ကပ်လျက်ရှေ့မှာ <h2> ရှိတဲ့ <p> ကိုပဲ ရွေးပါတယ်။')], 'h2 + p { color: teal; font-weight: bold; }', siblings,
    p('The first paragraph inside the section changes. The divider prevents the second from matching.', 'Section ထဲက ပထမစာပိုဒ်ပဲ ပြောင်းပါတယ်။ ဒုတိယစာပိုဒ်ရဲ့ ရှေ့မှာ မျဉ်းခြား <hr> ရှိလို့ မကိုက်ပါဘူး။'), 'Next-sibling_combinator'),
    css('subsequent-sibling', p('Subsequent-sibling Combinator (~)', 'Subsequent-sibling Combinator (~)'), p('Choose matching elements that appear later under the same parent. Other elements can sit in between.', 'Parent တူပြီး ရှေ့ element နောက်ဘက်မှာရှိတဲ့ ကိုက်သမျှ element ကို ရွေးပါတယ်။ ကြားမှာ တခြား element ရှိလည်း ရပါတယ်။'),
    [row('h2 ~ p', 'Matches every later p that shares the h2 element’s parent.', '<h2> နဲ့ parent တူပြီး နောက်ဘက်မှာရှိတဲ့ <p> အားလုံးကို ရွေးပါတယ်။')], 'h2 ~ p { color: teal; }', siblings,
    p('Both paragraphs in the section turn teal. The paragraph outside the section has a different parent.', 'Section ထဲက စာပိုဒ်နှစ်ခုလုံး စိမ်းပြာရောင် ဖြစ်ပါတယ်။ အပြင်က စာပိုဒ်က parent မတူပါဘူး။'), 'Subsequent-sibling_combinator'),
    css('column', p('Column Combinator (||)', 'Column Combinator (||)'), p(
      'The experimental column combinator matches table cells by the columns they belong to. Check browser support before using it.',
      'စမ်းသပ်ဆဲ column combinator က table cell တွေကို သက်ဆိုင်ရာ column ကြည့်ပြီး ရွေးပါတယ်။ အသုံးမပြုခင် browser ပံ့ပိုးမှုကို စစ်ပါ။',
    ), [row('col.selected || td', 'Matches cells in a column with the selected class in browsers that implement the combinator.', 'Browser က ပံ့ပိုးတဲ့အခါ selected class ပါတဲ့ column ထဲက cell တွေကို ရွေးပါတယ်။')],
    'col.selected || td { background: #def5f5; }',
    '<table><colgroup><col class="selected"><col></colgroup><tbody><tr><td>Room 2</td><td>9 a.m.</td></tr></tbody></table>',
    p('A browser with support highlights Room 2. A browser without support ignores the rule and still shows the table.', 'ပံ့ပိုးတဲ့ browser က Room 2 မှာ highlight ပြပါတယ်။ မပံ့ပိုးတဲ့ browser က rule ကို ကျော်ပြီး table ကို ပုံမှန်ပြပါတယ်။'), 'Column_combinator'),
  ], p('Start with these four combinators for common HTML structures. The selectors specification also defines a column combinator.', 'HTML ဖွဲ့စည်းပုံတွေမှာ အသုံးများတဲ့ combinator ၄ မျိုးနဲ့ စပါ။ Selectors specification မှာ column combinator ကိုလည်း သတ်မှတ်ထားပါတယ်။')),
  group('pseudo-classes', 'Pseudo-classes', 'Pseudo-class များ', [
    css('hover', p(':hover', ':hover'), p('Match an element while a pointing device points at it.', 'Mouse pointer တင်ထားချိန် element ကို ရွေးပါတယ်။'),
    [row('button:hover', 'Matches a button while it is hovered. Touch devices can handle this state differently.', 'Pointer တင်ထားတဲ့ ခလုတ်ကို ရွေးပါတယ်။ Touch device တွေမှာ တုံ့ပြန်ပုံ ကွာနိုင်ပါတယ်။')],
    'button:hover { background: teal; color: white; }', buttons, p('Move the pointer over a button to see its background change.', 'ခလုတ်ပေါ် pointer တင်ပြီး နောက်ခံရောင် ပြောင်းတာ ကြည့်ပါ။'), ':hover'),
    css('focus-visible', p(':focus-visible', ':focus-visible'), p('Match a focused element when the browser determines that a visible focus indicator is appropriate.', 'Keyboard နဲ့ ရွှေ့တာမျိုးမှာ focus ရနေတဲ့ နေရာကို ပြသင့်တယ်လို့ browser ဆုံးဖြတ်တဲ့အခါ element ကို ရွေးပါတယ်။'),
    [row('button:focus-visible', 'Shows a custom indicator when the browser would normally show focus, such as keyboard navigation.', 'Keyboard နဲ့ သွားတာမျိုးမှာ browser က focus ပြသင့်တဲ့ ခလုတ်ကို ရွေးပါတယ်။')],
    'button:focus-visible { outline: 3px solid teal; outline-offset: 4px; }', buttons, p('Use Tab to move focus to Open schedule and see the outline.', 'Tab နဲ့ Open schedule ဆီသွားရင် outline မြင်ရပါမယ်။'), ':focus-visible'),
    css('checked', p(':checked', ':checked'), p('Match a selected checkbox, radio button, or option.', 'ရွေးထားတဲ့ checkbox၊ radio button ဒါမှမဟုတ် option ကို ရွေးပါတယ်။'),
    [row('input:checked + label', 'Styles the label immediately after a checked input.', 'ရွေးထားတဲ့ input နောက်က ကပ်လျက် label ကို style ပေးပါတယ်။')],
    'input:checked + label { color: teal; font-weight: bold; }', '<input id="updates" type="checkbox"><label for="updates">Send updates</label>', p('Check the box to turn the label teal and bold.', 'အမှန်ခြစ်ရင် label စာလုံး စိမ်းပြာရောင်နဲ့ ထူလာပါမယ်။'), ':checked'),
    css('disabled', p(':disabled', ':disabled'), p('Match a form control that the user cannot currently operate.', 'အသုံးပြုလို့ မရအောင် ပိတ်ထားတဲ့ form control ကို ရွေးပါတယ်။'),
    [row('button:disabled', 'Matches disabled buttons.', 'အသုံးပြုလို့မရအောင် ပိတ်ထားတဲ့ button ကို ရွေးပါတယ်။')],
    'button:disabled { opacity: .55; }', buttons, p('Unavailable appears faded and cannot be pressed.', 'Unavailable ခလုတ် မှိန်နေပြီး နှိပ်လို့ မရပါဘူး။'), ':disabled'),
    css('nth-child', p(':nth-child()', ':nth-child()'), p('Match elements by position among siblings, counting from 1.', 'Parent တူတဲ့ element တွေကို ၁ ကစပြီး ရေတွက်ကာ အစဉ်အလိုက် ရွေးပါတယ်။'),
    [row(':nth-child(2)', 'The second element child.', 'ဒုတိယ child element ကို ရွေးပါတယ်။'), row(':nth-child(even)', 'Positions 2, 4, 6, and so on.', '၂၊ ၄၊ ၆ စတဲ့ စုံကိန်းနေရာတွေကို ရွေးပါတယ်။'), row(':nth-child(odd)', 'Positions 1, 3, 5, and so on.', '၁၊ ၃၊ ၅ စတဲ့ မကိန်းနေရာတွေကို ရွေးပါတယ်။'), row(':nth-child(3n + 1)', 'Positions 1, 4, 7, and so on.', '၁၊ ၄၊ ၇ စတဲ့ နေရာတွေကို ရွေးပါတယ်။'), row(':nth-child(2 of .task)', 'The second sibling in the subset that matches .task.', '.task နဲ့ ကိုက်တဲ့ sibling တွေထဲက ဒုတိယတစ်ခုကို ရွေးပါတယ်။')],
    'li:nth-child(even) { background: #def5f5; }', items, p('Items 2 and 4 are highlighted. Change even to odd and compare.', 'ဒုတိယနဲ့ စတုတ္ထ item မှာ နောက်ခံရောင် ပေါ်ပါတယ်။ even ကို odd ပြောင်းစမ်းပါ။'), ':nth-child'),
    css('first-child', p(':first-child', ':first-child'), p('Match an element when it is its parent’s first element child.', 'Parent ရဲ့ ပထမဆုံး child element ဖြစ်ရင် ရွေးပါတယ်။'),
    [row('li:first-child', 'Matches an li when no element sibling comes before it.', 'ရှေ့မှာ တခြား sibling element မရှိတဲ့ li ကို ရွေးပါတယ်။')], 'li:first-child { color: teal; }', items, p('Only the first list item changes color.', 'ပထမစာရင်းဝင်တစ်ခုတည်း အရောင်ပြောင်းပါတယ်။'), ':first-child'),
    css('last-child', p(':last-child', ':last-child'), p('Match an element when it is its parent’s last element child.', 'Parent ရဲ့ နောက်ဆုံး child element ဖြစ်ရင် ရွေးပါတယ်။'),
    [row('li:last-child', 'Matches an li when no element sibling comes after it.', 'နောက်မှာ တခြား sibling element မရှိတဲ့ li ကို ရွေးပါတယ်။')], 'li:last-child { color: teal; }', items, p('Only the last list item changes color.', 'နောက်ဆုံးစာရင်းဝင်တစ်ခုတည်း အရောင်ပြောင်းပါတယ်။'), ':last-child'),
    css('is', p(':is()', ':is()'), p('Match any option in a selector list. Its specificity comes from the most specific argument.', 'စာရင်းထဲက selector တစ်ခုခုနဲ့ ကိုက်ရင် ရွေးပါတယ်။ အားအကောင်းဆုံး argument ရဲ့ specificity ကို ယူပါတယ်။'),
    [row('section :is(h2, p)', 'Matches headings and paragraphs inside sections.', 'Section အတွင်းက <h2> နဲ့ <p> ကို ရွေးပါတယ်။')], 'section :is(h2, p) { color: teal; }', siblings, p('The heading and both paragraphs within the section change.', 'Section ထဲက ခေါင်းစဉ်နဲ့ စာပိုဒ်နှစ်ခုလုံး ပြောင်းပါမယ်။'), ':is'),
    css('where', p(':where()', ':where()'), p('Match any option in its selector list without adding specificity for the arguments.', 'စာရင်းထဲက တစ်ခုခုနဲ့ ကိုက်ရင် ရွေးပါတယ်။ အထဲက selector တွေရဲ့ specificity ကို ထည့်မတွက်ပါဘူး။'),
    [row(':where(p, .notice)', 'Matches paragraphs and elements with class notice. This function has zero specificity.', 'စာပိုဒ်နဲ့ notice class ပါတာကို ရွေးပါတယ်။ ဒီ function ရဲ့ specificity က သုညပါ။')], '.notice { color: teal; }\n:where(p, .notice) { color: purple; }', paragraphs,
    p('The notice stays teal because its class rule has higher specificity. The other paragraph is purple.', 'Notice မှာ class rule က specificity ပိုများလို့ စိမ်းပြာရောင် ဖြစ်ပါတယ်။ ကျန်တဲ့ စာပိုဒ်က ခရမ်းရောင် ဖြစ်ပါမယ်။'), ':where'),
    css('not', p(':not()', ':not()'), p('Exclude elements that match a selector or any selector in a list.', 'သတ်မှတ်ထားတဲ့ selector တစ်ခုခုနဲ့ ကိုက်တဲ့ element ကို ဖယ်ပြီး ရွေးပါတယ်။'),
    [row('p:not(.notice)', 'Matches paragraphs that lack the notice class.', 'notice class မပါတဲ့ စာပိုဒ်ကို ရွေးပါတယ်။')], 'p:not(.notice) { color: teal; }', paragraphs,
    p('The room paragraph changes. The notice remains unchanged.', 'Room 2 စာပိုဒ် အရောင်ပြောင်းပါတယ်။ Notice က ပုံမှန်အတိုင်းပါ။'), ':not'),
    css('has', p(':has()', ':has()'), p('Match an element based on a relationship, for example when it has a matching child or next sibling.', 'Child ဒါမှမဟုတ် နောက်က ကပ်လျက် sibling နဲ့ ဆက်နွှယ်ပုံကို ကြည့်ပြီး element ကို ရွေးပါတယ်။'),
    [row('section:has(> h2)', 'Matches a section with an h2 direct child.', 'တိုက်ရိုက် child ထဲမှာ <h2> ပါတဲ့ section ကို ရွေးပါတယ်။'), row('h2:has(+ p)', 'Matches an h2 immediately followed by p.', '<p> ကပ်လျက်နောက်က လိုက်တဲ့ <h2> ကို ရွေးပါတယ်။'),
      row('label:has(+ input[required])', 'Matches a label immediately followed by a required input.', 'required input ကပ်လျက်နောက်က လိုက်တဲ့ label ကို ရွေးပါတယ်။')],
    'section:has(> h2) { border: 2px solid teal; }', '<section><h2>Workshop</h2><p>Bring a notebook.</p></section>\n<section><p>Open seating.</p></section>',
    p('Only the section with the heading gets a border.', 'ခေါင်းစဉ်ပါတဲ့ section မှာပဲ ဘောင် ပေါ်ပါမယ်။'), ':has'),
  ]),
  group('pseudo-element-types', 'Pseudo-elements', 'Pseudo-element များ', [
    css('before', p('::before', '::before'), p('Insert decorative generated content at the start of an element’s content.', 'Element ရဲ့ အကြောင်းအရာအစမှာ အလှဆင်စာသား ဒါမှမဟုတ် အမှတ်အသား ထည့်ပေးပါတယ်။'),
    [row('.notice::before', 'Use content to create the pseudo-element. Keep essential text in the HTML.', 'Pseudo-element ပေါ်ဖို့ content ရေးပါ။ မရှိမဖြစ် စာသားတွေကို HTML ထဲမှာ ထည့်ပါ။')], '.notice::before { content: "◆ "; color: teal; }', paragraphs, p('A teal diamond appears before the notice text.', 'Notice စာသားရှေ့မှာ စိမ်းပြာရောင် စိန်ပုံအမှတ် ပေါ်ပါမယ်။'), '::before'),
    css('after', p('::after', '::after'), p('Insert decorative generated content at the end of an element’s content.', 'Element ရဲ့ အကြောင်းအရာအဆုံးမှာ အလှဆင်စာသား ဒါမှမဟုတ် အမှတ်အသား ထည့်ပေးပါတယ်။'),
    [row('.notice::after', 'Uses content to add a generated box after the element’s content.', 'content နဲ့ element ရဲ့ စာသားနောက်မှာ အကွက်တစ်ခု ထည့်ပါတယ်။')], '.notice::after { content: " ◆"; color: teal; }', paragraphs, p('A teal diamond appears after the notice text.', 'Notice စာသားနောက်မှာ စိမ်းပြာရောင် စိန်ပုံအမှတ် ပေါ်ပါမယ်။'), '::after'),
    css('first-letter', p('::first-letter', '::first-letter'), p('Style the first letter of the first formatted line in a block of text.', 'Block ထဲက ပထမစာကြောင်းရဲ့ ပထမစာလုံးကို style ပေးပါတယ်။'),
    [row('p::first-letter', 'Targets the first letter and can include adjoining punctuation.', 'ပထမစာလုံးကို ရွေးပြီး အနားက သတ်ပုံအမှတ်အသား ပါလာနိုင်ပါတယ်။')], 'p::first-letter { color: teal; font-size: 1.7em; }', paragraphs, p('The initial letter in each paragraph is larger and teal.', 'စာပိုဒ်တစ်ခုစီရဲ့ အစစာလုံးက ကြီးပြီး စိမ်းပြာရောင် ဖြစ်ပါမယ်။'), '::first-letter'),
    css('first-line', p('::first-line', '::first-line'), p('Style the first displayed line in a block of text. Its length depends on the available width.', 'Block ထဲမှာ ပေါ်နေတဲ့ ပထမစာကြောင်းကို style ပေးပါတယ်။ တစ်ကြောင်းထဲ ဆံ့တဲ့ စာလုံးရေက အကျယ်ပေါ် မူတည်ပါတယ်။'),
    [row('p::first-line', 'Targets the first line after line wrapping.', 'လိုင်းခွဲပြီးတဲ့နောက် ပထမဆုံးစာကြောင်းကို ရွေးပါတယ်။')], 'p { max-width: 18ch; }\np::first-line { color: teal; }', '<p>Bring your notebook to the workshop and check in at the front desk before the session starts.</p>', p('Only the words on the first line are teal.', 'ပထမစာကြောင်းထဲက စကားလုံးတွေပဲ စိမ်းပြာရောင် ဖြစ်ပါမယ်။'), '::first-line'),
    css('selection', p('::selection', '::selection'), p('Style the text a user selects.', 'အသုံးပြုသူ မောက်စ်နဲ့ ဆွဲရွေးထားတဲ့ စာသားကို style ပေးပါတယ်။'),
    [row('p::selection', 'Styles a selected part of the paragraph, using supported properties such as color and background-color.', 'စာပိုဒ်ထဲက ရွေးထားတဲ့စာကို color နဲ့ background-color လို ပံ့ပိုးထားတဲ့ property တွေနဲ့ ပြင်နိုင်ပါတယ်။')], 'p::selection { background: teal; color: white; }', paragraphs, p('Select part of a paragraph to reveal the teal highlight.', 'စာပိုဒ်ထဲက စာတွေကို ရွေးလိုက်ရင် စိမ်းပြာရောင် highlight မြင်ရပါမယ်။'), '::selection'),
    css('marker', p('::marker', '::marker'), p('Style the bullet or number that marks a list item.', 'စာရင်းဝင်ရှေ့က bullet ဒါမှမဟုတ် နံပါတ်ကို style ပေးပါတယ်။'),
    [row('li::marker', 'Matches the marker box, which supports a limited set of properties including color.', 'Marker အပိုင်းကို ရွေးပါတယ်။ color လို property အချို့ သုံးလို့ရပါတယ်။')], 'li::marker { color: teal; }', items, p('Only the bullet markers turn teal.', 'စာရင်းဝင်ရှေ့က bullet တွေပဲ စိမ်းပြာရောင် ဖြစ်ပါမယ်။'), '::marker'),
    css('placeholder', p('::placeholder', '::placeholder'), p('Style the hint text in an empty input or textarea.', 'Input ဒါမှမဟုတ် textarea ဗလာဖြစ်ချိန် ပေါ်တဲ့ hint စာကို style ပေးပါတယ်။'),
    [row('input::placeholder', 'Styles the placeholder text. Use a separate label to name the field.', 'Placeholder စာသားကို ပြင်ပါတယ်။ Field နာမည်အတွက် label သီးသန့် ရေးပါ။')], 'input::placeholder { color: #285e65; font-style: italic; }', '<label>City <input placeholder="e.g., Yangon"></label>',
    p('The hint is italic. Type a city and the placeholder disappears.', 'Hint စာသား စောင်းနေပါမယ်။ မြို့နာမည် ရိုက်လိုက်ရင် placeholder ပျောက်သွားပါမယ်။'), '::placeholder'),
  ]),
];
