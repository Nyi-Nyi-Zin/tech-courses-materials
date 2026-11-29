import { p } from './content.js';
import { selectors, selectorOverview } from './selector-lessons.js?v=111';
import { flexboxProperties, gridProperties } from './layout-property-lessons.js?v=111';
import { inputTypes } from './input-type-lessons.js?v=111';

export const catalogOverviews = { css: [selectorOverview] };

const catalogs = {
  css: { selectors, flexbox: flexboxProperties, grid: gridProperties },
  html: { 'form-field-types': inputTypes },
};

const indexIntroduction = {
  flexbox: p(
    'Flexbox lays out a group of items along one main axis. Set display: flex on the container. Then choose the direction, wrapping and alignment on that container, or change sizing and alignment on an individual item.',
    'Flexbox က item တွေကို main axis တစ်ခုအတိုင်း စီပေးပါတယ်။ Container မှာ display: flex ရေးပါ။ စီမယ့် ဦးတည်ချက်၊ လိုင်းဆင်းပုံနဲ့ အားလုံးရဲ့ alignment ကို container မှာ သတ်မှတ်ပါ။ အရွယ်နဲ့ နေရာကို item တစ်ခုချင်းလည်း ညှိနိုင်ပါတယ်။',
  ),
  grid: p(
    'Grid arranges content in rows and columns. Set display: grid on the parent to create a grid container. Define tracks and gaps on the container, then position or align individual items.',
    'Grid က အကြောင်းအရာတွေကို row နဲ့ column အလိုက် စီပေးပါတယ်။ Parent မှာ display: grid ရေးပါ။ Row၊ column နဲ့ အကွာအဝေးကို container မှာ သတ်မှတ်ပြီး item တစ်ခုချင်းကို လိုသလို နေရာချနိုင်ပါတယ်။',
  ),
  'form-field-types': p(
    'The type attribute controls what kind of input the browser shows and which values it accepts. HTML defines 22 current input types. Pick one by the kind of information you want to collect or the action the control should perform.',
    'type attribute က browser မှာ ဘယ်လို input ပေါ်မလဲ၊ ဘယ်တန်ဖိုးတွေ လက်ခံမလဲ သတ်မှတ်ပါတယ်။ HTML မှာ လက်ရှိ input type ၂၂ မျိုးရှိပါတယ်။ ဖြည့်စေချင်တဲ့ အချက်အလက် ဒါမှမဟုတ် လုပ်ဆောင်ချက်အလိုက် ရွေးပါ။',
  ),
};

const indexTitle = {
  'form-field-types': p('HTML Input Types', 'HTML Input Type များ'),
};

export function withCatalog(guideId, lesson) {
  const groups = catalogs[guideId]?.[lesson.id];
  if (!groups) return lesson;
  const title = indexTitle[lesson.id] ?? lesson.title;
  const parentLesson = { id: lesson.id, title };
  return {
    ...lesson,
    title,
    intro: indexIntroduction[lesson.id] ?? lesson.intro,
    catalogGroups: groups.map(group => ({
      ...group,
      pages: group.pages.map(page => ({ ...page, parentLesson })),
    })),
  };
}

export function expandCatalog(lesson) {
  return [lesson, ...(lesson.catalogGroups?.flatMap(group => group.pages) ?? [])];
}
