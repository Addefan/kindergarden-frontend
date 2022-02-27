import { VBMAPP, PARENTS_PAGE, DASHBOARD, PARENT_PROFILE } from 'config/routes';
import * as pages from 'config/routes';

const defaultPage = DASHBOARD.pattern;

const getVisitRuleFromPattern = pagePattern => {
  const pageName = Object.values(pages).find(({ pattern, page }) => [pattern, `/${page}`].includes(pagePattern))?.name;
  return pageName ? `${pageName}-page:visit` : '';
};

const [
  VISIT_VBMAPP,
  VISIT_PARENTS_PAGE,
  VISIT_PARENT_PROFILE,
] = [
  VBMAPP,
  PARENTS_PAGE,
  PARENT_PROFILE
].map(({ pattern }) => getVisitRuleFromPattern(pattern));


const employeeVisitRules = [
  VISIT_VBMAPP
];

const parentVisitRules = [
  VISIT_PARENTS_PAGE,
  VISIT_PARENT_PROFILE
]


export {
  employeeVisitRules,
  defaultPage,
  getVisitRuleFromPattern,
  parentVisitRules,
};