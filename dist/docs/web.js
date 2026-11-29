import { webFundamentals } from './web-fundamentals.js?v=96';
import { htmlGuide } from './html.js?v=95';
import { cssGuide } from './css-learning.js';
import { jsGuide } from './js-learning.js';
import { htmlAdditions } from './html-additions.js';
import { cssAdditions } from './css-additions.js';
import { htmlCourseLessons } from './html-course-lessons.js';
import { cssCourseLessons } from './css-course-lessons.js';
import { jsAdditions } from './js-additions.js';

export const webGuides = [
  webFundamentals,
  { ...htmlGuide, pages: [...htmlGuide.pages, ...htmlAdditions, ...htmlCourseLessons] },
  { ...cssGuide, pages: [...cssGuide.pages, ...cssAdditions, ...cssCourseLessons] },
  { ...jsGuide, pages: [...jsGuide.pages, ...jsAdditions] },
];
