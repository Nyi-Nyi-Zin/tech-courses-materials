import { webFundamentals } from './web-fundamentals.js?v=96';
import { htmlGuide } from './html.js?v=111';
import { cssGuide } from './css-learning.js?v=107';
import { jsGuide } from './js-learning.js';
import { htmlAdditions } from './html-additions.js?v=111';
import { cssAdditions } from './css-additions.js';
import { htmlCourseLessons } from './html-course-lessons.js?v=107';
import { cssCourseLessons } from './css-course-lessons.js?v=111';
import { jsAdditions } from './js-additions.js';

export const webGuides = [
  webFundamentals,
  { ...htmlGuide, pages: [...htmlGuide.pages, ...htmlAdditions, ...htmlCourseLessons] },
  { ...cssGuide, pages: [...cssGuide.pages, ...cssAdditions, ...cssCourseLessons] },
  { ...jsGuide, pages: [...jsGuide.pages, ...jsAdditions] },
];
