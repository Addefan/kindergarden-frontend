import { EMPLOYEE, HEAD, PARENT, ADMIN, SUPER_USER } from '../rolesMap';
import { employeeVisitRules, parentVisitRules } from './routesRules';
import { showGroupsButton, showTimesheetButton, showVbmappButton } from './pages';

// TODO: delete showTimesheetButton
export default {
  [EMPLOYEE]: [...employeeVisitRules, showVbmappButton, showTimesheetButton, showGroupsButton],
  [PARENT]: [...parentVisitRules],
  [HEAD]: [],
  [ADMIN]: [],
  [SUPER_USER]: []
}