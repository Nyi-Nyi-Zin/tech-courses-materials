const stage = (en, my, lessons) => ({ title: { en, my }, lessons });

export const learningPaths = {
  html: [
    stage("HTML Foundations", "HTML အခြေခံ", {
      'introduction': [],
      'getting-started': [],
      'elements': [],
      'structure': ['document'],
      'doctype': [],
      'attributes': [],
    }),
    stage("Text & Hierarchy", "စာသားနှင့် ခေါင်းစဉ်အဆင့်များ", {
      'headings': ['first-heading'],
      'paragraphs': [],
      'inline-text': ['text'],
      'text-semantics': [],
      'comments': [],
      'quotations': [],
      'entities': [],
    }),
    stage("Lists & Navigation", "စာရင်းများနှင့် လင့်ခ်များ", {
      'lists-and-disclosure': ['lists'],
      'content': ['links'],
      'file-paths': [],
    }),
    stage("Page Structure & Accessibility", "စာမျက်နှာ ဖွဲ့စည်းပုံနဲ့ Accessibility", {
      'containers': [],
      'accessibility': ['landmarks', 'keyboard-access'],
    }),
    stage("Images & Media", "ပုံ၊ အသံနှင့် ဗီဒီယို", {
      'images': ['images', 'responsive-images'],
      'media': ['media'],
      'icons-and-frames': [],
    }),
    stage("Data Tables", "ဒေတာဇယားများ", {
      'tables': ['tables'],
      'table-spans': [],
    }),
    stage("Forms & Validation", "Forms နှင့် ထည့်သွင်းထားသော တန်ဖိုးများ စစ်ဆေးခြင်း", {
      'forms': ['labels'],
      'form-controls': ['form-choices'],
      'buttons': [],
      'form-field-types': [],
      'form-input-assistance': [],
      'file-uploads': [],
      'form-validation': ['validation'],
      'form-constraints': [],
    }),
    stage("Interactive Elements", "ဖွင့်ပိတ်နိုင်တဲ့ HTML Elements", {
      'disclosure': ['disclosure'],
      'dialogs-and-popovers': ['dialog-popover'],
      'popovers': ['dialog-popover'],
    }),
    stage("SEO, Debugging & Reference", "SEO၊ HTML အမှားရှာနည်းနဲ့ အမြန်ရှာရန်", {
      'metadata-and-search': ['metadata'],
      'html-debugging': [],
      'reference': [],
    }),
  ],
  css: [
    stage('CSS Foundations', 'CSS အခြေခံ', {
      'getting-started': [],
      'adding-css': [],
      'selectors': [],
      cascade: ['selectors', 'cascade', 'inheritance'],
      'selectors-and-states': [],
      'pseudo-elements': ['pseudo-elements'],
    }),
    stage('Text, Color & Visual Styling', 'စာသား၊ အရောင်နဲ့ အလှဆင်ပုံ', {
      typography: ['units'],
      'text-styling': [],
      colors: [],
      'backgrounds-and-borders': [],
      'images-and-transforms': [],
      'form-and-table-styling': [],
    }),
    stage('Box Model & Layout Flow', 'Box Model နဲ့ Layout စီပုံ', {
      layout: ['box-model', 'display'],
      'spacing-and-visibility': [],
      'float-and-clear': [],
      positioning: ['positioning', 'z-index'],
    }),
    stage('Flexbox & Grid', 'Flexbox နဲ့ Grid', {
      flexbox: ['flexbox', 'flex-wrap'],
      'flexbox-item-sizing': [],
      grid: ['grid', 'grid-page'],
      'grid-placement': [],
      'flex-and-grid-sizing': [],
    }),
    stage('Responsive Layout & Debugging', 'Responsive Layout နဲ့ Debugging', {
      responsive: ['responsive', 'container-queries', 'states'],
      'fluid-sizing': [],
      'responsive-grid': [],
      'layout-debugging': ['layout-debugging'],
    }),
    stage('Themes & Motion', 'Themes နဲ့ Motion', {
      'custom-properties-and-layers': ['variables'],
      'dark-mode': ['dark-mode'],
      motion: ['motion'],
    }),
    stage('Reference', 'အမြန်ရှာရန်', { reference: [] }),
  ],
  js: [
    stage('Values & Control Flow', 'Values နဲ့ Control Flow', {
      'getting-started': [],
      values: ['variables', 'types', 'operators'],
      'missing-values-and-templates': [],
      'conditions-and-loops': ['conditions', 'switch', 'loops', 'while'],
    }),
    stage('Functions, Data & Modules', 'Functions၊ Data နဲ့ Modules', {
      functions: ['functions', 'modules'],
      'declarations-and-this': [],
      'arrays-and-objects': ['strings', 'arrays', 'objects'],
      'array-methods': [],
      'date-and-math': [],
      'map-and-set': [],
      'scope-and-classes': ['scope', 'classes'],
    }),
    stage('DOM, Events & Forms', 'DOM၊ Events နဲ့ Forms', {
      dom: ['dom', 'create-list-items', 'update-remove-items', 'events', 'event-bubbling', 'event-delegation', 'forms'],
      'dom-selectors-and-events': [],
    }),
    stage('Async, HTTP & Browser Storage', 'Async၊ HTTP နဲ့ Browser Storage', {
      async: ['promises', 'await', 'event-loop'],
      http: ['fetch', 'post-json'],
      'storage-and-errors': ['storage', 'errors'],
      debugging: [],
    }),
    stage('Generators, Regex & Workers', 'Generators၊ Regex နဲ့ Workers', {
      'iterators-and-generators': ['generators'],
      'regular-expressions': ['regular-expressions'],
      'web-workers': ['web-workers'],
    }),
    stage('Reference', 'အမြန်ရှာရန်', { reference: [] }),
  ],
};

export function articleForExercise(trackId, exerciseId) {
  return learningPaths[trackId]?.flatMap(({ lessons }) => Object.entries(lessons))
    .find(([, exercises]) => exercises.includes(exerciseId))?.[0];
}
