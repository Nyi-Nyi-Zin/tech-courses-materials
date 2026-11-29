import { p } from './content.js';
import { splitLessons } from './lesson-splits.js?v=112';

const topic = (en, my, ...lessons) => ({ title: p(en, my), lessons });

const courseTopics = {
  html: [
    topic('HTML Introduction', 'HTML မိတ်ဆက်', 'introduction', 'getting-started'),
    topic('HTML Document Structure', 'HTML Document ဖွဲ့စည်းပုံ', 'structure', 'elements', 'doctype'),
    'attributes',
    topic('HTML Headings', 'HTML ခေါင်းစဉ်များ', 'headings'),
    topic('HTML Paragraphs', 'HTML စာပိုဒ်များ', 'paragraphs'),
    topic('HTML Text Formatting', 'HTML စာသားပုံစံများ', 'inline-text', 'text-semantics'),
    'comments',
    'quotations',
    'entities',
    topic('HTML Links', 'HTML Link များ', 'content', 'file-paths'),
    'lists-and-disclosure',
    'images',
    'media',
    'icons-and-frames',
    topic('HTML Tables', 'HTML ဇယားများ', 'tables', 'table-spans'),
    topic('HTML Forms', 'HTML Form များ', 'forms', 'form-controls', 'buttons', 'form-input-assistance', 'file-uploads'),
    'form-field-types',
    'form-validation',
    topic('Semantic HTML & Accessibility', 'Semantic HTML နဲ့ Accessibility', 'accessibility', 'containers'),
    topic('HTML Interactive Elements', 'HTML Interactive Element များ', 'disclosure', 'dialogs-and-popovers', 'popovers'),
    'metadata-and-search',
    'html-debugging',
    'reference',
  ],
  css: [
    topic('CSS Introduction', 'CSS မိတ်ဆက်', 'getting-started', 'adding-css'),
    topic('CSS Selectors', 'CSS Selector များ', 'selectors', 'selectors-and-states', 'pseudo-elements'),
    topic('CSS Cascade', 'CSS Cascade', 'cascade'),
    topic('CSS Typography', 'CSS Font နဲ့ စာသားပုံစံ', 'typography', 'text-styling'),
    'colors',
    'backgrounds-and-borders',
    'images-and-transforms',
    'form-and-table-styling',
    topic('CSS Box Model & Display', 'CSS Box Model နဲ့ Display', 'layout', 'spacing-and-visibility'),
    'float-and-clear',
    'positioning',
    topic('CSS Flexbox', 'CSS Flexbox', 'flexbox', 'flexbox-item-sizing'),
    topic('CSS Grid', 'CSS Grid', 'grid', 'grid-placement', 'responsive-grid'),
    'flex-and-grid-sizing',
    topic('CSS Responsive Design', 'CSS Responsive Design', 'responsive', 'fluid-sizing'),
    'layout-debugging',
    'custom-properties-and-layers',
    'dark-mode',
    'motion',
    'reference',
  ],
  'web-fundamentals': [
    'client-server',
    'dns',
    topic('Web App Requests', 'Web App Request များ', 'web-app-architecture', 'page-load', 'api-data-requests', 'cloud-file-requests'),
  ],
  js: [
    topic('JavaScript Basics', 'JavaScript အခြေခံ', 'getting-started', 'values', 'missing-values-and-templates', 'declarations-and-this'),
    topic('Control Flow', 'Control Flow', 'conditions-and-loops', 'loops'),
    topic('Functions and Scope', 'Function နဲ့ Scope', 'functions', 'scope-and-classes'),
    'modules',
    topic('Strings', 'String များ', 'strings', 'template-literals', 'regular-expressions'),
    topic('Arrays and Objects', 'Array နဲ့ Object', 'arrays-and-objects', 'array-methods', 'objects', 'map-and-set'),
    'classes',
    topic('Dates and Numbers', 'ရက်စွဲနဲ့ ဂဏန်း', 'date-and-math', 'math'),
    'iterators-and-generators',
    topic('The DOM', 'DOM', 'dom', 'dom-events', 'dom-selectors-and-events', 'form-submission'),
    topic('Asynchronous JavaScript', 'Asynchronous JavaScript', 'async', 'event-loop', 'http', 'web-workers'),
    'storage-and-errors',
    topic('Errors and Debugging', 'Error နဲ့ Debugging', 'error-handling', 'debugging'),
    'reference',
  ],
  typescript: [
    'setup',
    topic('Basic Types', 'အခြေခံ Type များ', 'types', 'function-contracts'),
    topic('Generics', 'Generic များ', 'generics', 'type-tools', 'promise-types'),
    topic('Type Transformations', 'Type ပြောင်းလဲခြင်း', 'utility-types', 'mapped-types', 'conditional-types'),
    topic('Modules and Declarations', 'Module နဲ့ Declaration', 'modules', 'declaration-files'),
  ],
  database: [
    topic('Database Fundamentals', 'Database အခြေခံ', 'fundamentals', 'choosing-a-database', 'acid'),
    topic('Get Started with PostgreSQL', 'PostgreSQL စတင်သုံးခြင်း', 'postgresql-introduction', 'install', 'setup', 'psql-commands'),
    topic('SQL Queries', 'SQL Query များ', 'crud', 'queries', 'cte', 'window-functions', 'upserts', 'views'),
    topic('Transactions', 'Transaction များ', 'transactions', 'transaction-isolation'),
    'indexes',
    topic('Schema and Permissions', 'Schema နဲ့ Permission များ', 'schema-and-access', 'normalization', 'roles-and-ownership', 'table-permissions'),
    topic('Database Operations', 'Database စီမံခြင်း', 'backup-and-restore', 'storage-and-recovery', 'database-scaling'),
  ],
  react: [
    'components',
    topic('React State', 'React State', 'state', 'shared-state', 'context-and-reducers', 'reducers'),
    topic('Hooks', 'Hook များ', 'effects', 'custom-hooks'),
    'forms',
    'routing',
    topic('Loading and Error States', 'Loading နဲ့ Error State', 'suspense', 'error-boundaries'),
    'component-testing',
  ],
  nestjs: [
    topic('NestJS Basics', 'NestJS အခြေခံ', 'setup', 'providers', 'request-lifecycle'),
    topic('HTTP Requests and Responses', 'HTTP Request နဲ့ Response', 'validation', 'http-errors'),
    topic('Application Data', 'Application Data', 'configuration-and-data', 'database-layer', 'caching'),
    topic('API Documentation and Testing', 'API မှတ်တမ်းနဲ့ စမ်းသပ်ခြင်း', 'openapi-and-errors', 'route-testing'),
    'queues',
    'websocket-gateways',
  ],
  'web-security': [
    topic('Security Foundations', 'လုံခြုံရေး အခြေခံ', 'introduction', 'https-and-tls', 'origins-and-cors'),
    topic('Identity and Access', 'အကောင့်နဲ့ အသုံးပြုခွင့်', 'authentication', 'sessions-and-tokens', 'oauth-and-openid-connect', 'authorization'),
    topic('Browser Security', 'Browser လုံခြုံရေး', 'csrf', 'xss-and-browser-headers'),
    topic('API Security', 'API လုံခြုံရေး', 'input-and-injection', 'api-security', 'webhooks-and-data-integrity'),
    topic('Files and Network Requests', 'ဖိုင်နဲ့ Network Request များ', 'files-and-outbound-requests', 'ssrf-prevention'),
    topic('Security Operations', 'စနစ်လုံခြုံရေး စီမံခြင်း', 'data-and-secrets', 'secure-deployment', 'monitoring-and-incidents', 'owasp-and-release-review'),
  ],
  git: [
    topic('Git Basics', 'Git အခြေခံ', 'introduction', 'commits', 'ignoring-and-undoing'),
    topic('Branches and Merges', 'Branch နဲ့ Merge', 'branches-and-merging', 'merge-conflicts'),
    'undoing-changes',
    'remotes',
  ],
  github: [
    topic('GitHub Repositories', 'GitHub Repository များ', 'introduction', 'push-a-repository', 'forks'),
    topic('Collaborate on GitHub', 'GitHub ပေါ်မှာ ပူးပေါင်းလုပ်ခြင်း', 'issues-and-forks', 'pull-requests'),
  ],
  python: [
    topic('Python Basics', 'Python အခြေခံ', 'setup', 'values-and-strings', 'names-and-objects'),
    topic('Control Flow', 'Control Flow', 'control-flow', 'loops'),
    'collections',
    topic('Functions and Iteration', 'Function နဲ့ Iteration', 'functions', 'iterators-and-generators', 'decorators'),
    'modules',
    topic('Files and Errors', 'ဖိုင်နဲ့ Error များ', 'files', 'exceptions'),
    topic('Classes and Data Models', 'Class နဲ့ Data Model', 'classes', 'dataclasses-and-typing'),
    'async-await',
    topic('Python Projects', 'Python Project များ', 'project-structure', 'testing-and-logging', 'python-315-changes'),
  ],
  numpy: [
    topic('NumPy Array Basics', 'NumPy Array အခြေခံ', 'arrays', 'indexing', 'reshaping'),
    topic('Array Computation', 'Array နဲ့ တွက်ချက်ခြင်း', 'broadcasting', 'reductions', 'ufuncs-and-masks'),
    topic('Numerical Methods', 'ဂဏန်းတွက်ချက်နည်းများ', 'statistics', 'linear-algebra', 'sorting-and-searching', 'numerical-accuracy'),
    'array-io',
  ],
  pandas: [
    topic('pandas Basics', 'pandas အခြေခံ', 'dataframes', 'read-csv', 'indexing'),
    topic('Clean Data', 'Data ရှင်းလင်းခြင်း', 'missing-data', 'nullable-dtypes', 'duplicates', 'strings-and-categories'),
    topic('Group and Reshape Data', 'Data အုပ်စုဖွဲ့ခြင်းနဲ့ ပုံစံပြောင်းခြင်း', 'groupby', 'merge', 'wide-and-long-tables'),
    topic('Dates and Time Series', 'ရက်စွဲနဲ့ Time Series', 'dates', 'time-zones', 'window-functions'),
    topic('Data Input and Output', 'Data ဖတ်ခြင်းနဲ့ သိမ်းခြင်း', 'data-formats', 'larger-datasets'),
    'api-reference',
  ],
  matplotlib: [
    topic('Plotting Basics', 'Chart ဆွဲခြင်း အခြေခံ', 'figures-and-axes', 'chart-selection'),
    topic('Chart Types', 'Chart အမျိုးအစားများ', 'lines-and-bars', 'bar-charts', 'scatter-and-distributions', 'histograms', 'box-plots', 'heatmaps-and-colorbars'),
    topic('Chart Presentation', 'Chart ကို ဖတ်လွယ်အောင် ပြင်ခြင်း', 'chart-design', 'annotations-and-ticks', 'subplots', 'uncertainty-charts'),
    'export-chart',
  ],
  'data-analysis': [
    topic('Define the Analysis', 'Analysis ရဲ့ ရည်ရွယ်ချက် သတ်မှတ်ခြင်း', 'questions-and-kpis', 'data-collection', 'sampling-and-bias'),
    topic('Inspect and Clean Data', 'Data စစ်ဆေးပြီး ရှင်းလင်းခြင်း', 'initial-eda', 'data-quality-checks', 'cleaning-rules', 'metric-coverage'),
    topic('Analyze and Validate Results', 'ရလဒ် တွက်ချက်ပြီး စစ်ဆေးခြင်း', 'analysis-and-validation', 'distributions-and-outliers', 'confidence-intervals', 'hypothesis-testing', 'correlation-and-confounding'),
    topic('Reports and Walkthroughs', 'Report နဲ့ လက်တွေ့နမူနာ', 'reproducible-report', 'store-sales'),
  ],
  'machine-learning': [
    topic('Machine Learning Basics', 'Machine Learning အခြေခံ', 'features-and-target', 'train-test-split'),
    topic('Prepare Features', 'Feature ပြင်ဆင်ခြင်း', 'pipeline-and-leakage', 'feature-engineering', 'pca-and-dimensionality'),
    topic('Supervised Learning', 'Supervised Learning', 'linear-regression', 'classification', 'trees-and-ensembles'),
    'clustering',
    topic('Evaluate and Tune Models', 'Model စစ်ဆေးပြီး ချိန်ညှိခြင်း', 'validation-and-clustering', 'learning-curves', 'hyperparameter-tuning', 'classification-thresholds', 'time-aware-validation'),
    'house-prices',
    'model-deployment',
  ],
};

export function topicsForCourse(guide) {
  const topics = courseTopics[guide.id];
  if (!topics) return null;
  const pagesById = new Map(guide.pages.map(page => [page.id, page]));
  return topics.map(topic => {
    if (typeof topic === 'string') {
      const page = pagesById.get(topic);
      return { title: page.title, pages: [page] };
    }
    return { title: topic.title, pages: topic.lessons.map(id => pagesById.get(id)) };
  });
}

export function organizeCourse(guide) {
  if (guide.id === 'html' || guide.id === 'css') return guide;
  const pages = splitLessons(guide);
  const pageIds = new Set(pages.map(page => page.id));
  const updated = { ...guide, pages: pages.map(page => page.aliases?.some(alias => pageIds.has(alias))
    ? { ...page, aliases: page.aliases.filter(alias => !pageIds.has(alias)) }
    : page) };
  const topics = topicsForCourse(updated);
  return topics ? { ...updated, pages: topics.flatMap(topic => topic.pages) } : updated;
}
