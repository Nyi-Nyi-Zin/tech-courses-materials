// Keep old Docs links working after moving sections into their own articles.
export const movedSections = {
  html: {
    structure: {
      headings: 'headings', text: 'inline-text', dom: 'html-debugging',
      tag: 'elements', elements: 'elements', attribute: 'elements',
      'case-insensitivity': 'elements', nesting: 'elements',
    },
    content: { images: 'images', tables: 'tables' },
    'lists-and-disclosure': { disclosure: 'disclosure' },
    forms: { keyboard: 'accessibility' },
    'dialogs-and-popovers': { popover: 'popovers' },
  },
  css: {
    'getting-started': { style: 'adding-css', stylesheet: 'adding-css' },
    cascade: { variables: 'custom-properties-and-layers', layers: 'custom-properties-and-layers' },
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
  js: { values: { functions: 'functions' }, async: { fetch: 'http' } },
  database: {
    fundamentals: {
      'client-server': 'client-server',
      'server-types': 'client-server',
      'web-app-flow': 'web-app-architecture',
    },
  },
};

export const movedArticles = {
  html: {
    'text-markup': {
      page: 'comments',
      sections: { quotations: 'quotations', 'character-references': 'entities' },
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
  const articleId = movedSections[topic]?.[article]?.[sectionId] ?? article;
  const moved = movedArticles[topic]?.[articleId];
  return [
    moved?.guide ?? topic,
    moved?.sections?.[sectionId] ?? moved?.page ?? articleId,
    sectionId ?? moved?.defaultSection,
  ];
}
