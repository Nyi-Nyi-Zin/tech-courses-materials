import { organizeCourse } from './course-topics.js?v=113';

const lessons = {
  python: () => import('./data-guides/python.js'),
  numpy: () => import('./data-guides/numpy.js'),
  pandas: () => import('./data-guides/pandas.js?v=112'),
  matplotlib: () => import('./data-guides/matplotlib.js'),
  'data-analysis': () => import('./data-guides/data-analysis.js'),
  'machine-learning': () => import('./data-guides/machine-learning.js'),
};

export const dataGuideIds = Object.keys(lessons);
export const loadDataGuide = async id => organizeCourse((await lessons[id]()).default);
