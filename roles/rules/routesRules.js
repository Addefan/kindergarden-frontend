import { VBMAPP, PARENTS_PAGE } from 'config/routes';
import * as pages from 'config/routes';

const defaultPage = PARENTS_PAGE.pattern;

const getVisitRuleFromPattern = pagePattern => {
  const pageName = Object.values(pages).find(({ pattern, page }) => [pattern, `/${page}`].includes(pagePattern))?.name;
  return pageName ? `${pageName}-page:visit` : '';
};

const [
  VISIT_VBMAPP
] = [
  VBMAPP
].map(({ pattern }) => getVisitRuleFromPattern(pattern));


const employeeVisitRules = [
  VISIT_VBMAPP
];


export {
  employeeVisitRules,
  defaultPage,
  getVisitRuleFromPattern,
};