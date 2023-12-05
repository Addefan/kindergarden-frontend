import { EMPLOYEE, HEAD, PARENT, ADMIN, SUPER_USER } from "../rolesMap";
import { employeeVisitRules, parentVisitRules, superUserVisitRules } from "./routesRules";

import {
  showVbmappButton,
  showKidsPage,
  showKidsResultsPage,
  showTestResultPage,
  showEmailButton,
  showManagementButton,
} from "./pages";

export default {
  [EMPLOYEE]: [...employeeVisitRules, showVbmappButton, showTestResultPage, showManagementButton, showEmailButton],
  [PARENT]: [...parentVisitRules, showKidsPage, showKidsResultsPage],
  [HEAD]: [],
  [ADMIN]: [],
  [SUPER_USER]: [...superUserVisitRules, showVbmappButton, showTestResultPage, showManagementButton, showEmailButton],
};
