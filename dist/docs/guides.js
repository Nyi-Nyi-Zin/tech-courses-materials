import { organizeCourse } from './course-topics.js?v=112';
import { catalogOverviews, expandCatalog, withCatalog } from './lesson-catalogs.js?v=111';
import { htmlLabs } from './html-blueprint.js?v=111';
import { webGuides } from './web.js?v=111';
import { platformGuides } from './platform.js?v=93';
import { frameworkGuides } from './frameworks.js';

import { platformArticles } from './platform-more.js';
import { frameworkArticles } from './frameworks-more.js';
import { advancedPlatform } from './platform-advanced.js';
import { advancedFrameworks } from './frameworks-advanced.js';
import { learningPaths } from '../learning-paths.js?v=111';
import { webSecurityGuide } from './web-security.js';
import { gitGuide } from './git.js';
import { githubGuide } from './github.js';

const moreArticles = { ...platformArticles, ...frameworkArticles };
const advancedArticles = { ...advancedPlatform, ...advancedFrameworks };
export const guides = [...webGuides, ...platformGuides, ...frameworkGuides, webSecurityGuide].map(guide => {
  const pages = [...guide.pages, ...(catalogOverviews[guide.id] ?? []), ...(moreArticles[guide.id] ?? []), ...(advancedArticles[guide.id] ?? [])];
  const path = learningPaths[guide.id] ?? guide.lessonOrder;
  if (!path) return organizeCourse({ ...guide, pages });

  const byId = Object.fromEntries(pages.map(page => [page.id, page]));
  const groups = path.map(({ title, lessons }) => ({
    title,
    pages: Object.entries(lessons).map(([id, exercises]) => {
      const page = byId[id];
      const lab = guide.id === 'html' && htmlLabs[id];
      return withCatalog(guide.id, {
        ...page,
        exercises,
        sections: lab ? [...page.sections, lab] : page.sections,
      });
    }),
  }));
  return organizeCourse({ ...guide, groups, pages: groups.flatMap(group => group.pages.flatMap(expandCatalog)) });
});

export const developerGuides = [gitGuide, githubGuide].map(organizeCourse);
