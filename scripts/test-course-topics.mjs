import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import { guides as web, developerGuides } from '../dist/docs/guides.js';
import { dataGuideIds, loadDataGuide } from '../dist/docs/data-guides.js';
import outlines from '../dist/docs/data-guides/outline.js';
import { topicsForCourse } from '../dist/docs/course-topics.js';
import { splitSectionMoves } from '../dist/docs/lesson-splits.js';
import { lessonDestination } from '../dist/docs/section-redirects.js';
import { searchDocs } from '../dist/docs/search.js';
import { browserExample } from '../dist/docs/browser-data.js';
import { frameworkExample, typeExample } from '../dist/docs/example-data.js';

const guides = [...web, ...developerGuides, ...await Promise.all(dataGuideIds.map(loadDataGuide))];
const guideById = new Map(guides.map(guide => [guide.id, guide]));

test('every course lists each lesson exactly once in bilingual topics', () => {
  for (const guide of guides) {
    const topics = topicsForCourse(guide);
    assert.ok(topics.length, guide.id);
    for (const topic of topics) {
      assert.ok(topic.title.en && topic.title.my, guide.id);
    }
    const pageIds = guide.pages.map(page => page.id);
    const topicIds = topics.flatMap(topic => topic.pages.flatMap(page =>
      [page.id, ...(page.catalogGroups ?? []).flatMap(group => group.pages.map(child => child.id))]));
    assert.deepEqual([...topicIds].sort(), [...new Set(pageIds)].sort(), guide.id);
    if (!['html', 'css'].includes(guide.id)) {
      assert.deepEqual(topicIds, pageIds, guide.id);
      for (const page of guide.pages) {
        for (const alias of page.aliases ?? []) assert.ok(!pageIds.includes(alias), `${guide.id}/${alias}`);
      }
    }
  }
  for (const outline of outlines) {
    assert.deepEqual(outline.pages.map(page => page.id), guideById.get(outline.id).pages.map(page => page.id));
  }
});

test('moved sections work in interactive, English, and Burmese reading routes', async () => {
  for (const [guideId, articles] of Object.entries(splitSectionMoves)) {
    const guide = guideById.get(guideId);
    for (const [oldPage, moves] of Object.entries(articles)) {
      for (const [oldSection, move] of Object.entries(moves)) {
        assert.deepEqual(lessonDestination(guideId, oldPage, oldSection), [guideId, move.page, move.section]);
        assert.ok(guide.pages.find(page => page.id === move.page).sections.some(section => section.id === move.section));
        assert.ok(!guide.pages.find(page => page.id === oldPage).sections.some(section => section.id === oldSection));
        for (const language of ['en', 'my']) {
          const base = new URL(`../dist/docs/read/${language}/${guideId}/`, import.meta.url);
          const oldReading = await readFile(new URL(`${oldPage}/index.html`, base), 'utf8');
          const newReading = await readFile(new URL(`${move.page}/index.html`, base), 'utf8');
          assert.ok(oldReading.includes(`id="${oldSection}"><a href="/docs/read/${language}/${guideId}/${move.page}/#${move.section}"`));
          assert.ok(newReading.includes(`id="${move.section}"`));
        }
      }
    }
  }
  assert.deepEqual(lessonDestination('pandas', 'groupby', 'pivot'), ['pandas', 'wide-and-long-tables', 'pivot']);
  assert.deepEqual(lessonDestination('pandas', 'pivot-tables'), ['pandas', 'wide-and-long-tables', 'pivot']);
});

test('search finds focused lessons and moved examples keep their runtime helpers', async () => {
  const queries = [
    ['JavaScript modules', 'en', '#/js/modules'],
    ['PostgreSQL Index များ', 'my', '#/database/indexes'],
    ['Bar charts', 'en', '#/matplotlib/bar-charts'],
    ['Clustering with k-means', 'en', '#/machine-learning/clustering'],
  ];
  for (const [query, language, href] of queries) {
    assert.equal(searchDocs(guides, query, language)[0]?.href, href, query);
  }
  const module = guideById.get('js').pages.find(page => page.id === 'modules');
  const sections = Object.fromEntries(module.sections.map(section => [section.id, section.code]));
  const preview = await browserExample('js/modules/modules', sections.modules, sections);
  assert.match(preview.html, /data:text\/javascript,/);
  assert.match(typeExample('typescript/promise-types/promise', 'example'), /positivePrices/);
  assert.match(frameworkExample('react/reducers/reducer', 'example', {}), /useReducer\(cartReducer/);
});
