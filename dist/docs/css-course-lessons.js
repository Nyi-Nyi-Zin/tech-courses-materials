import { p, page } from './content.js';
import { demoPage, example, mdn, standalone } from './examples.js';

const ref = (name, path) => ['MDN · ' + name, mdn + 'Web/CSS/' + path];

function sample(id, title, text, rules, body, expected) {
  return example(id, title, text, demoPage(title.en, body, rules), expected, standalone);
}

export const cssCourseLessons = [
  page('selectors-and-states', p('CSS selectors and element states', 'CSS Selectors နဲ့ Element အခြေအနေများ'), p(
    'After learning tag, class, and ID selectors, choose elements by their attributes, neighbors, position in a list, or current state.',
    'Tag၊ class နဲ့ id နဲ့ ရွေးတတ်ပြီဆိုရင် attribute၊ အနီးအဝေးဆက်နွှယ်ပုံ၊ စာရင်းထဲက အစဉ်နဲ့ element ရဲ့ လက်ရှိအခြေအနေကို ကြည့်ပြီးလည်း ရွေးနိုင်ပါတယ်။',
  ), [
    sample('attribute-selectors', p('Match an attribute', 'Attribute ကြည့်ပြီး ရွေးခြင်း'), p(
      '[type="email"] matches elements whose type is email. [required] matches elements where the required attribute is present.',
      '[type="email"] က type တန်ဖိုး email ဖြစ်တဲ့ element ကို ရွေးပါတယ်။ [required] က required attribute ပါတဲ့ element ကို ရွေးပါတယ်။',
    ), `input[type="email"] { border: 2px solid teal; }
label:has(+ input[required]) { font-weight: bold; }`, `<p><label for="email">Email</label>
<input id="email" type="email" required></p>
<p><label for="name">Name</label>
<input id="name" type="text"></p>`, p(
      'The email field has a teal border. The :has() rule makes its label bold because the next sibling is a required input.',
      'Email field မှာ စိမ်းပြာရောင် border ပေါ်ပါမယ်။ Email label ရဲ့နောက်မှာ required input ကပ်လျက်ရှိလို့ :has() rule က label ကို ထူပေးပါတယ်။',
    )),
    sample('sibling-and-position', p('Select siblings with + and ~', '+ နဲ့ ~ သုံးပြီး Sibling ရွေးခြင်း'), p(
      'Both selectors look for elements under the same parent, after the first match. Use + for the immediate next sibling. Use ~ to match any later sibling, even when another element sits between them.',
      'နှစ်ခုလုံးက parent တူတဲ့ element တွေထဲမှာ ပထမ selector နဲ့ ကိုက်တဲ့ element ရဲ့ နောက်ဘက်ကို ကြည့်ပါတယ်။ ကပ်လျက်နောက်တစ်ခုကို ရွေးဖို့ + သုံးပါ။ ကြားမှာ တခြား element ရှိလည်း နောက်ဘက်က ကိုက်သမျှကို ရွေးဖို့ ~ သုံးပါ။',
    ), `h2 + p { font-weight: bold; }
h2 ~ p { color: teal; }`, `<section>
  <h2>Workshop</h2>
  <p>Registration opens Monday.</p>
  <hr>
  <p>Bring a notebook.</p>
</section>
<p>See the full schedule online.</p>`, p(
      'The first paragraph is bold. Both paragraphs inside the section are teal, even with a divider between them. The last paragraph has a different parent, so neither selector matches it.',
      'ပထမစာပိုဒ်က ထူပါတယ်။ ကြားမှာ မျဉ်းခြားထားပေမယ့် section ထဲက စာပိုဒ်နှစ်ခုလုံး စိမ်းပြာရောင် ဖြစ်ပါမယ်။ နောက်ဆုံးစာပိုဒ်က parent မတူလို့ selector နှစ်ခုလုံးက မရွေးပါဘူး။',
    )),
    sample('child-position', p('Select items by position', 'အစဉ်အလိုက် Item ရွေးခြင်း'), p(
      ':nth-child(even) matches the second, fourth, and other even positions under the same parent. Change even to odd to select the first, third, and other odd positions.',
      ':nth-child(even) က parent တစ်ခုတည်းအောက်မှာ ဒုတိယ၊ စတုတ္ထလို စုံကိန်းနေရာက element တွေကို ရွေးပါတယ်။ ပထမ၊ တတိယလို မကိန်းနေရာတွေကို ရွေးချင်ရင် even ကို odd ပြောင်းပါ။',
    ), 'li:nth-child(even) { background: #def5f5; color: #123; }', `<ul>
  <li>Check in</li>
  <li>Pick up materials</li>
  <li>Find a seat</li>
  <li>Start the activity</li>
</ul>`, p(
      'The second and fourth items have a colored background.',
      'ဒုတိယနဲ့ စတုတ္ထ item မှာ နောက်ခံရောင် ပေါ်ပါမယ်။',
    )),
    sample('form-states', p('Style checked, disabled, and focused controls', 'ရွေးထားတဲ့၊ ပိတ်ထားတဲ့၊ focus ရနေတဲ့ control တွေကို style ပေးခြင်း'), p(
      ':checked matches a selected checkbox or radio button. :disabled matches a disabled control. :focus-visible is useful for a visible focus outline during keyboard navigation.',
      ':checked က ရွေးထားတဲ့ checkbox ဒါမှမဟုတ် radio button ကို ရွေးပါတယ်။ :disabled က အသုံးပြုလို့မရအောင် ပိတ်ထားတဲ့ control ကို ရွေးပါတယ်။ ကီးဘုတ်နဲ့ ရွှေ့တဲ့အခါ focus ရနေရာကို မြင်သာအောင် :focus-visible သုံးနိုင်ပါတယ်။',
    ), `input:checked + label { font-weight: bold; }
button:disabled { opacity: 0.6; }
:focus-visible { outline: 3px solid #007c80; outline-offset: 3px; }`, `<input type="checkbox" id="updates">
<label for="updates">Email me updates</label>
<button type="button" disabled>Unavailable</button>`, p(
      'Use Tab to reach the checkbox and Space to select it. The label becomes bold.',
      'Tab နဲ့ checkbox ကို သွားပြီး Space နဲ့ အမှန်ခြစ်ပါ။ Label စာသား ထူလာပါမယ်။',
    )),
  ], [ref('Selectors and combinators', 'Guides/Selectors/Selectors_and_combinators')]),

  page('text-styling', p('Text, links, and list styling', 'စာသား၊ link နဲ့ စာရင်းတွေကို ပုံစံပြင်ခြင်း'), p(
    'Extend font sizing and line height with alignment, line length, readable links, and list markers.',
    'Font အရွယ်နဲ့ စာကြောင်းအမြင့် လေ့လာပြီးရင် စာသားညှိပုံ၊ စာကြောင်းအရှည်၊ ဖတ်ရလွယ်တဲ့ link နဲ့ စာရင်းအမှတ်အသားတွေကို စမ်းကြည့်ပါ။',
  ), [
    sample('alignment-and-spacing', p('Set text alignment and spacing', 'စာသားညှိပုံနဲ့ အကွာအဝေး သတ်မှတ်ခြင်း'), p(
      'text-align controls where inline content sits inside a block. start follows the writing direction. letter-spacing adjusts space between characters, and max-inline-size can keep a paragraph from getting too wide.',
      'text-align က block အတွင်း စာသားတွေ ဘယ်ဘက်မှာ စမလဲဆိုတာ ညှိပေးပါတယ်။ start က စာရေးတဲ့ ဦးတည်ချက်ကို လိုက်ပါတယ်။ letter-spacing နဲ့ စာလုံးကြား အကွာအဝေး ညှိနိုင်ပြီး max-inline-size နဲ့ စာပိုဒ် အရမ်းမကျယ်အောင် ကန့်သတ်နိုင်ပါတယ်။',
    ), `h2 { text-align: center; letter-spacing: 0.04em; }
p { text-align: start; max-inline-size: 48ch; line-height: 1.6; }`, `<h2>Library Hours</h2>
<p>The study room opens at nine. Bring your library card if you plan to reserve a desk or borrow a book.</p>`, p(
      'The heading is centered. The paragraph keeps a shorter line on wide previews.',
      'ခေါင်းစဉ်က အလယ်မှာ ပေါ်ပါတယ်။ Preview ကျယ်တဲ့အခါ စာပိုဒ်ရဲ့ တစ်ကြောင်းအရှည်ကို ကန့်သတ်ထားတာ မြင်ရပါမယ်။',
    )),
    sample('links-and-markers', p('Make links and list markers easy to recognize', 'Link နဲ့ စာရင်းအမှတ်အသားတွေကို ခွဲသိလွယ်အောင် ပြခြင်း'), p(
      'Keep a visible underline for links embedded in text. list-style-type changes the marker shape, and ::marker can style the marker separately from the list text.',
      'စာပိုဒ်ထဲက link ကို အလွယ်တကူ ခွဲသိနိုင်အောင် မျဉ်းသားထားပါ။ list-style-type နဲ့ စာရင်းအမှတ်အသားပုံစံ ပြောင်းနိုင်ပြီး ::marker နဲ့ အမှတ်အသားကို စာသားနဲ့ သီးခြား ပြင်နိုင်ပါတယ်။',
    ), `a { text-decoration: underline; text-underline-offset: 0.2em; }
a:hover { text-decoration-thickness: 0.14em; }
ul { list-style-type: square; }
li::marker { color: #087f83; }`, `<p>See the <a href="#schedule">workshop schedule</a>.</p>
<ul id="schedule"><li>Introduction</li><li>Practice session</li></ul>`, p(
      'The link is underlined and each list item has a teal square marker.',
      'Link မှာ မျဉ်းသားထားပြီး စာရင်းတစ်ကြောင်းစီရှေ့မှာ စိမ်းပြာရောင် လေးထောင့်အမှတ်အသား ပေါ်ပါမယ်။',
    )),
  ], [
    ['MDN · CSS text styling', mdn + 'Learn_web_development/Core/Text_styling'],
    ref('::marker', 'Reference/Selectors/::marker'),
  ]),

  page('float-and-clear', p('Floats and text wrapping', 'Float နဲ့ စာသားပတ်စီခြင်း'), p(
    'Use a float to place an illustration beside text. Then control which content wraps around it and whether its parent encloses it.',
    'ပုံတစ်ပုံကို စာသားဘေးမှာထားပြီး စာသားကို ပုံဘေးကနေ ပတ်စီဖို့ float သုံးနိုင်ပါတယ်။ ဘယ်စာပိုဒ်က ပတ်စီမလဲ၊ ပုံကို parent ဘောင်ထဲ ဘယ်လိုထည့်ထားမလဲ ဆက်ကြည့်ပါ။',
  ), [
    sample('flow-around-a-float', p('Wrap text around a floated box', 'Float လုပ်ထားတဲ့ အကွက်ဘေးမှာ စာသားပတ်စီခြင်း'), p(
      'float: left places the box on the left and lets nearby lines wrap around it. clear: left moves a block below earlier left floats.',
      'float: left က အကွက်ကို ဘယ်ဘက်ထားပြီး အနီးက စာကြောင်းတွေကို အကွက်ဘေးမှာ ပတ်စီပေးပါတယ်။ clear: left က block ကို အရင်ရှိနေတဲ့ ဘယ်ဘက် float တွေရဲ့ အောက်ကို ရွှေ့ပါတယ်။',
    ), `aside { float: left; width: 6rem; height: 5rem; margin: 0 1rem 0.5rem 0; background: #def5f5; color: #123; }
.details { clear: left; }`, `<aside>Room 2</aside>
<p>Bring your workshop materials.</p>
<p class="details">Doors open at 9 a.m.</p>`, p(
      'The first paragraph sits beside the room label. The second starts below it. Remove clear to compare.',
      'ပထမစာပိုဒ်က Room 2 အကွက်ဘေးမှာ ရှိပါတယ်။ ဒုတိယစာပိုဒ်က အကွက်အောက်က စပါတယ်။ clear ကို ဖြုတ်ပြီး ပြန်နှိုင်းကြည့်ပါ။',
    )),
    sample('contain-a-float', p('Keep the float inside its parent', 'Float အကွက်ကို parent ဘောင်ထဲမှာ ထားခြင်း'), p(
      'A tall float can extend below a parent whose normal-flow content is short. display: flow-root establishes a formatting context and its height includes the float.',
      'ပုံမှန် flow ထဲက စာသားတိုပြီး float အကွက်က မြင့်နေရင် parent ဘောင်အောက်ကို ကျော်ထွက်နိုင်ပါတယ်။ Parent မှာ display: flow-root ထည့်ရင် အမြင့်တွက်တဲ့အခါ float အကွက်ပါ ထည့်တွက်ပါတယ်။',
    ), `article { display: flow-root; border: 2px solid teal; padding: 8px; }
aside { float: left; width: 6rem; height: 5rem; margin-right: 1rem; background: #def5f5; color: #123; }`, `<article><aside>Room 2</aside><p>Workshop check-in</p></article>`, p(
      'The border encloses the room label. Remove flow-root to see the label extend below the border.',
      'ဘောင်က Room 2 အကွက်ကို အပြည့်ဝိုင်းထားပါတယ်။ flow-root ကို ဖြုတ်ကြည့်ရင် အကွက်က ဘောင်အောက် ကျော်ထွက်ပါမယ်။',
    )),
  ], [ref('Floats', 'Reference/Properties/float'), ref('Block formatting context', 'Guides/Display/Block_formatting_context')]),

  page('fluid-sizing', p('Fluid sizing with CSS functions', 'CSS Functions နဲ့ အရွယ်အစား လိုက်ညှိခြင်း'), p(
    'Use CSS functions to combine units, set a maximum width, or let a heading grow within a range as the screen gets wider.',
    'CSS function တွေနဲ့ unit မတူတဲ့ တန်ဖိုးတွေ တွဲတွက်နိုင်ပါတယ်။ အကျယ် ကန့်သတ်နိုင်သလို မျက်နှာပြင်ကျယ်လာရင် ခေါင်းစဉ်အရွယ်ကို သတ်မှတ်ထားတဲ့ အတိုင်းအတာအတွင်း လိုက်ကြီးစေနိုင်ပါတယ်။',
  ), [
    sample('calc-and-min', p('Combine and compare lengths', 'အလျားတန်ဖိုးတွေ ပေါင်းတွက်ပြီး နှိုင်းခြင်း'), p(
      'calc() calculates a value from an expression such as 100% - 2rem. min() chooses the smaller result, letting a panel fit a narrow space while capping its width on large screens.',
      'calc() က 100% - 2rem လို တွက်ချက်မှုကနေ တန်ဖိုးထုတ်ပေးပါတယ်။ min() က နှစ်ခုထဲက ငယ်တဲ့ရလဒ်ကို သုံးလို့ နေရာကျဉ်းရင် အကွက်က လိုက်ကျဉ်းပြီး နေရာကျယ်ရင်လည်း သတ်မှတ်ထားတဲ့ အကျယ်ထက် မကျော်ပါဘူး။',
    ), `main { box-sizing: border-box; inline-size: min(calc(100% - 2rem), 36rem); margin-inline: auto; padding: 1rem; border: 1px solid teal; }`, '<main>Workshop schedule</main>', p(
      'On a narrow screen, the centered panel leaves space on both sides. On a wide screen, it stops growing at 36rem.',
      'မျက်နှာပြင်ကျဉ်းရင် အလယ်က အကွက်ရဲ့ ဘေးနှစ်ဖက်မှာ နေရာလွတ် ကျန်ပါမယ်။ မျက်နှာပြင်ကျယ်လာရင် 36rem မှာ အကျယ်တိုးတာ ရပ်ပါမယ်။',
    )),
    sample('clamp', p('Keep a fluid font size within limits', 'စာလုံးအရွယ်ကို သတ်မှတ်ထားတဲ့ အတိုင်းအတာထဲမှာ လိုက်ညှိခြင်း'), p(
      'clamp(minimum, preferred, maximum) uses the preferred value when it is within the bounds. Use a relative unit alongside a viewport unit in the preferred value and test the result with zoom.',
      'clamp(အနည်းဆုံး၊ ဦးစားပေးတန်ဖိုး၊ အများဆုံး) မှာ ဦးစားပေးတန်ဖိုးက သတ်မှတ်ထားတဲ့ ဘောင်ထဲရှိရင် အဲဒီတန်ဖိုးကို သုံးပါတယ်။ ဦးစားပေးတန်ဖိုးမှာ rem နဲ့ vw လို unit တွေကို တွဲသုံးပြီး browser zoom နဲ့ပါ စမ်းကြည့်ပါ။',
    ), `h1 { font-size: clamp(1.5rem, 1rem + 3vw, 3rem); }
p { font-size: 1rem; }`, '<h1>Workshop schedule</h1><p>Find your next session.</p>', p(
      'Resize the browser. The heading adjusts between 1.5rem and 3rem, while the paragraph remains 1rem.',
      'Browser အကျယ်ပြောင်းကြည့်ပါ။ ခေါင်းစဉ်က 1.5rem နဲ့ 3rem ကြားမှာ လိုက်ပြောင်းပြီး စာပိုဒ်က 1rem ပဲ ရှိပါမယ်။',
    )),
  ], [ref('calc()', 'Reference/Values/calc'), ref('min()', 'Reference/Values/min'), ref('clamp()', 'Reference/Values/clamp')]),
];
