import { EMPLOYEE, HEAD, PARENT, ADMIN, SUPER_USER } from '../rolesMap';
import { employeeVisitRules, parentVisitRules, superUserVisitRules } from './routesRules';

import { showGroupsButton, showVbmappButton, showAdministrationButton, showAnalyticsButton, showKidsPage } from './pages';

export default {
  [EMPLOYEE]: [...employeeVisitRules, showVbmappButton, showGroupsButton],
  [PARENT]: [...parentVisitRules, showKidsPage],
  [HEAD]: [],
  [ADMIN]: [],
  [SUPER_USER]: [...superUserVisitRules, showAdministrationButton, showAnalyticsButton, showGroupsButton]
}