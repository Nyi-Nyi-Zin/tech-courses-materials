import { pandasApiIndex } from './pandas-api-navigation.js?v=3';
import { pandasApiRoute } from './pandas-api-paths.js';

const guideEntries = new WeakMap();

const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[\u200b-\u200d\ufeff]/gu, '').trim().replace(/\s+/gu, ' ');
const words = value => value.match(/[\p{L}\p{M}\p{N}_]+/gu) ?? [];
const singular = word => /[a-z]{3}[^s]s$/u.test(word) && !word.endsWith('us') ? word.slice(0, -1) : word;
const phrase = value => words(value).map(singular).join(' ');
const translations = value => Object.values(value ?? {});
const hasPhrase = (text, query) => query && (' ' + text + ' ').includes(' ' + query + ' ');

function field(value) {
  const text = normalize(value);
  return { text, phrase: phrase(text) };
}

function containsTerms(field, terms, allowPrefix = false) {
  const text = ' ' + field.phrase;
  return terms.length > 0 && terms.every((term, index) => {
    if (/[^\x00-\x7f]/u.test(term)) return field.text.includes(term);
    if (allowPrefix && index === terms.length - 1) return text.includes(' ' + term);
    return hasPhrase(field.phrase, term);
  });
}

function sectionContent(section) {
  return [
    section.code ?? '', ...translations(section.text), ...translations(section.setup),
    ...translations(section.expected), ...translations(section.check),
    JSON.stringify(section.blocks ?? ''), JSON.stringify(section.afterCode ?? ''),
    ...(section.terms ?? []).flatMap(([term, definition]) => [term, ...translations(definition)]),
  ];
}

function lessonEntry(guide, page) {
  const sections = [...(page.catalogGroups ?? []), ...page.sections];
  const headings = sections.filter(section => section.id !== page.titleSection)
    .map(section => ({ id: section.id, title: section.title, titles: translations(section.title).filter(Boolean).map(field) }));
  const title = translations(page.title).map(field);
  const tags = field([guide.name, page.id, ...translations(page.parentLesson?.title), ...(page.aliases ?? [])].join(' '));
  const intro = field([...translations(page.intro), JSON.stringify(page.introBlocks ?? '')].join(' '));
  const body = field([tags.text, intro.text, ...title.map(item => item.text),
    ...headings.flatMap(heading => heading.titles.map(item => item.text)), ...page.sections.flatMap(sectionContent)].join(' '));
  return { page, title, tags, intro, body, headings, label: guide.name, href: '#/' + guide.id + '/' + page.id };
}

function apiEntry(guide, name, group) {
  const shortName = name.replace(/^pandas\./u, '');
  const methodName = shortName.split('.').at(-1);
  const title = [field(shortName), field(name)];
  const tags = field([name, String(group.title.en), String(group.title.my)].join(' '));
  return { api: true, name: shortName, methodName, label: guide.name + ' API', title, tags, href: pandasApiRoute(name) };
}

function entriesFor(guide) {
  if (!guideEntries.has(guide)) {
    const lessons = guide.pages.map(page => lessonEntry(guide, page));
    const api = [...(pandasApiIndex(guide)?.byName ?? [])].map(([name, { group }]) => apiEntry(guide, name, group));
    guideEntries.set(guide, { lessons, api });
  }
  return guideEntries.get(guide);
}

function headingScore(titles, query, queryPhrase, terms) {
  if (titles.some(title => title.text === query)) return 100;
  if (queryPhrase && titles.some(title => title.phrase === queryPhrase)) return 95;
  if (titles.some(title => hasPhrase(title.phrase, queryPhrase))) return 90;
  if (!queryPhrase && titles.some(title => title.text.includes('(' + query + ')'))) return 90;
  if (titles.some(title => containsTerms(title, terms))) return 80;
  if (titles.some(title => containsTerms(title, terms, true))) return 72;
  return 0;
}

function rank(entry, query, queryPhrase, terms) {
  const titleScore = headingScore(entry.title, query, queryPhrase, terms);
  if (entry.api) {
    if (titleScore >= 90) return { score: titleScore };
    if (normalize(entry.methodName) === query) return { score: 85 };
    return { score: containsTerms(entry.tags, terms) ? Math.max(titleScore, 68) : titleScore };
  }
  if (titleScore >= 90) return { score: titleScore };
  const heading = entry.headings.find(item => headingScore(item.titles, query, queryPhrase, terms) >= 90);
  if (heading) return { score: 86, heading };
  if (titleScore >= 80) return { score: titleScore };
  if (containsTerms(entry.tags, terms)) return { score: 76 };
  if (titleScore) return { score: titleScore };
  if (containsTerms(entry.intro, terms)) return { score: 60 };
  return { score: containsTerms(entry.body, terms) ? 40 : 0 };
}

export function searchDocs(guides, value, language) {
  const query = normalize(value);
  const queryPhrase = phrase(query);
  const terms = queryPhrase.split(' ').filter(Boolean);
  const matches = guides.flatMap(guide => {
    const { lessons, api } = entriesFor(guide);
    return (query ? [...lessons, ...api] : lessons).map(entry => ({
      entry, ...(query ? rank(entry, query, queryPhrase, terms) : { score: 1 }),
    })).filter(match => match.score);
  });
  matches.sort((a, b) => b.score - a.score);
  return matches.map(({ entry, heading }) => ({
    href: entry.href + (heading ? '/' + heading.id : ''),
    label: entry.page?.parentLesson ? entry.label + ' · ' + entry.page.parentLesson.title[language] : entry.label,
    title: entry.name ?? entry.page.title[language],
    section: heading?.title[language],
  }));
}
