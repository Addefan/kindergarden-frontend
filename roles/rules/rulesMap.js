import { EMPLOYEE, HEAD, PARENT, ADMIN, SUPER_USER } from '../rolesMap';
import { employeeVisitRules, parentVisitRules } from './routesRules';

import { showGroupsButton, showVbmappButton, showAdministrationButton, showAnalyticsButton } from './pages';

export default {
  [EMPLOYEE]: [...employeeVisitRules, showVbmappButton, showGroupsButton],
  [PARENT]: [...parentVisitRules],
  [HEAD]: [],
  [ADMIN]: [],
  [SUPER_USER]: [showAdministrationButton, showAnalyticsButton]
}