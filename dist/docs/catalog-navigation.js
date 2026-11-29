export function catalogSections(groups, language, escape, path) {
  return groups.map(group => {
    const title = escape(group.title[language]);
    const intro = group.intro ? '<p>' + escape(group.intro[language]) + '</p>' : '';
    const rows = group.pages.map(page => `<li><a href="${escape(path(page))}">${escape(page.title[language])}</a>
      <p>${escape((page.summary ?? page.intro)[language])}</p></li>`).join('');
    return `<section class="article-section catalog-section" id="${group.id}" tabindex="-1">
      <h2>${title}</h2>${intro}<ul class="catalog-list">${rows}</ul></section>`;
  }).join('');
}
