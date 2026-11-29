import { splitSectionMoves } from './lesson-splits.js?v=112';

// Keep old Docs links working after moving sections into their own articles.
export const movedSections = {
  ...splitSectionMoves,
  html: {
    structure: {
      headings: 'headings', text: 'inline-text', dom: 'html-debugging',
      tag: 'elements', elements: 'elements', attribute: 'elements',
      'case-insensitivity': 'elements', nesting: 'elements',
      doctype: { page: 'doctype', section: 'declaration' },
    },
    content: { images: 'images', tables: 'tables' },
    'lists-and-disclosure': { disclosure: 'disclosure' },
    forms: { keyboard: 'accessibility' },
    'form-field-types': {
      'file-input': { page: 'input-file', section: 'example' },
      'input-attributes': { page: 'form-validation', section: 'report-validity' },
    },
    'dialogs-and-popovers': { popover: 'popovers' },
  },
  css: {
    'getting-started': { style: 'adding-css', stylesheet: 'adding-css' },
    cascade: { variables: 'custom-properties-and-layers', layers: 'custom-properties-and-layers' },
    'selectors-and-states': {
      'attribute-selectors': { page: 'selector-attribute', section: 'values' },
    },
    flexbox: {
      'inline-flex': 'flexbox-item-sizing', 'flex-sizing': 'flexbox-item-sizing',
      'flex-presets': 'flexbox-item-sizing', 'wrapped-lines': 'flexbox-item-sizing',
      'auto-margin': 'flexbox-item-sizing', 'visual-order': 'flexbox-item-sizing',
    },
    grid: {
      'lines-and-tracks': 'grid-placement', 'implicit-tracks': 'grid-placement',
      'named-lines': 'grid-placement', 'grid-alignment': 'grid-placement',
      'auto-flow': 'grid-placement', overlap: 'grid-placement',
      'auto-fit': 'responsive-grid', 'auto-fill': 'responsive-grid', subgrid: 'responsive-grid',
    },
  },
  js: {
    ...splitSectionMoves.js,
    values: { functions: 'functions' },
    async: { ...splitSectionMoves.js.async, fetch: 'http' },
  },
  pandas: {
    ...splitSectionMoves.pandas,
    groupby: { pivot: { page: 'wide-and-long-tables', section: 'pivot' } },
  },
  database: {
    ...splitSectionMoves.database,
    fundamentals: {
      'client-server': 'client-server',
      'server-types': 'client-server',
      'web-app-flow': 'web-app-architecture',
    },
  },
};

export const movedArticles = {
  pandas: { 'pivot-tables': { page: 'wide-and-long-tables', defaultSection: 'pivot' } },
  html: {
    'text-markup': {
      page: 'comments',
      sections: { quotations: 'quotations', 'character-references': 'entities' },
    },
    'form-constraints': {
      page: 'form-validation',
      sectionAliases: { 'range-and-step': 'constraints', 'text-length': 'length' },
    },
    'standard-attributes': { page: 'attributes' },
    'global-attributes': { page: 'attributes' },
  },
  database: {
    'client-server': { guide: 'web-fundamentals' },
    'web-app-architecture': { guide: 'web-fundamentals' },
  },
  'web-fundamentals': {
    'server-types': {
      page: 'client-server',
      defaultSection: 'server-types',
    },
    'server-hosting': { page: 'client-server', defaultSection: 'server-hosting' },
  },
};

export function lessonDestination(topic, article, section) {
  const isWebAppLesson = (topic === 'web-fundamentals' && article === 'web-app-architecture') ||
    (topic === 'database' && ['fundamentals', 'web-app-architecture'].includes(article));
  const sectionId = isWebAppLesson && section === 'request-lifecycle' ? 'web-app-flow' : section;
  const sectionMove = movedSections[topic]?.[article]?.[sectionId];
  const articleId = typeof sectionMove === 'string' ? sectionMove : sectionMove?.page ?? article;
  const moved = movedArticles[topic]?.[articleId];
  return [
    moved?.guide ?? topic,
    moved?.sections?.[sectionId] ?? moved?.page ?? articleId,
    sectionMove?.section ?? moved?.sectionAliases?.[sectionId] ?? sectionId ?? moved?.defaultSection,
  ];
}
