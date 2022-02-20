import { EMPLOYEE, HEAD, PARENT, ADMIN, SUPER_USER } from '../rolesMap';
import { employeeVisitRules } from './routesRules';
import { showVbmappButton } from './pages';

export default {
  [EMPLOYEE]: [...employeeVisitRules, showVbmappButton],
  [PARENT]: [],
  [HEAD]: [],
  [ADMIN]: [],
  [SUPER_USER]: []
}