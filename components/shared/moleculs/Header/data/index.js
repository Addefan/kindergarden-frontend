import { Pages } from "./enum";
import {
  showAnalyticsButton,
  showEmailButton,
  showExploreDataButton,
  showKidsResultsPage,
  showLessonHistoryButton,
  showManagementButton,
  showParentVisitingButton,
  showScheduleButton,
} from "../../../../../roles/rules/pages";
import {
  ANALYTICS,
  DASHBOARD,
  LESSON_HISTORY,
  PARENTS_KIDS,
  PARENTS_RESULTS,
  SHOW_SCHEDULE,
} from "../../../../../config/routes";

export const links = Object.freeze([
  {
    title: Pages.MANAGEMENT,
    link: "http://ds.kpfu.ru/wp-admin/",
    permission: showManagementButton,
  },
  {
    title: Pages.DASHBOARD,
    link: DASHBOARD.pattern,
    permission: showAnalyticsButton,
  },
  {
    title: Pages.ANALYTICS,
    link: ANALYTICS.pattern,
    permission: showExploreDataButton,
  },
  {
    title: Pages.LESSON_HISTORY,
    link: LESSON_HISTORY.pattern,
    permission: showLessonHistoryButton,
  },
  {
    title: Pages.PARENT_VISITING,
    link: PARENTS_KIDS.pattern,
    permission: showParentVisitingButton,
  },
  {
    title: Pages.DIAGNOSTICS_RESULTS,
    link: PARENTS_RESULTS.pattern,
    permission: showKidsResultsPage,
  },
  {
    title: Pages.SCHEDULE,
    link: SHOW_SCHEDULE.pattern,
    permission: showScheduleButton,
  },
  {
    title: Pages.EMAIL,
    link: "https://ex.kpfu.ru",
    permission: showEmailButton,
  },
]);
