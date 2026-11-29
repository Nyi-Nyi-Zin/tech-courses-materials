import { p } from './content.js';
import { demoPage } from './examples.js';
import { referenceLesson } from './catalog-page.js';

const row = (value, en, my) => [value, p(en, my)];
const group = (id, en, my, pages) => ({ id, title: p(en, my), pages });
const required = row('required', 'An empty field prevents a normal validated submission.', 'Field ဗလာဖြစ်နေရင် ပုံမှန် validation စစ်ပြီး form submit မလုပ်နိုင်ပါဘူး။');
const limits = row('min / max', 'Sets the lowest and highest permitted values.', 'လက်ခံမယ့် အနိမ့်ဆုံးနဲ့ အမြင့်ဆုံး တန်ဖိုး သတ်မှတ်ပါတယ်။');
const textLength = row('minlength / maxlength', 'Sets the minimum and maximum text length for user-entered input.', 'အသုံးပြုသူ ရိုက်ထည့်တဲ့စာရဲ့ အနည်းဆုံးနဲ့ အများဆုံး အရှည် သတ်မှတ်ပါတယ်။');
const pattern = row('pattern', 'Adds a pattern the entire nonempty value must match.', 'ဗလာမဟုတ်တဲ့ တန်ဖိုးတစ်ခုလုံး ကိုက်ရမယ့် pattern သတ်မှတ်ပါတယ်။');
const formFixture = field => `<form id="demo">
  ${field}
  <button type="submit">Check</button>
</form>
<output id="response"></output>`;
const showResult = `const form = document.querySelector('#demo');
form.addEventListener('click', event => {
  const submitter = event.target.closest('[type="submit"], [type="image"]');
  if (!submitter) return;
  event.preventDefault();
  if (!form.noValidate && !submitter.formNoValidate && !form.reportValidity()) return;
  const values = new FormData(form, submitter);
  document.querySelector('#response').textContent =
    'Passed validation. Fields received: ' + [...values.keys()].join(', ');
});`;
const styles = 'form { display: grid; gap: 12px; justify-items: start; } output { display: block; margin-top: 10px; }';
const pickerNote = p('Picker appearance varies by browser and device. Submit a value in range to see the validation result.', 'Picker ပုံစံက browser နဲ့ device အလိုက် ကွာနိုင်ပါတယ်။ သတ်မှတ်ထားတဲ့ အပိုင်းအခြားထဲက တန်ဖိုးပေးပြီး validation ရလဒ်ကို ကြည့်ပါ။');

function input(type, english, burmese, intro, rows, markup, expected, mode = 'form') {
  const title = p(english + ' (type="' + type + '")', burmese + ' (type="' + type + '")');
  return referenceLesson({
    id: 'input-' + type, title, intro, rows, input: true,
    code: demoPage(english, mode === 'form' ? formFixture(markup) : markup, styles, mode === 'form' ? showResult : ''),
    expected,
    source: 'Web/HTML/Reference/Elements/input/' + type,
  });
}

const dateType = (type, english, burmese, intro, value, min, max, extra) => input(
  type, english, burmese, intro, [
    row('value="' + value + '"', 'The machine-readable default value, independent of the visual format.', 'ပြတဲ့ပုံစံ ကွာနိုင်ပေမယ့် code နဲ့ ဖတ်လို့ရတဲ့ မူလတန်ဖိုးပါ။'),
    limits, required, ...(extra ? [extra] : []),
  ],
  `<label>Choose a value <input name="selection" type="${type}" value="${value}" min="${min}" max="${max}" required></label>`,
  pickerNote,
);

export const inputTypes = [
  group('text-input-types', 'Text and contact fields', 'စာသားနဲ့ ဆက်သွယ်ရန် Field များ', [
    input('text', 'Text input', 'စာသားရိုက်ရန်', p('Use a single-line text field for names and other short text. The text type is also the default when type is omitted.', 'နာမည်နဲ့ စာတိုအတွက် တစ်လိုင်းစာ field သုံးပါ။ type မရေးထားရင် text က မူလတန်ဖိုးပါ။'),
    [textLength, required, row('autocomplete="name"', 'Tells the browser this field expects a person’s full name.', 'ဒီ field မှာ လူတစ်ယောက်ရဲ့ နာမည်အပြည့် ထည့်မယ်လို့ browser ကို ပြောပါတယ်။')],
    '<label>Full name <input type="text" name="full-name" minlength="2" maxlength="40" autocomplete="name" required></label>',
    p('Press Check with the field empty, then enter a name and check again.', 'Field ဗလာနဲ့ Check နှိပ်ပါ။ ပြီးရင် နာမည်ထည့်ပြီး ထပ်စစ်ကြည့်ပါ။')),

    input('search', 'Search field', 'ရှာဖွေရန် Field', p('Collect a search query in a single line. Some browsers add a clear button.', 'ရှာမယ့် စာသားကို တစ်လိုင်းနဲ့ ဖြည့်ပါတယ်။ Browser တချို့မှာ ရေးထားတာ ရှင်းဖို့ ခလုတ် ပါပါတယ်။'),
    [textLength, row('placeholder="Search workshops"', 'Shows a hint until the user starts typing. Use a label for the field name.', 'စာမရိုက်ရသေးရင် hint ပြပါတယ်။ Field နာမည်အတွက် label သုံးပါ။')],
    '<label>Search <input type="search" name="query" placeholder="Search workshops" maxlength="60"></label>',
    p('Enter a keyword. Use the clear control if your browser shows it.', 'Keyword တစ်ခု ရိုက်ပါ။ Browser မှာ clear ခလုတ် ပေါ်ရင် နှိပ်ကြည့်ပါ။')),

    input('tel', 'Telephone input', 'ဖုန်းနံပါတ် ရိုက်ရန်', p('Collect a phone number. A mobile browser can show a telephone keyboard. Add a suitable pattern if you require a particular format.', 'ဖုန်းနံပါတ် တောင်းတဲ့အခါ သုံးပါတယ်။ Mobile browser မှာ ဖုန်းနံပါတ် keyboard ပြနိုင်ပါတယ်။ ပုံစံတစ်မျိုးတည်း လက်ခံချင်ရင် pattern ပေးပါ။'),
    [row('autocomplete="tel"', 'Marks this field as a phone number for autofill.', 'Autofill အတွက် ဖုန်းနံပါတ် field လို့ သတ်မှတ်ပါတယ်။'), pattern, required],
    '<label>7-digit extension <input type="tel" name="extension" pattern="[0-9]{7}" autocomplete="off" required></label>',
    p('This example accepts exactly seven digits. Compare 123 with 1234567.', 'ဒီနမူနာက ဂဏန်း ခုနစ်လုံးတိတိ လက်ခံပါတယ်။ 123 နဲ့ 1234567 ကို နှိုင်းစမ်းပါ။')),

    input('url', 'URL input', 'URL ရိုက်ရန်', p('Collect a web address. A nonempty value must have a valid absolute URL format to pass native validation.', 'Web လိပ်စာ တောင်းတဲ့အခါ သုံးပါတယ်။ ဗလာမဟုတ်တဲ့ တန်ဖိုးက absolute URL ပုံစံ မှန်ရင် native validation အောင်ပါတယ်။'),
    [row('placeholder="https://example.com"', 'Shows the expected URL format.', 'ထည့်ရမယ့် URL ပုံစံကို hint ပြပါတယ်။'), pattern, required],
    '<label>Website <input type="url" name="website" placeholder="https://example.com" required></label>',
    p('Try example.com, then try https://example.com. The second has a URL scheme.', 'example.com နဲ့ https://example.com ကို အစဉ်လိုက် စမ်းပါ။ ဒုတိယမှာ URL scheme ပါပါတယ်။')),

    input('email', 'Email input', 'Email ရိုက်ရန်', p('Collect an email address and check its format in the browser. The format check cannot confirm that an inbox exists.', 'Email လိပ်စာ ဖြည့်တဲ့အခါ browser က ပုံစံကို စစ်ပါတယ်။ Inbox တကယ်ရှိမရှိကို ပုံစံစစ်ရုံနဲ့ မသိနိုင်ပါဘူး။'),
    [row('multiple', 'Accepts several addresses separated by commas.', 'Comma နဲ့ ခွဲထားတဲ့ email လိပ်စာတစ်ခုထက်ပို လက်ခံပါတယ်။'), pattern, required],
    '<label>Recipients <input type="email" name="recipients" multiple required></label>',
    p('Enter two addresses separated by a comma, such as a@example.com, b@example.com.', 'a@example.com, b@example.com လို comma ခြားပြီး email လိပ်စာနှစ်ခု ရိုက်ပါ။')),

    input('password', 'Password input', 'Password ရိုက်ရန်', p('Hide the characters while the user types. Use login or signup autocomplete hints so password managers can help.', 'ရိုက်ထည့်တဲ့ စာလုံးတွေကို ဖုံးပေးပါတယ်။ Password manager သုံးရလွယ်အောင် login ဒါမှမဟုတ် signup နဲ့ ကိုက်တဲ့ autocomplete ထည့်ပါ။'),
    [row('autocomplete="current-password"', 'Indicates the existing password for a login form.', 'Login form မှာ သုံးနေတဲ့ password ကို တောင်းတာပါ။'), row('autocomplete="new-password"', 'Indicates the user is choosing a new password.', 'Password အသစ် သတ်မှတ်ဖို့ ဖြစ်ပါတယ်။'), textLength, required],
    '<label>Sample password <input type="password" name="sample-password" minlength="8" autocomplete="new-password" required></label>',
    p('Type a fake value of at least eight characters. The browser masks it, and the demo shows only the field name.', 'နမူနာ စာလုံး အနည်းဆုံး ရှစ်လုံး ရိုက်ပါ။ Browser က စာလုံးတွေကို ဖုံးပြီး နမူနာက field နာမည်ပဲ ပြပါတယ်။')),
  ]),
  group('date-time-input-types', 'Date and time fields', 'ရက်စွဲနဲ့ အချိန် Field များ', [
    dateType('date', 'Date input', 'ရက်စွဲ ရွေးရန်', p('Collect a year, month, and day. The value uses the YYYY-MM-DD format.', 'နှစ်၊ လနဲ့ ရက် ရွေးဖို့ပါ။ တန်ဖိုးက YYYY-MM-DD ပုံစံ ဖြစ်ပါတယ်။'), '2026-11-29', '2026-11-01', '2026-12-31'),
    dateType('month', 'Month input', 'လနဲ့ နှစ် ရွေးရန်', p('Collect a year and month. The value uses the YYYY-MM format. Browsers without a month picker can show a text input.', 'နှစ်နဲ့ လ ရွေးဖို့ပါ။ တန်ဖိုးက YYYY-MM ပုံစံပါ။ Month picker မပံ့ပိုးတဲ့ browser မှာ စာသားရိုက်ရတဲ့ field ပေါ်နိုင်ပါတယ်။'), '2026-11', '2026-01', '2026-12'),
    dateType('week', 'Week input', 'နှစ်နဲ့ ရက်သတ္တပတ် ရွေးရန်', p('Collect a year and ISO week number. A value such as 2026-W48 identifies week 48. Some browsers fall back to a text field.', 'နှစ်နဲ့ ISO ရက်သတ္တပတ် နံပါတ် ရွေးဖို့ပါ။ 2026-W48 ဆို ၄၈ ပတ်မြောက် ဖြစ်ပါတယ်။ Browser တချို့မှာ စာသား field ပဲ ပေါ်နိုင်ပါတယ်။'), '2026-W48', '2026-W01', '2026-W53'),
    dateType('time', 'Time input', 'အချိန် ရွေးရန်', p('Collect a time without a date or time zone. Its value uses 24-hour time regardless of how it is shown.', 'ရက်စွဲနဲ့ time zone မပါဘဲ အချိန်ရွေးဖို့ပါ။ ပြတဲ့ပုံစံ ဘယ်လိုဖြစ်ဖြစ် တန်ဖိုးထဲမှာ ၂၄ နာရီစနစ် သုံးပါတယ်။'), '09:30', '09:00', '18:00', row('step', 'Controls the allowed increment in seconds. The default is 60 seconds.', 'ခွင့်ပြုတဲ့ အချိန်ခြားကို စက္ကန့်နဲ့ သတ်မှတ်ပါတယ်။ မူလတန်ဖိုး 60 စက္ကန့်ပါ။')),
    dateType('datetime-local', 'Local date and time input', 'ရက်စွဲနဲ့ အချိန် ရွေးရန်', p('Collect a date and time without a time-zone offset. Ask for the time zone separately when it matters.', 'Time-zone offset မပါဘဲ ရက်စွဲနဲ့ အချိန် ရွေးဖို့ပါ။ Time zone လိုအပ်တဲ့အလုပ်ဆို သီးသန့် တောင်းပါ။'), '2026-11-29T09:30', '2026-11-29T09:00', '2026-11-29T18:00', row('step', 'The allowed increment is in seconds. The default is 60 seconds.', 'အချိန်ခြားကို စက္ကန့်နဲ့ သတ်မှတ်ပါတယ်။ မူလ 60 စက္ကန့်ပါ။')),
  ]),
  group('numeric-picker-types', 'Numbers and pickers', 'ကိန်းဂဏန်းနဲ့ Picker များ', [
    input('number', 'Number input', 'ကိန်းဂဏန်း ရိုက်ရန်', p('Use this input for numeric quantities. Use a text field for digit strings such as IDs that can begin with zero.', 'အရေအတွက်လို ဂဏန်းတန်ဖိုးတွေအတွက် သုံးပါ။ သုညနဲ့ စနိုင်တဲ့ ID လို ဂဏန်းစာသားတွေအတွက် text field သုံးပါ။'),
    [limits, row('step="0.5" / step="any"', 'Allows values on half-unit steps, or any permitted number with any. The default step is 1.', 'တစ်ဝက်စီ တိုးတဲ့တန်ဖိုးတွေ ဒါမှမဟုတ် any သုံးရင် ခွင့်ပြုထားတဲ့ ဂဏန်းအားလုံး ရပါတယ်။ မူလ step က 1 ပါ။'), required],
    '<label>Hours <input type="number" name="hours" min="0" max="8" step="0.5" value="2" required></label>',
    p('2.5 passes native validation. 2.3 fails the half-hour step.', '2.5 က validation အောင်ပြီး 2.3 က နာရီဝက်တစ်ဆင့်နဲ့ မကိုက်ပါဘူး။')),

    input('range', 'Range slider', 'တန်ဖိုး ရွေးရန် Slider', p('Let the user choose an approximate number with a slider. Add an adjacent readout when the exact value matters.', 'Slider နဲ့ ခန့်မှန်းဂဏန်း ရွေးပါ။ တန်ဖိုးအတိအကျ မြင်ရဖို့လိုရင် ဘေးမှာ တန်ဖိုး ပြပေးပါ။'),
    [row('min="0" / max="100"', 'The default bounds are 0 and 100.', 'မူလ အနိမ့်ဆုံး 0 နဲ့ အမြင့်ဆုံး 100 ပါ။'), row('step="5"', 'Moves in increments of five.', 'တစ်ဆင့်ကို ငါးစီ ရွှေ့ပါတယ်။'), row('value="25"', 'Sets the initial slider position.', 'Slider ရဲ့ စတင်နေရာ သတ်မှတ်ပါတယ်။')],
    '<label>Volume <input type="range" name="volume" min="0" max="100" step="5" value="25" oninput="level.value = this.value"></label>\n<output id="level">25</output>',
    p('Move the slider and watch its numeric value update in increments of five.', 'Slider ရွှေ့ရင် ဘေးက ဂဏန်း ငါးစီပြောင်းတာ တွေ့ရပါမယ်။')),

    input('color', 'Color picker', 'အရောင် ရွေးရန်', p('Open the browser’s color picker. A six-digit hex color works across common browser implementations.', 'Browser ရဲ့ color picker ကို ဖွင့်ပါတယ်။ Hex digit ခြောက်လုံးပါတဲ့ အရောင်တန်ဖိုးကို browser အများစုမှာ သုံးနိုင်ပါတယ်။'),
    [row('value="#008080"', 'Sets the starting color.', 'စဖွင့်ချိန် အရောင် သတ်မှတ်ပါတယ်။'), row('alpha / colorspace', 'Newer options can expose alpha or a wider color space where supported.', 'Browser ပံ့ပိုးရင် alpha ဒါမှမဟုတ် ပိုကျယ်တဲ့ color space ရွေးနိုင်ပါတယ်။')],
    '<label>Accent color <input type="color" value="#008080" oninput="swatch.value = this.value"></label>\n<output id="swatch">#008080</output>',
    p('Pick a different color and compare the displayed value.', 'အရောင်အသစ် ရွေးပြီး တန်ဖိုး ဘယ်လိုပြောင်းလဲ ကြည့်ပါ။')),
  ]),
  group('choice-file-types', 'Choices and files', 'ရွေးချယ်စရာနဲ့ ဖိုင် Field များ', [
    input('checkbox', 'Checkbox', 'အမှန်ခြစ်ရန် Checkbox', p('Let users turn an option on or off. Checkboxes are independent even when they share a name.', 'Option တစ်ခုကို အဖွင့်အပိတ် လုပ်နိုင်ပါတယ်။ နာမည်တူရင်တောင် checkbox တစ်ခုချင်း သီးသန့် ခြစ်နိုင်ပါတယ်။'),
    [row('checked', 'Makes a checkbox selected initially.', 'စဖွင့်ချိန်မှာ အမှန်ခြစ်ထားပေးပါတယ်။'), row('value="email"', 'A checked field submits this value. Unchecked checkboxes are omitted.', 'အမှန်ခြစ်ထားမှ ဒီတန်ဖိုး ပါပါတယ်။ အမှန်မခြစ်ရင် form data မှာ မပါပါဘူး။'), required],
    '<label><input type="checkbox" name="updates" value="email"> Email updates</label>\n<label><input type="checkbox" name="updates" value="sms" checked> SMS updates</label>',
    p('Toggle both options. Each can be selected or cleared independently.', 'Option နှစ်ခုလုံးကို စမ်းနှိပ်ပါ။ တစ်ခုချင်းစီ သီးသန့် အမှန်ခြစ်နိုင်၊ ဖြုတ်နိုင်ပါတယ်။')),

    input('radio', 'Radio button', 'တစ်ခုရွေးရန် Radio Button', p('Radio buttons with the same name in a form allow one selected option.', 'Form ထဲမှာ name တူတဲ့ radio button တွေထဲက တစ်ခုကိုပဲ ရွေးနိုင်ပါတယ်။'),
    [row('name="session"', 'Groups radio buttons in the same form.', 'Form တစ်ခုတည်းမှာ radio button တွေကို အုပ်စုဖွဲ့ပါတယ်။'), row('checked', 'Preselects one option.', 'Option တစ်ခုကို အစကတည်းက ရွေးထားပေးပါတယ်။'), row('value="morning"', 'Sends the selected option’s value.', 'ရွေးထားတဲ့ option ရဲ့ တန်ဖိုးကို ပို့ပါတယ်။')],
    '<fieldset><legend>Workshop time</legend>\n<label><input type="radio" name="session" value="morning" checked> Morning</label>\n<label><input type="radio" name="session" value="afternoon"> Afternoon</label></fieldset>',
    p('Choose Afternoon. The browser clears Morning automatically.', 'Afternoon ရွေးပါ။ Browser က Morning ကို အလိုအလျောက် ဖြုတ်ပေးပါတယ်။')),

    input('file', 'File picker', 'ဖိုင် ရွေးရန်', p('Allow users to choose local files. An upload form usually submits with POST and multipart/form-data.', 'ကိုယ့်စက်ထဲက ဖိုင်တွေကို ရွေးနိုင်ပါတယ်။ ဖိုင်တင်တဲ့ form မှာ ပုံမှန် POST နဲ့ multipart/form-data သုံးပါတယ်။'),
    [row('accept=".pdf,image/*"', 'Suggests file types in the chooser. Validate the file’s type and size on the server.', 'File chooser မှာ ဖိုင်အမျိုးအစား အကြံပြုပါတယ်။ တင်လိုက်တဲ့ဖိုင်ရဲ့ အမျိုးအစားနဲ့ အရွယ်အစားကို server မှာ စစ်ပါ။'), row('multiple', 'Allows choosing more than one file.', 'ဖိုင်တစ်ခုထက်ပို ရွေးခွင့်ပေးပါတယ်။'), required],
    '<label>Handouts <input type="file" name="handouts" accept=".pdf,image/*" multiple required></label>',
    p('Open the chooser. The demo keeps any selected files in the browser.', 'File chooser ကို ဖွင့်ကြည့်ပါ။ ရွေးထားတဲ့ ဖိုင်တွေက နမူနာ browser ထဲမှာပဲ ရှိပါတယ်။')),
  ]),
  group('form-action-types', 'Form actions and hidden values', 'Form လုပ်ဆောင်ချက်နဲ့ ဖျောက်ထားတဲ့ တန်ဖိုးများ', [
    input('hidden', 'Hidden input', 'ဖျောက်ထားတဲ့ Input', p('Include a value when submitting a form without showing a field. A user can still inspect or change the value in the browser.', 'Field မပေါ်ဘဲ form နဲ့အတူ တန်ဖိုးပို့ဖို့ သုံးပါတယ်။ Browser ထဲမှာ အသုံးပြုသူက တန်ဖိုးကို ကြည့်နိုင်၊ ပြင်နိုင်ပါတယ်။'),
    [row('name="workshop-id"', 'Names the form data entry.', 'Form data ထဲက တန်ဖိုးအတွက် နာမည် သတ်မှတ်ပါတယ်။'), row('value="web-101"', 'The value submitted with that name.', 'ဒီနာမည်နဲ့ တွဲပို့မယ့် တန်ဖိုးပါ။')],
    '<p>The workshop code is included with the form.</p>\n<input type="hidden" name="workshop-id" value="web-101">',
    p('Check shows workshop-id in the submitted field names even though there is no visible input.', 'Field မမြင်ရပေမယ့် Check နှိပ်ရင် ပို့လိုက်တဲ့ field နာမည်တွေထဲ workshop-id ပါပါတယ်။')),

    input('submit', 'Submit input', 'Form Submit လုပ်ရန် Input', p('Submit the surrounding form, after native validation when enabled.', 'Native validation ဖွင့်ထားရင် စစ်ပြီးမှ form ကို submit လုပ်ပါတယ်။'),
    [row('value="Register"', 'Sets the visible button label.', 'ခလုတ်ပေါ်က စာသား သတ်မှတ်ပါတယ်။'), row('name="action"', 'With a name, the activated submit input contributes its value.', 'Name ပေးထားရင် နှိပ်လိုက်တဲ့ submit input ရဲ့ တန်ဖိုး form data ထဲ ပါပါတယ်။'), row('formnovalidate', 'Skips native validation for submission through this control.', 'ဒီခလုတ်နဲ့ submit လုပ်တဲ့အခါ native validation ကို ကျော်ပါတယ်။')],
    '<label>Name <input name="name" required></label>\n<input type="submit" name="action" value="Register">',
    p('Register checks the required field. After a name is entered, the output includes action.', 'Register နှိပ်ရင် required field ကို စစ်ပါတယ်။ နာမည်ထည့်ပြီးရင် output ထဲမှာ action ပါလာပါမယ်။')),

    input('image', 'Image submit input', 'ပုံနဲ့ Form Submit လုပ်ရန် Input', p('Use an image as a submit control. Give it alt text that describes the action.', 'Form submit လုပ်တဲ့ ခလုတ်အဖြစ် ပုံ သုံးနိုင်ပါတယ်။ ဘာလုပ်ပေးမလဲ ဖော်ပြတဲ့ alt စာသား ထည့်ပါ။'),
    [row('src / alt', 'Provide the image source and an accessible name for the action.', 'ပုံရဲ့ လိပ်စာနဲ့ ဖတ်လို့ရတဲ့ လုပ်ဆောင်ချက်နာမည် ပေးပါတယ်။'), row('name="send"', 'A named image submits click coordinates as send.x and send.y.', 'name သတ်မှတ်ထားတဲ့ ပုံကို နှိပ်ရင် နှိပ်တဲ့နေရာကို send.x နဲ့ send.y အဖြစ် ပို့ပါတယ်။')],
    '<input type="image" name="send" alt="Send selection" width="44" height="44" src="data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2044%2044%27%3E%3Crect%20width=%2744%27%20height=%2744%27%20rx=%276%27%20fill=%27teal%27/%3E%3Cpath%20d=%27M10%2022h22m-8-8%208%208-8%208%27%20fill=%27none%27%20stroke=%27white%27%20stroke-width=%273%27/%3E%3C/svg%3E">',
    p('Click the arrow. The output lists coordinate fields.', 'မြားပုံကို နှိပ်ပါ။ Output ထဲမှာ နှိပ်တဲ့နေရာ field တွေ ပေါ်ပါမယ်။')),

    input('reset', 'Reset input', 'မူလတန်ဖိုး ပြန်ထားရန် Input', p('Restore form controls to their initial values. Use it only when users expect a reset action.', 'Form controls တွေကို စဖွင့်ချိန် တန်ဖိုးအတိုင်း ပြန်ထားပါတယ်။ အသုံးပြုသူက reset လုပ်ချင်တဲ့အခါ သုံးပါ။'),
    [row('value="Restore"', 'Changes the label shown on the reset control.', 'Reset ခလုတ်ပေါ်မှာ ပြမယ့် စာသား ပြောင်းပါတယ်။')],
    '<label>Room <input name="room" value="Room 2"></label>\n<input type="reset" value="Restore">',
    p('Change Room 2 to Room 3, then click Restore. The original text returns.', 'Room 2 ကို Room 3 ပြောင်းပြီး Restore နှိပ်ပါ။ မူလစာသား ပြန်ပေါ်ပါမယ်။')),

    input('button', 'Button input', 'နှိပ်ရန် Button Input', p('Creates a push button with no built-in form action. Add JavaScript for the behavior you want.', 'နှိပ်လို့ရတဲ့ ခလုတ် ဖန်တီးပါတယ်။ ကိုယ်လိုချင်တဲ့ လုပ်ဆောင်ချက်ကို JavaScript နဲ့ ထည့်ပါ။'),
    [row('value="Show room"', 'Sets the label shown on the button.', 'ခလုတ်ပေါ်က စာသားကို သတ်မှတ်ပါတယ်။'), row('disabled', 'Prevents interaction while present.', 'ဒီ attribute ပါရင် နှိပ်လို့ မရပါဘူး။')],
    '<input type="button" value="Show room" onclick="room.value = \'Room 2\'">\n<output id="room"></output>',
    p('Click Show room to update the text through JavaScript.', 'Show room ကို နှိပ်ရင် JavaScript က စာသားကို ပြောင်းပေးပါမယ်။'), 'standalone'),
  ]),
];
