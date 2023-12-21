import { EMPLOYEE, HEAD, PARENT, ADMIN, SUPER_USER } from "../rolesMap";
import { employeeVisitRules, parentVisitRules, superUserVisitRules } from "./routesRules";

import {
  showVbmappButton,
  showAdministrationButton,
  showAnalyticsButton,
  showKidsPage,
  showKidsResultsPage,
  showParentVisitingButton,
  showCoursesButton,
  showScheduleButton,
  showLessonHistoryButton,
  showExploreDataButton,
  showConsultationsButton,
  showPrimaryDiagnosticsButton,
  showEmailButton,
  showManagementButton,
  showDeleteAndUpdateMenuButtons,
} from "./pages";

export default {
  [EMPLOYEE]: [
    ...employeeVisitRules,
    showVbmappButton,
    showCoursesButton,
    showLessonHistoryButton,
    showConsultationsButton,
    showPrimaryDiagnosticsButton,
    showEmailButton,
    showManagementButton,
    showDeleteAndUpdateMenuButtons,
  ],
  [PARENT]: [...parentVisitRules, showKidsPage, showKidsResultsPage, showParentVisitingButton, showScheduleButton],
  [HEAD]: [],
  [ADMIN]: [],
  [SUPER_USER]: [
    ...superUserVisitRules,
    showAdministrationButton,
    showAnalyticsButton,
    showVbmappButton,
    showCoursesButton,
    showExploreDataButton,
    showConsultationsButton,
    showPrimaryDiagnosticsButton,
    showEmailButton,
    showManagementButton,
    showDeleteAndUpdateMenuButtons,
  ],
};
