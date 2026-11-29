import assert from 'node:assert/strict';
import { test } from 'node:test';
import { guides as webGuides, developerGuides } from '../dist/docs/guides.js';
import { dataGuideIds, loadDataGuide } from '../dist/docs/data-guides.js';
import { topicsForCourse } from '../dist/docs/course-topics.js';
import { searchDocs } from '../dist/docs/search.js';
import { lessonDestination } from '../dist/docs/section-redirects.js';

const guides = [...webGuides, ...developerGuides, ...await Promise.all(dataGuideIds.map(loadDataGuide))];

test('lesson titles and API names rank above matches in lesson text', () => {
  const queries = [
    ['flexbox', '#/css/flexbox'],
    ['class selector', '#/css/selector-class'],
    ['attribute selectors', '#/css/selector-attribute'],
    ['form validation', '#/html/form-validation'],
    ['grid shorthand', '#/css/grid-grid'],
    ['DataFrame.insert', '#/pandas/api-reference/api/DataFrame.insert'],
    ['DataFrame.info', '#/pandas/api-reference/api/DataFrame.info'],
    ['pandas DataFrame insert', '#/pandas/api-reference/api/DataFrame.insert'],
    ['DataFrame.insert()', '#/pandas/api-reference/api/DataFrame.insert'],
    ['::before', '#/css/selector-before'],
    ['*', '#/css/selector-universal'],
  ];
  for (const [query, href] of queries) {
    assert.equal(searchDocs(guides, query, 'en')[0]?.href, href, query);
  }
  assert.deepEqual(searchDocs(guides, 'no-such-lesson-9933', 'en'), []);
  assert.ok(searchDocs(guides, 'class selec', 'en').some(result => result.href === '#/css/selector-class'));
});

test('Burmese text is searchable and Flexbox and Grid results identify their parent topic', () => {
  const [quotation] = searchDocs(guides, 'ကိုးကားချက်', 'my');
  assert.equal(quotation.href, '#/html/quotations');
  assert.equal(quotation.title, 'HTML ကိုးကားချက်များ');

  const align = searchDocs(guides, 'align-items', 'en');
  assert.equal(align.find(result => result.href === '#/css/flexbox-align-items')?.label, 'CSS · Flexbox');
  assert.equal(align.find(result => result.href === '#/css/grid-align-items')?.label, 'CSS · Grid');
  assert.equal(searchDocs(guides, 'grid align-items', 'en')[0]?.href, '#/css/grid-align-items');
});

test('old routes resolve to sections in their canonical lessons', () => {
  const moves = [
    ['html', 'structure', 'doctype', 'doctype', 'declaration'],
    ['html', 'form-field-types', 'file-input', 'input-file', 'example'],
    ['html', 'form-field-types', 'input-attributes', 'form-validation', 'report-validity'],
    ['html', 'form-constraints', 'range-and-step', 'form-validation', 'constraints'],
    ['html', 'form-constraints', 'text-length', 'form-validation', 'length'],
    ['html', 'form-constraints', 'classroom-lab', 'form-validation', 'classroom-lab'],
    ['css', 'selectors-and-states', 'attribute-selectors', 'selector-attribute', 'values'],
  ];
  for (const [guideId, oldPage, oldSection, pageId, sectionId] of moves) {
    assert.deepEqual(lessonDestination(guideId, oldPage, oldSection), [guideId, pageId, sectionId]);
    const guide = guides.find(item => item.id === guideId);
    const page = guide.pages.find(item => item.id === pageId);
    assert.ok(page.sections.some(section => section.id === sectionId));
    assert.ok(!guide.pages.find(item => item.id === oldPage)?.sections.some(section => section.id === oldSection));
  }
  assert.deepEqual(lessonDestination('html', 'form-constraints'), ['html', 'form-validation', undefined]);
  const html = guides.find(guide => guide.id === 'html');
  assert.ok(!topicsForCourse(html).flatMap(topic => topic.pages).some(page => page.id === 'form-constraints'));
});
