import { EMPLOYEE, HEAD, PARENT, ADMIN, SUPER_USER } from "../rolesMap";
import { employeeVisitRules, parentVisitRules, superUserVisitRules } from "./routesRules";

import {
  showGroupsButton,
  showVbmappButton,
  showAdministrationButton,
  showAnalyticsButton,
  showKidsPage,
  showKidsResultsPage,
  showParentVisitingButton,
  showCoursesButton,
  showDiagnosticsButton,
  showScheduleButton,
  showLessonHistoryButton,
  showTestResultPage,
  showTestingSystemButton,
  showExploreDataButton,
  showEmailButton,
  showManagementButton,
} from "./pages";

export default {
  [EMPLOYEE]: [
    ...employeeVisitRules,
    showVbmappButton,
    showGroupsButton,
    showCoursesButton,
    showDiagnosticsButton,
    showLessonHistoryButton,
    showTestResultPage,
    showTestingSystemButton,
    showEmailButton,
    showManagementButton,
  ],
  [PARENT]: [...parentVisitRules, showKidsPage, showKidsResultsPage, showParentVisitingButton, showScheduleButton],
  [HEAD]: [],
  [ADMIN]: [],
  [SUPER_USER]: [
    ...superUserVisitRules,
    showAdministrationButton,
    showAnalyticsButton,
    showGroupsButton,
    showVbmappButton,
    showCoursesButton,
    showDiagnosticsButton,
    showTestResultPage,
    showTestingSystemButton,
    showExploreDataButton,
    showEmailButton,
    showManagementButton,
  ],
};
