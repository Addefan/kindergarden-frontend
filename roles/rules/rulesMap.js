import { EMPLOYEE, HEAD, PARENT, ADMIN, SUPER_USER } from '../rolesMap';
import { employeeVisitRules, parentVisitRules, superUserVisitRules } from './routesRules';
import { showGroupsButton, showVbmappButton, showAdministrationButton, showAnalyticsButton, showKidsPage, showParentVisitingButton, showCoursesButton, showDiagnosticsButton, showTestResultPage } from './pages';

export default {
  [EMPLOYEE]: [...employeeVisitRules, showVbmappButton, showGroupsButton, showCoursesButton, showDiagnosticsButton, showTestResultPage],
  [PARENT]: [...parentVisitRules, showKidsPage, showParentVisitingButton],
  [HEAD]: [],
  [ADMIN]: [],
  [SUPER_USER]: [...superUserVisitRules, showAdministrationButton, showAnalyticsButton, showGroupsButton, showVbmappButton, showCoursesButton, showDiagnosticsButton, showTestResultPage]
}