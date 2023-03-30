import { 
  VBMAPP, 
  PARENTS_PAGE, 
  DASHBOARD, 
  PARENT_PROFILE, 
  PARENTS_KIDS, 
  GROUPS, 
  SHOW_HOMEWORK, 
  EDIT_HOMEWORK, 
  COURSES,
  SHOW_COURSE_HOMEWORK,
  EDIT_COURSE_HOMEWORK,
  DIAGNOSTICS,
  LESSON_HISTORY,
 } from 'config/routes';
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
  VISIT_PARENTS_KIDS,
  // VISIT_EMPLOYEES_PROFILE,
  VISIT_GROUPS,
  VISIT_SHOW_HOMEWORK,
  VISIT_EDIT_HOMEWORK,
  VISIT_COURSES,
  VISIT_SHOW_COURSE_HOMEWORK,
  VISIT_EDIT_COURSE_HOMEWORK,
  VISIT_DIAGNOSTICS,
  VISIT_LESSON_HISTORY,
] = [
  VBMAPP,
  PARENTS_PAGE,
  PARENT_PROFILE,
  PARENTS_KIDS,
  // EMPLOYEES_PROFILE,
  GROUPS,
  SHOW_HOMEWORK,
  EDIT_HOMEWORK,
  COURSES,
  SHOW_COURSE_HOMEWORK,
  EDIT_COURSE_HOMEWORK,
  DIAGNOSTICS,
  LESSON_HISTORY,
].map(({ pattern }) => getVisitRuleFromPattern(pattern));


const employeeVisitRules = [
  VISIT_VBMAPP,
  VISIT_GROUPS,
  VISIT_SHOW_HOMEWORK,
  VISIT_EDIT_HOMEWORK,
  VISIT_COURSES,
  VISIT_SHOW_COURSE_HOMEWORK,
  VISIT_EDIT_COURSE_HOMEWORK,
  VISIT_DIAGNOSTICS,
  VISIT_LESSON_HISTORY
];

const parentVisitRules = [
  VISIT_PARENTS_PAGE,
  VISIT_PARENT_PROFILE,
  VISIT_PARENTS_KIDS,
]

const superUserVisitRules = [
  VISIT_GROUPS,
  VISIT_VBMAPP,
  VISIT_DIAGNOSTICS,
  VISIT_LESSON_HISTORY
];

export {
  employeeVisitRules,
  defaultPage,
  getVisitRuleFromPattern,
  parentVisitRules,
  superUserVisitRules,
};