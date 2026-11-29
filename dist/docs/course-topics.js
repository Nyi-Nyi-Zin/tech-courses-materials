import { p } from './content.js';

const topic = (en, my, ...lessons) => ({ title: p(en, my), lessons });

const courseTopics = {
  html: [
    topic('HTML Introduction', 'HTML မိတ်ဆက်', 'introduction', 'getting-started'),
    topic('HTML Document Structure', 'HTML Document ဖွဲ့စည်းပုံ', 'structure', 'elements', 'doctype'),
    'attributes',
    topic('HTML Headings', 'HTML ခေါင်းစဉ်များ', 'headings'),
    topic('HTML Paragraphs', 'HTML စာပိုဒ်များ', 'paragraphs'),
    topic('HTML Text Formatting', 'HTML စာသားပုံစံများ', 'inline-text', 'text-semantics'),
    'comments',
    'quotations',
    'entities',
    topic('HTML Links', 'HTML Link များ', 'content', 'file-paths'),
    'lists-and-disclosure',
    'images',
    'media',
    'icons-and-frames',
    topic('HTML Tables', 'HTML ဇယားများ', 'tables', 'table-spans'),
    topic('HTML Forms', 'HTML Form များ', 'forms', 'form-controls', 'buttons', 'form-input-assistance', 'file-uploads'),
    'form-field-types',
    topic('HTML Form Validation', 'HTML Form စစ်ဆေးခြင်း', 'form-validation', 'form-constraints'),
    topic('Semantic HTML & Accessibility', 'Semantic HTML နဲ့ Accessibility', 'accessibility', 'containers'),
    topic('HTML Interactive Elements', 'HTML Interactive Element များ', 'disclosure', 'dialogs-and-popovers', 'popovers'),
    'metadata-and-search',
    'html-debugging',
    'reference',
  ],
  css: [
    topic('CSS Introduction', 'CSS မိတ်ဆက်', 'getting-started', 'adding-css'),
    topic('CSS Selectors', 'CSS Selector များ', 'selectors', 'selectors-and-states', 'pseudo-elements'),
    topic('CSS Cascade', 'CSS Cascade', 'cascade'),
    topic('CSS Typography', 'CSS Font နဲ့ စာသားပုံစံ', 'typography', 'text-styling'),
    'colors',
    'backgrounds-and-borders',
    'images-and-transforms',
    'form-and-table-styling',
    topic('CSS Box Model & Display', 'CSS Box Model နဲ့ Display', 'layout', 'spacing-and-visibility'),
    'float-and-clear',
    'positioning',
    topic('CSS Flexbox', 'CSS Flexbox', 'flexbox', 'flexbox-item-sizing'),
    topic('CSS Grid', 'CSS Grid', 'grid', 'grid-placement', 'responsive-grid'),
    'flex-and-grid-sizing',
    topic('CSS Responsive Design', 'CSS Responsive Design', 'responsive', 'fluid-sizing'),
    'layout-debugging',
    'custom-properties-and-layers',
    'dark-mode',
    'motion',
    'reference',
  ],
};

export function topicsForCourse(guide) {
  const topics = courseTopics[guide.id];
  if (!topics) return null;
  const pagesById = new Map(guide.pages.map(page => [page.id, page]));
  return topics.map(topic => {
    if (typeof topic === 'string') {
      const page = pagesById.get(topic);
      return { title: page.title, pages: [page] };
    }
    return { title: topic.title, pages: topic.lessons.map(id => pagesById.get(id)) };
  });
}
