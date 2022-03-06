import { EMPLOYEE, HEAD, PARENT, ADMIN, SUPER_USER } from '../rolesMap';
import { employeeVisitRules, parentVisitRules } from './routesRules';
import { showTimesheetButton, showVbmappButton } from './pages';

export default {
  [EMPLOYEE]: [...employeeVisitRules, showVbmappButton, showTimesheetButton],
  [PARENT]: [...parentVisitRules],
  [HEAD]: [],
  [ADMIN]: [],
  [SUPER_USER]: []
}