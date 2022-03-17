import { VBMAPP, PARENTS_PAGE, DASHBOARD, PARENT_PROFILE, TIMESHEET, TIMESHEETS, EMPLOYEES_PROFILE, GROUPS } from 'config/routes';
import * as pages from 'config/routes';
// TODO: delete TIMESHEET
const defaultPage = DASHBOARD.pattern;

const getVisitRuleFromPattern = pagePattern => {
  const pageName = Object.values(pages).find(({ pattern, page }) => [pattern, `/${page}`].includes(pagePattern))?.name;
  return pageName ? `${pageName}-page:visit` : '';
};

const [
  VISIT_VBMAPP,
  VISIT_PARENTS_PAGE,
  VISIT_PARENT_PROFILE,
  VISIT_TIMESHEET,
  VISIT_TIMESHEETS,
  VISIT_EMPLOYEES_PROFILE,
  VISIT_GROUPS,
] = [
  VBMAPP,
  PARENTS_PAGE,
  PARENT_PROFILE,
  TIMESHEET,
  TIMESHEETS,
  EMPLOYEES_PROFILE,
  GROUPS,
].map(({ pattern }) => getVisitRuleFromPattern(pattern));


const employeeVisitRules = [
  VISIT_VBMAPP,
  VISIT_TIMESHEET,
  VISIT_TIMESHEETS,
  VISIT_EMPLOYEES_PROFILE,
  VISIT_GROUPS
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