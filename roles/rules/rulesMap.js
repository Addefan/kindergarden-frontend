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
  showConsultationsButton,
} from "./pages";

export default {
  [EMPLOYEE]: [
    ...employeeVisitRules,
    showVbmappButton,
    showGroupsButton,
    showCoursesButton,
    showDiagnosticsButton,
    showScheduleButton,
    showLessonHistoryButton,
    showTestResultPage,
    showTestingSystemButton,
    showConsultationsButton,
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
    showScheduleButton,
    showTestResultPage,
    showTestingSystemButton,
    showExploreDataButton,
    showConsultationsButton,
  ],
};
