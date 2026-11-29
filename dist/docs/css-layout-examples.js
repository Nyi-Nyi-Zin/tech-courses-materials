import { browserDemo } from './lesson-example.js';

const items = '<div class="layout">\n  <div>Pen</div>\n  <div>Notebook</div>\n  <div>Folder</div>\n</div>';
const boxes = `
.layout { border: 1px dashed #577; }
.layout > * { box-sizing: border-box; padding: 4px; background: #d6efea; }`;

export const flexExamples = [
  browserDemo('inline-flex', 'Put a flex group inside a sentence', 'စာကြောင်းထဲမှာ inline-flex သုံးပုံ',
    'Both flex and inline-flex arrange the direct children as flex items. The difference is how the container itself sits beside other content. A nested element stays inside its parent item.',
    'flex နဲ့ inline-flex နှစ်မျိုးလုံးမှာ container ရဲ့ တိုက်ရိုက် child တွေက flex item ဖြစ်ပါတယ်။ ကွာတာက container ကိုယ်တိုင် ဘယ်နေရာယူသလဲ ဆိုတာပါ။ Item ထဲမှာ ထပ်ထည့်ထားတဲ့ element က အဲဒီ item ထဲမှာပဲ ရှိနေပါတယ်။',
    'The two tags sit beside “Topics”. Change inline-flex to flex and the group starts on a new line.',
    'HTML နဲ့ CSS က Topics ရဲ့ဘေးမှာ ပေါ်ပါတယ်။ inline-flex ကို flex လို့ ပြောင်းရင် tag နှစ်ခုပါတဲ့ အုပ်စုက နောက်တစ်ကြောင်းမှာ စပါမယ်။',
    '<p>Topics <span class="layout"><span>HTML</span><span>CSS</span></span></p>',
    { css: '.layout { display: inline-flex; gap: 6px; }' + boxes }),
  browserDemo('flex-sizing', 'Calculate how much each item grows or shrinks', 'နေရာပိုရင် ဘယ်လောက်ကျယ်ပြီး မလောက်ရင် ဘယ်လောက်ကျုံ့မလဲ',
    'Read flex: 1 1 60px as grow, shrink, basis. Each item starts at 60px. At 300px there are 120px left. Grow factors of 1, 2 and 1 split that extra width into 30px, 60px and 30px. When space is short, shrink factors are weighted by the starting sizes. Minimum sizes can limit the result.',
    'flex: 1 1 60px မှာ အစဉ်လိုက် grow၊ shrink နဲ့ basis ကို ရေးထားပါတယ်။ သုံးကွက်လုံး 60px စီကနေ စတွက်လို့ 300px ထဲမှာ 120px ကျန်ပါတယ်။ Grow တန်ဖိုး 1၊ 2၊ 1 အလိုက် အပိုအကျယ် 30px၊ 60px၊ 30px စီ ရပါတယ်။ နေရာမလောက်တဲ့အခါ ဘယ်လောက်ကျုံ့မလဲဆိုတာ shrink တန်ဖိုးနဲ့ စတွက်တဲ့အရွယ် နှစ်ခုလုံးပေါ် မူတည်ပါတယ်။ Item ရဲ့ အနည်းဆုံးအရွယ်ရောက်ရင် ဆက်မကျုံ့တော့ပါဘူး။',
    'At 300px the widths are 90px, 120px and 90px. Set width to 150px and all three shrink to 50px. Give the middle item flex-shrink: 0 and it keeps 60px.',
    '300px မှာ အကျယ်တွေက 90px၊ 120px၊ 90px ဖြစ်ပါတယ်။ Width ကို 150px ပြောင်းရင် သုံးကွက်လုံး 50px စီ ဖြစ်ပါတယ်။ အလယ်က item ကို flex-shrink: 0 ပေးရင် သူ့အကျယ်က 60px အတိုင်း ကျန်ပါမယ်။',
    items, { css: `.layout { display: flex; width: 300px; max-width: 100%; }
.layout > * { flex: 1 1 60px; min-width: 0; overflow-wrap: anywhere; }
.layout > :nth-child(2) { flex-grow: 2; }` + boxes }),
  browserDemo('flex-presets', 'Keep a button fixed while the file name shrinks', 'ဖိုင်နာမည်ကို ကျုံ့စေပြီး ခလုတ်အကျယ်ကို ထိန်းထားပုံ',
    'The initial flex value is 0 1 auto. flex: auto (1 1 auto) starts from the item’s width or content and lets it grow or shrink. flex: none (0 0 auto) keeps its size. For equal shares, flex: 1 1 0 starts from zero. In a row, min-width: 0 allows a label to shrink below its content width.',
    'မူလ flex တန်ဖိုးက 0 1 auto ပါ။ flex: auto (1 1 auto) ဆိုရင် item ရဲ့ width ဒါမှမဟုတ် အထဲက စာသားအရွယ်ကနေ စတွက်ပြီး ကျယ်နိုင်၊ ကျုံ့နိုင်ပါတယ်။ flex: none (0 0 auto) ဆိုရင် မူလအရွယ်ကို ထိန်းထားပါတယ်။ နေရာကို အညီအမျှ ခွဲချင်ရင် flex: 1 1 0 နဲ့ သုညကနေ စတွက်နိုင်ပါတယ်။ Row ထဲက စာသားအရှည်ကြီးကို နေရာကျဉ်းပေးချင်ရင် min-width: 0 သုံးပါ။',
    'At 14rem the label ends with an ellipsis and Download remains visible. Increase the width to reveal the full name.',
    '14rem မှာ ဖိုင်နာမည်အဆုံးက … ဖြစ်သွားပြီး Download ခလုတ်ကို ဆက်မြင်ရပါတယ်။ Width ကို တိုးပြီး ဖိုင်နာမည်အပြည့် ပေါ်လာပုံ စမ်းကြည့်ပါ။',
    '<div class="layout"><span class="name">November-project-notes-final.pdf</span><button>Download</button></div>',
    { css: `.layout { display: flex; align-items: center; gap: 8px; width: 14rem; max-width: 100%; }
.name { flex: auto; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
button { flex: none; }` + boxes }),
  browserDemo('wrapped-lines', 'Align whole lines and individual items', 'လိုင်းတွေကို ညှိတာနဲ့ item တစ်ခုချင်းကို ညှိတာ',
    'flex-flow combines direction and wrapping. With row wrap, each line distributes its own space. align-content positions the lines when the cross axis has spare room. align-items aligns all items within their lines, and align-self overrides that for one item. Try stretch, center, end or baseline for item alignment.',
    'flex-flow မှာ direction နဲ့ wrap ကို တွဲရေးနိုင်ပါတယ်။ row wrap သုံးရင် လိုင်းတစ်လိုင်းစီက သူ့နေရာလွတ်ကို သီးသန့်ခွဲယူပါတယ်။ အမြင့်ပိုနေရင် align-content နဲ့ လိုင်းတွေကို နေရာချပါ။ လိုင်းထဲက item တွေကို align-items နဲ့ ညှိပြီး တစ်ခုတည်းကို သီးခြားညှိဖို့ align-self သုံးပါ။ Item တွေအတွက် stretch၊ center၊ end နဲ့ စာသားအောက်ခြေလိုင်းကို ညှိတဲ့ baseline တို့ကို စမ်းနိုင်ပါတယ်။',
    'The first and last lines touch opposite edges. Notebook sits at the bottom of the taller first line. Change space-between to center, then try wrap-reverse to reverse the line stacking direction.',
    'ပထမလိုင်းက အပေါ်၊ နောက်ဆုံးလိုင်းက အောက်မှာ ရှိပါတယ်။ Notebook က ပထမလိုင်းရဲ့ အောက်ခြေမှာ ရှိပါတယ်။ space-between ကို center ပြောင်းကြည့်ပါ။ ပြီးရင် wrap ကို wrap-reverse ပြောင်းပြီး လိုင်းတွေ အောက်ကနေ အပေါ်ကို စီပုံ ကြည့်ပါ။',
    items, { css: `.layout { display: flex; flex-flow: row wrap; width: 200px; height: 150px;
  gap: 8px; align-content: space-between; align-items: start; }
.layout > * { flex: 0 0 90px; }
.layout > :first-child { height: 52px; }
.layout > :nth-child(2) { align-self: end; }` + boxes }),
  browserDemo('auto-margin', 'Push the last toolbar action to the far edge', 'Toolbar ထဲက နောက်ဆုံးခလုတ်ကို တစ်ဖက်အစွန်းမှာ ထားပုံ',
    'gap sets the gutter between neighbors. An auto margin takes available space on its side before justify-content distributes what remains. margin-inline-start follows the writing direction, so the same toolbar works in a right-to-left layout.',
    'gap က ကပ်လျက်ရှိတဲ့ ခလုတ်တွေကြား အကွာအဝေးပါ။ Auto margin က justify-content နေရာမခွဲခင် သူ့ဘက်မှာ ရနိုင်တဲ့နေရာလွတ်ကို ယူပါတယ်။ margin-inline-start က စာရေးတဲ့ ဦးတည်ချက်အတိုင်း လိုက်လို့ ညာမှဘယ်ကို ရေးတဲ့ toolbar မှာလည်း သုံးနိုင်ပါတယ်။',
    'New and Open stay together. Help sits at the far edge. Add dir="rtl" to the div and check which edge Help uses.',
    'New နဲ့ Open က အတူရှိပြီး Help က တစ်ဖက်အစွန်းမှာ ပေါ်ပါတယ်။ div မှာ dir="rtl" ထည့်ပြီး Help ရောက်သွားတဲ့ဘက်ကို ကြည့်ပါ။',
    '<div class="layout"><button>New</button><button>Open</button><button>Help</button></div>',
    { css: '.layout { display: flex; gap: 8px; }\n.layout > :last-child { margin-inline-start: auto; }' + boxes }),
  browserDemo('visual-order', 'Compare visual order with keyboard order', 'မြင်ရတဲ့အစီအစဉ်နဲ့ Tab နှိပ်တဲ့အစီအစဉ်ကို စစ်ကြည့်ပုံ',
    'Items default to order: 0. Lower numbers appear first and ties follow source order. row-reverse and column-reverse reverse the main direction. These changes affect the layout while ordinary keyboard navigation still follows the HTML. Write the meaningful sequence in the HTML first.',
    'Item တိုင်းရဲ့ မူလ order က 0 ပါ။ တန်ဖိုးငယ်တာက အရင်ပေါ်ပြီး တန်ဖိုးတူရင် HTML အစဉ်အတိုင်း စီပါတယ်။ row-reverse နဲ့ column-reverse က main axis ဦးတည်ချက်ကို ပြောင်းပြန်လှည့်ပါတယ်။ မြင်ရတဲ့နေရာ ပြောင်းပေမယ့် ပုံမှန် Tab နှိပ်တဲ့အစဉ်က HTML အတိုင်းပါ။ ဒါကြောင့် ဖတ်သင့်တဲ့အစဉ်ကို HTML မှာ အရင်စီပါ။',
    'Review appears first. Click Draft and press Tab. Focus moves to Review, the next button in the HTML.',
    'Review က အစမှာ ပေါ်ပါတယ်။ Draft ကို နှိပ်ပြီး Tab နှိပ်ကြည့်ပါ။ HTML မှာ Draft နောက်က ခလုတ်ဖြစ်တဲ့ Review ဆီကို focus ရောက်ပါတယ်။',
    '<div class="layout"><button>Draft</button><button>Review</button><button>Publish</button></div>',
    { css: '.layout { display: flex; gap: 8px; }\n.layout > :nth-child(2) { order: -1; }' + boxes }),
];

export const gridExamples = [
  browserDemo('lines-and-tracks', 'Count tracks, cells and grid lines', 'Track၊ cell နဲ့ grid line တွေကို ရေတွက်ပုံ',
    'A track is the space between two neighboring lines. A cell is the intersection of one row and one column. Three columns have four boundary lines. grid-column and grid-row each accept a start and an end. span 2 covers two tracks. Negative line numbers count back from the end of the explicit grid.',
    'ကပ်လျက် grid line နှစ်ကြောင်းကြားက အကွာကို track လို့ ခေါ်ပါတယ်။ Row တစ်ခုနဲ့ column တစ်ခု ဆုံတဲ့အကွက်က cell ပါ။ Column 3 ခုရှိရင် နယ်နိမိတ်မျဉ်း 4 ကြောင်းရှိပါတယ်။ grid-column နဲ့ grid-row မှာ စမယ့်လိုင်းနဲ့ ဆုံးမယ့်လိုင်းကို ရေးနိုင်ပါတယ်။ span 2 ဆိုရင် track နှစ်ခုစာ ယူပါတယ်။ အနုတ်ကိန်းတွေက ကိုယ်သတ်မှတ်ထားတဲ့ grid ရဲ့ အဆုံးဘက်ကနေ ပြန်ရေတွက်တာပါ။',
    'Pen covers columns 1 and 2. Notebook takes column 3. Folder spans the next row. Turn on the Grid overlay in browser DevTools to see the line numbers.',
    'Pen က ပထမ column နှစ်ခု၊ Notebook က တတိယ column ကို ယူပါတယ်။ Folder က နောက်တစ်တန်းလုံး ယူပါတယ်။ Browser DevTools မှာ Grid overlay ဖွင့်ပြီး line နံပါတ်တွေကို ကြည့်ပါ။',
    items, { css: `.layout { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.layout > :first-child { grid-column: 1 / span 2; }
.layout > :last-child { grid-row: 2; grid-column: 1 / -1; }` + boxes }),
  browserDemo('implicit-tracks', 'Size rows that the browser adds', 'Browser က ထပ်ထည့်တဲ့ row တွေရဲ့ အမြင့် သတ်မှတ်ပုံ',
    'grid-template-rows and grid-template-columns define explicit tracks. When an item needs another row, the browser creates an implicit track. grid-auto-rows sets its size. With column-based placement, grid-auto-columns sizes additional columns. gap with two values sets row-gap first and column-gap second.',
    'grid-template-rows နဲ့ grid-template-columns မှာ ကိုယ်တိုင်သတ်မှတ်ထားတာတွေကို explicit track လို့ ခေါ်ပါတယ်။ Item ထည့်ဖို့ row လိုလာလို့ browser က ထပ်ဖန်တီးတာက implicit track ပါ။ အဲဒီ row ရဲ့ အမြင့်ကို grid-auto-rows နဲ့ ပေးနိုင်ပါတယ်။ Column ဘက်မှာ အသစ်ထပ်တိုးရင် grid-auto-columns နဲ့ အကျယ်ပေးနိုင်ပါတယ်။ gap မှာ တန်ဖိုးနှစ်ခုရေးရင် ပထမက row-gap၊ ဒုတိယက column-gap ပါ။',
    'The first row is 32px high. Folder starts a new row at least 64px high. Add a fourth and a fifth item to see which row sizes repeat.',
    'ပထမ row က 32px မြင့်ပြီး Folder ရှိတဲ့ row က အနည်းဆုံး 64px မြင့်ပါတယ်။ Item နှစ်ခု ထပ်ထည့်ပြီး ဘယ်အမြင့်နဲ့ row အသစ်တိုးလာလဲ စမ်းကြည့်ပါ။',
    items, { css: `.layout { display: grid; grid-template-columns: repeat(2, 1fr);
  grid-template-rows: 32px; grid-auto-rows: minmax(64px, auto); gap: 12px 6px; }` + boxes }),
  browserDemo('named-lines', 'Name lines and size tracks around content', 'Grid line တွေကို နာမည်ပေးပြီး စာသားအလိုက် အကျယ်ခွဲပုံ',
    'Names in square brackets label lines. max-content fits a label without soft wrapping. min-content uses its narrowest intrinsic width, and fit-content(10rem) allows growth toward the content width up to a limit, subject to the minimum. minmax(0, 1fr) lets the flexible track shrink below its automatic minimum.',
    'လေးထောင့်ကွင်းထဲမှာ grid line ရဲ့ နာမည် ရေးပါတယ်။ max-content က စာသားကို အလိုအလျောက် လိုင်းမဆင်းဘဲ ဆံ့မယ့်အကျယ် ယူပါတယ်။ min-content က ခွင့်ပြုထားတဲ့နေရာတိုင်းမှာ လိုင်းချိုးပြီး ရနိုင်တဲ့ အကျဉ်းဆုံးအကျယ်ကို ယူပါတယ်။ fit-content(10rem) နဲ့ အနည်းဆုံးအရွယ်ကို ထိန်းရင်း အကျယ်ဘယ်လောက်အထိ တိုးနိုင်မလဲ ကန့်သတ်နိုင်ပါတယ်။ minmax(0, 1fr) က ကျန်နေရာယူတဲ့ track ကို သူ့မူလအနည်းဆုံးအရွယ်အောက်အထိ ကျုံ့နိုင်စေပါတယ်။',
    'Status uses just enough width for its label. The description fills the rest. The note spans both columns using their named outside lines.',
    'Status က သူ့စာသားဆံ့ရုံ အကျယ်ယူပြီး ဖော်ပြချက်က ကျန်နေရာကို ယူပါတယ်။ Note က သတ်မှတ်ထားတဲ့ အပြင်ဘက် line နာမည်နှစ်ခုကို သုံးပြီး column နှစ်ခုလုံး ယူပါတယ်။',
    '<div class="layout"><strong>Status</strong><span>Ready for review</span><small>Note for the editor</small></div>',
    { css: `.layout { display: grid; gap: 6px;
  grid-template-columns: [start] max-content [details] minmax(0, 1fr) [end]; }
small { grid-column: start / end; }` + boxes }),
  browserDemo('auto-fill', 'Compare auto-fill and auto-fit with two cards', 'Card နှစ်ခုနဲ့ auto-fill၊ auto-fit ကို နှိုင်းယှဉ်ပုံ',
    'Both keywords repeat as many tracks as fit. auto-fill keeps empty tracks. auto-fit collapses empty tracks and their adjacent gutters, so occupied flexible tracks can use the space. The difference shows up when the container can fit more tracks than there are items.',
    'နှစ်မျိုးလုံးက ဆံ့သလောက် track အရေအတွက်ကို တွက်ပေးပါတယ်။ auto-fill က အသုံးမပြုတဲ့ track တွေအတွက်ပါ နေရာချန်ထားပါတယ်။ auto-fit က အလွတ် track နဲ့ ကပ်လျက် gap တွေကို ခေါက်ပေးလို့ item ရှိတဲ့ track တွေက အဲဒီနေရာကို ခွဲယူနိုင်ပါတယ်။ Card အရေအတွက်ထက် column ပိုဆံ့တဲ့အခါ ကွာခြားချက်ကို မြင်ရပါတယ်။',
    'At 360px, three 100px tracks fit. Two cards occupy the first two. Change auto-fill to auto-fit and they expand across the row.',
    'အကျယ် 360px မှာ အနည်းဆုံး 100px ရှိတဲ့ track သုံးခု ဆံ့ပါတယ်။ ပထမနှစ်ခုမှာပဲ card ရှိပါတယ်။ auto-fit ပြောင်းလိုက်ရင် card နှစ်ခုက တစ်တန်းလုံးအပြည့် ခွဲယူပါမယ်။',
    '<div class="layout"><div>Pen</div><div>Notebook</div></div>',
    { css: `.layout { display: grid; width: 360px; max-width: 100%; gap: 8px;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 100px), 1fr)); }` + boxes }),
  browserDemo('grid-alignment', 'Align the tracks, then align items inside cells', 'Grid တစ်ခုလုံးကို ညှိတာနဲ့ cell ထဲက item ကို ညှိတာ',
    'In the usual horizontal writing mode, justify works across columns and align works down rows. place-content combines align-content and justify-content to position the tracks in spare container space. place-items sets align-items and justify-items within every cell. place-self overrides those two settings for an individual item.',
    'ပုံမှန် အလျားလိုက် စာရေးတဲ့ပုံစံမှာ justify က ဘယ်ညာ၊ align က အပေါ်အောက် ညှိပါတယ်။ Container ထဲမှာ နေရာပိုရင် place-content (align-content၊ justify-content) နဲ့ track အစုကို နေရာချပါတယ်။ place-items (align-items၊ justify-items) က cell တိုင်းထဲက item ကို ညှိပါတယ်။ Item တစ်ခုကိုပဲ ပြောင်းချင်ရင် place-self သုံးပါ။',
    'The grid sits in the center of the dashed frame. Pen sits at the start of its cell while the others sit in the middle. Change place-items to stretch to see the full cells.',
    'Grid က ဘောင်ရဲ့အလယ်မှာ ရှိပါတယ်။ Pen က သူ့ cell ရဲ့ အစွန်းမှာရှိပြီး ကျန်တဲ့ item တွေက သူတို့ cell ရဲ့ အလယ်မှာ ရှိပါတယ်။ Cell အပြည့်အကျယ်ကို မြင်ရအောင် place-items ကို stretch ပြောင်းကြည့်ပါ။',
    items, { css: `.layout { display: grid; min-height: 150px; gap: 6px;
  grid-template-columns: repeat(2, 86px); grid-auto-rows: 50px;
  place-content: center; place-items: center; }
.layout > :first-child { place-self: start; }` + boxes }),
  browserDemo('auto-flow', 'Follow the automatic placement order', 'Grid က item တွေကို ဘယ်အစဉ်နဲ့ နေရာချသလဲ',
    'grid-auto-flow: row fills each row before moving down. column fills a column first and works well with a set of explicit rows. The dense option lets later items fill earlier holes. That can separate visual order from reading and keyboard order, so use a meaningful HTML order.',
    'grid-auto-flow: row ဆိုရင် row တစ်တန်းကို အရင်ဖြည့်ပြီးမှ အောက်ဆင်းပါတယ်။ column ဆိုရင် column လိုက် အရင်ဖြည့်လို့ row အရေအတွက်ကို ကြိုသတ်မှတ်ပြီး စမ်းကြည့်နိုင်ပါတယ်။ dense ထည့်ရင် နောက်မှလာတဲ့ item သေးသေးက အရင်ကျန်ခဲ့တဲ့ နေရာလွတ်ကို ပြန်ဖြည့်နိုင်ပါတယ်။ ဒီလိုစီရင် မြင်ရတဲ့အစဉ်က စာဖတ်တဲ့အစဉ်၊ Tab နှိပ်တဲ့အစဉ်နဲ့ ကွာသွားနိုင်လို့ HTML မှာ အဓိပ္ပါယ်ရှိတဲ့အစဉ်နဲ့ ရေးပါ။',
    'The two wide items leave a hole at the end of row one. Change row to row dense. Folder moves up to fill that hole.',
    'ပထမ item နှစ်ခုက နှစ်ကော်လံစီ ယူလို့ ပထမ row အဆုံးမှာ တစ်ကွက်လွတ်နေပါတယ်။ row ကို row dense ပြောင်းရင် Folder က အပေါ်တက်ပြီး အဲဒီနေရာကို ဖြည့်ပါမယ်။',
    items, { css: `.layout { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; grid-auto-flow: row; }
.layout > :nth-child(-n+2) { grid-column: span 2; }` + boxes }),
  browserDemo('overlap', 'Layer items in the same grid area', 'Grid area တစ်ခုထဲမှာ item တွေ ထပ်ထားပုံ',
    'Multiple items can occupy the same cell. The four values of grid-area give row-start, column-start, row-end and column-end. Use z-index to choose the front layer. This also works on a grid item with its default position.',
    'Cell တစ်ခုထဲမှာ item တစ်ခုထက်ပိုပြီး ထားနိုင်ပါတယ်။ grid-area မှာ တန်ဖိုးလေးခု ရေးရင် အစဉ်လိုက် row-start၊ column-start၊ row-end၊ column-end ပါ။ ဘယ် item က အပေါ်မှာ ပေါ်မလဲဆိုတာ z-index နဲ့ သတ်မှတ်နိုင်ပါတယ်။ Grid item ရဲ့ position ကို သီးခြားပြောင်းပေးဖို့ မလိုပါဘူး။',
    'New appears over the upper corner of the cover. Change the badge to z-index: 0 and the cover hides it.',
    'အဖုံးရဲ့ အပေါ်ထောင့်မှာ New ဆိုတဲ့ တံဆိပ် ပေါ်ပါတယ်။ တံဆိပ်ရဲ့ z-index ကို 0 ပြောင်းလိုက်ရင် အဖုံးက တံဆိပ်ကို ဖုံးသွားပါမယ်။',
    '<div class="layout"><div class="cover">Course notes</div><strong class="badge">New</strong></div>',
    { css: `.layout { display: grid; }
.layout > * { grid-area: 1 / 1 / 2 / 2; }
.cover { min-height: 80px; padding: 12px; background: #d6efea; z-index: 1; }
.badge { place-self: start end; padding: 4px; background: gold; z-index: 2; }` }),
  browserDemo('subgrid', 'Align nested rows with their parent using subgrid', 'subgrid နဲ့ အတွင်းက အကွက်တွေကို parent column အတိုင်း ညှိပုံ',
    'A nested grid normally sizes its own tracks. subgrid reuses the parent tracks on the chosen axis over the lines the child spans. Here each record spans both parent columns. The widest label sets one shared label width. You can inherit rows with grid-template-rows: subgrid as well.',
    'Grid ထဲမှာ နောက်ထပ် grid တစ်ခု ထည့်ရင် ပုံမှန်အားဖြင့် အတွင်းက grid က သူ့ track အရွယ်ကို သီးသန့်တွက်ပါတယ်။ subgrid သုံးရင် ရွေးထားတဲ့ axis မှာ child က ဖြတ်ယူထားတဲ့ parent track တွေရဲ့ အရွယ်ကို လိုက်သုံးပါတယ်။ ဒီမှာ မှတ်တမ်းတစ်ကြောင်းစီက parent column နှစ်ခုလုံးကို ယူပါတယ်။ အရှည်ဆုံး label က အားလုံးအတွက် label column အကျယ်ကို သတ်မှတ်ပေးပါတယ်။ Row တွေကို လိုက်ညှိချင်ရင် grid-template-rows: subgrid သုံးနိုင်ပါတယ်။',
    'Both values start on the same line. Replace subgrid with max-content 1fr on .record and each label gets its own width.',
    'တန်ဖိုးနှစ်ခုလုံးက ဘယ်ဘက်ကနေ တစ်ပြေးညီ စပါတယ်။ .record ထဲက subgrid ကို max-content 1fr ပြောင်းကြည့်ရင် label တွေက ကိုယ့်စာသားအရှည်အလိုက် သီးသန့်နေရာ ယူပါမယ်။',
    '<div class="layout">\n  <div class="record"><b>Name</b><span>Notebook</span></div>\n  <div class="record"><b>Stock status</b><span>Available</span></div>\n</div>',
    { css: `.layout { display: grid; grid-template-columns: max-content 1fr; gap: 8px; }
.record { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; }
.record > * { padding: 4px; background: #d6efea; }` }),
];
