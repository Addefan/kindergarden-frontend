import { EMPLOYEE, HEAD, PARENT, ADMIN, SUPER_USER } from '../rolesMap';
import { employeeVisitRules, parentVisitRules } from './routesRules';
import { showVbmappButton } from './pages';

export default {
  [EMPLOYEE]: [...employeeVisitRules, showVbmappButton],
  [PARENT]: [...parentVisitRules],
  [HEAD]: [],
  [ADMIN]: [],
  [SUPER_USER]: []
}