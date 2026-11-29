import { p, page, part } from './content.js';
import { demoPage, example, mdn, standalone } from './examples.js';

const element = name => ['MDN · <' + name + '>', mdn + 'Web/HTML/Reference/Elements/' + name];

export const htmlCourseLessons = [
  page('text-semantics', p('Abbreviations, dates, and keyboard input', 'အတိုကောက်၊ ရက်စွဲနဲ့ ကီးဘုတ်အသုံးပြုပုံ'), p(
    'Choose elements that identify what a piece of text means. Here you will mark an abbreviation, a calendar date, and keyboard input.',
    'စာသားက ဘာကို ဆိုလိုသလဲဆိုတာ ပေါ်လွင်အောင် သင့်တော်တဲ့ element ကို ရွေးပါ။ ဒီမှာ အတိုကောက်၊ ရက်စွဲနဲ့ ကီးဘုတ်ကနေ နှိပ်ရမယ့် key တွေကို မှတ်သားပုံ စမ်းပါမယ်။',
  ), [
    example('abbreviations-and-dates', p('Mark up an abbreviation and a date', 'အတိုကောက်နဲ့ ရက်စွဲကို မှတ်သားခြင်း'), p(
      'Spell out an abbreviation the first time readers see it. The abbr element marks the short form. The time element displays readable text while datetime gives software a standard date.',
      'အတိုကောက်တစ်ခု ပထမဆုံးသုံးတဲ့အခါ ဖတ်သူသိအောင် အရှည်ကောက်ကိုပါ ရေးပါ။ abbr က အတိုကောက်စာသားကို မှတ်သားပေးပါတယ်။ time ထဲမှာ ဖတ်ရလွယ်တဲ့ ရက်စွဲကို ပြပြီး datetime ထဲမှာ software ဖတ်နိုင်တဲ့ စံပုံစံနဲ့ ရေးပါတယ်။',
    ), `<p>The HyperText Markup Language (<abbr>HTML</abbr>) workshop starts on
  <time datetime="2026-12-05">December 5, 2026</time>.
</p>`, p('The readable date appears in the browser. Inspect the time element to see the value 2026-12-05.', 'Browser မှာ ဖတ်ရလွယ်တဲ့ ရက်စွဲ ပေါ်ပါမယ်။ time element ကို Inspect လုပ်ပြီး 2026-12-05 တန်ဖိုးကို ကြည့်ပါ။'), null),
    example('keyboard-and-output', p('Distinguish keyboard input from program output', 'နှိပ်ရမယ့် key နဲ့ program ရဲ့ ရလဒ်ကို ခွဲရေးခြင်း'), p(
      'Use kbd for input the user types or presses, samp for a program’s output, and code for a piece of source code.',
      'အသုံးပြုသူ ရိုက်ရမယ့်စာ ဒါမှမဟုတ် နှိပ်ရမယ့် key အတွက် kbd ကို သုံးပါတယ်။ Program ပြန်ပြတဲ့ ရလဒ်ကို samp နဲ့၊ source code ကို code နဲ့ ရေးပါတယ်။',
    ), `<p>Press <kbd>Ctrl</kbd> + <kbd>Enter</kbd> to run <code>print("Ready")</code>.</p>
<p>The program displays <samp>Ready</samp>.</p>`, p('This HTML displays the instructions and sample output. The shortcut is part of the example text.', 'HTML က နှိပ်ရမယ့် key တွေနဲ့ နမူနာရလဒ်ကို စာသားအဖြစ် ပြပါမယ်။'), null),
  ], ['abbr', 'time', 'kbd', 'samp'].map(element)),

  page('form-input-assistance', p('Form suggestions and calculated results', 'Form ဖြည့်ရာမှာ အကြံပြုချက်နဲ့ တွက်ချက်ရလဒ် ပြခြင်း'), p(
    'Help people fill out a form by describing what a field expects, offering suggestions, or showing a calculated result.',
    'Form field တစ်ခုမှာ ဘာဖြည့်ရမလဲ browser ကို ပြောနိုင်ပါတယ်။ ရွေးလို့ရတဲ့ တန်ဖိုးတွေ အကြံပြုပေးနိုင်သလို ဖြည့်ထားတဲ့ တန်ဖိုးကနေ တွက်ထားတဲ့ရလဒ်ကိုလည်း ပြနိုင်ပါတယ်။',
  ), [
    example('suggestions', p('Suggest values with autocomplete and datalist', 'autocomplete နဲ့ datalist သုံးပြီး ဖြည့်မယ့်တန်ဖိုး အကြံပြုခြင်း'), p(
      'The email autocomplete token tells the browser what kind of saved value may fit. The list attribute points to a datalist by its ID. Its options are suggestions, and the person can still type another value.',
      'autocomplete မှာ email လို့ရေးရင် email လိပ်စာ ဖြည့်ရမယ့် field ဖြစ်ကြောင်း browser ကို ပြောပါတယ်။ list ထဲမှာ datalist ရဲ့ id ကို ထည့်ပါ။ datalist ထဲက option တွေကို ရွေးနိုင်သလို ကိုယ်လိုချင်တဲ့ တန်ဖိုးကိုလည်း ရိုက်ထည့်နိုင်ပါတယ်။',
    ), `<form>
  <p><label for="email">Email</label>
    <input id="email" name="email" type="email" autocomplete="email"></p>
  <p><label for="city">City</label>
    <input id="city" name="city" list="cities"></p>
  <datalist id="cities">
    <option value="Yangon">
    <option value="Mandalay">
  </datalist>
</form>`, p('Type in the City field to see suggestions in a browser that supports datalist. Try typing a different city.', 'datalist ကို ပံ့ပိုးတဲ့ browser မှာ City field ထဲ စရိုက်ရင် အကြံပြုထားတဲ့ မြို့နာမည်တွေ ပေါ်ပါမယ်။ စာရင်းထဲမပါတဲ့ မြို့တစ်မြို့ကိုလည်း ရိုက်ကြည့်ပါ။'), null),
    example('output', p('Show a calculated value with output', 'တွက်ချက်ရလဒ်ကို output နဲ့ ပြခြင်း'), p(
      'The output element represents a calculation result. Its for attribute lists the IDs of the fields involved. JavaScript updates the result when the quantity changes.',
      'output element က တွက်ချက်ထားတဲ့ ရလဒ်ကို ဖော်ပြပါတယ်။ တွက်ချက်ရာမှာ သုံးတဲ့ field တွေရဲ့ id ကို for attribute ထဲမှာ ရေးပါ။ ဒီနမူနာမှာ အရေအတွက် ပြောင်းတိုင်း JavaScript က ရလဒ်ကို ပြန်တွက်ပေးပါတယ်။',
    ), demoPage('Calculate a total', `<form id="order">
  <label for="quantity">Quantity</label>
  <input id="quantity" type="range" min="1" max="5" value="1">
  <label for="total">Total</label>
  <output id="total" for="quantity">$4</output>
</form>`, '', `const quantity = document.querySelector('#quantity');
const total = document.querySelector('#total');
quantity.addEventListener('input', () => {
  total.value = '$' + quantity.valueAsNumber * 4;
});`), p('Move the slider to its right edge. The total updates to $20.', 'Slider ကို ညာဘက်အစွန်းအထိ ရွှေ့ကြည့်ပါ။ Total က $20 ပြောင်းသွားပါမယ်။'), standalone),
  ], [
    ['MDN · autocomplete', mdn + 'Web/HTML/Reference/Attributes/autocomplete'],
    element('datalist'),
    element('output'),
  ]),

  page('html-debugging', p('Inspect and validate HTML', 'HTML အမှားရှာပြီး စစ်ဆေးခြင်း'), p(
    'A browser can display a page even if its markup contains mistakes. Use DevTools to see the DOM the browser built and a markup checker to find errors in the source.',
    'HTML ရေးထားတာ မှားနေရင်တောင် browser က စာမျက်နှာကို ပြနိုင်ပါတယ်။ Browser ဖွဲ့ပေးထားတဲ့ DOM ကို DevTools မှာ ကြည့်ပြီး မူရင်း HTML ထဲက အမှားကို markup checker နဲ့ ရှာနိုင်ပါတယ်။',
  ), [
    part('dom', p('How can you see the DOM?', 'DOM ကို ဘယ်လိုကြည့်မလဲ။'), p(
      'The browser builds a tree called the Document Object Model (DOM) when it reads the file. Run this example or put it inside the body of index.html and open the file. Right-click “Registration is open.” and select Inspect. In Elements or Inspector, look for the paragraph inside <main> and expand <html> to find <head> and <body>.',
      'Browser က HTML ဖိုင်ကို ဖတ်ပြီး DOM (Document Object Model) လို့ခေါ်တဲ့ သစ်ပင်ပုံစံ ဖွဲ့စည်းပုံကို တည်ဆောက်ပါတယ်။ ဒီနမူနာကို Run လုပ်ပါ၊ ဒါမှမဟုတ် index.html ရဲ့ <body> ထဲမှာ ထည့်ပြီး ဖိုင်ကို ဖွင့်ပါ။ “Registration is open.” ပေါ် right-click နှိပ်ပြီး Inspect ရွေးပါ။ Elements ဒါမှမဟုတ် Inspector မှာ <main> ထဲက <p> ကို ရှာကြည့်ပါ။ <html> ကို ဖြန့်ရင် <head> နဲ့ <body> ကိုလည်း မြင်ရပါမယ်။',
    ), `<main>
  <p>Registration is open.</p>
</main>`),
    example('browser-correction', p('Compare the source and the DOM', 'မူရင်း HTML နဲ့ DOM ကို တိုက်ကြည့်ခြင်း'), p(
      'This example puts a div inside a paragraph on purpose. The parser closes the paragraph before the div. Inspect the preview to see where each element ended up, then edit the source so the paragraph and div are siblings.',
      'ဒီနမူနာမှာ paragraph ထဲကို div မှားထည့်ထားပါတယ်။ Browser က div မစခင် paragraph ကို အလိုအလျောက် ပိတ်ပါတယ်။ Preview ကို Inspect လုပ်ပြီး element တွေ ဘယ်နေရာရောက်သွားလဲ ကြည့်ပါ။ ပြီးရင် မူရင်း code မှာ paragraph နဲ့ div ကို သီးခြားစီ ရေးကြည့်ပါ။',
    ), `<!-- Intentionally invalid nesting -->
<p>Workshop announcement
  <div>Registration opens on Monday.</div>
</p>`, p('Both lines are visible. In the DOM, the div is outside the paragraph.', 'စာကြောင်းနှစ်ခုလုံး မြင်ရပါမယ်။ DOM မှာ div က paragraph အပြင်ဘက်ကို ရောက်နေပါမယ်။'), null),
    example('duplicate-id', p('Find a duplicate ID with the HTML checker', 'HTML Checker နဲ့ id ထပ်နေတာ ရှာခြင်း'), p(
      'An ID must be unique within the document. Paste this complete document into the Nu HTML Checker using its text input. Give the second heading a different ID and check again.',
      'Document တစ်ခုထဲမှာ id တစ်ခုကို element တစ်ခုအတွက်ပဲ သုံးရပါတယ်။ ဒီ HTML document ကို ကူးပြီး Nu HTML Checker ရဲ့ text input မှာ ထည့်စစ်ပါ။ ပြီးရင် ဒုတိယ heading ရဲ့ id ကို နာမည်ပြောင်းပြီး ပြန်စစ်ပါ။',
    ), demoPage('Workshop schedule', '<h1 id="schedule">Workshop schedule</h1>\n<h2 id="schedule">Afternoon session</h2>'), p('The browser displays both headings. The checker reports the duplicate schedule ID until you rename it.', 'Browser မှာ heading နှစ်ခုလုံး ပေါ်ပါမယ်။ နာမည်မပြောင်းရသေးခင် စစ်ကြည့်ရင် schedule id ထပ်နေကြောင်း checker က ပြပါမယ်။'), standalone),
  ], [
    ['MDN · Debugging HTML', mdn + 'Learn_web_development/Core/Structuring_content/Debugging_HTML'],
    ['Nu HTML Checker', 'https://validator.w3.org/nu/#textarea'],
  ]),
];
