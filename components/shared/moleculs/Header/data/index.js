import { Pages } from "./enum";
import {
  showAnalyticsButton,
  showEmailButton,
  showExploreDataButton,
  showKidsResultsPage,
  showLessonHistoryButton,
  showManagementButton,
  showMenusButton,
  showParentVisitingButton,
  showScheduleButton,
} from "../../../../../roles/rules/pages";
import {
  ANALYTICS,
  DASHBOARD,
  LESSON_HISTORY,
  MENUS,
  PARENTS_KIDS,
  PARENTS_RESULTS,
  SHOW_SCHEDULE,
} from "../../../../../config/routes";

export const links = Object.freeze([
  {
    title: Pages.MANAGEMENT,
    link: "http://ds.kpfu.ru/wp-admin/",
    permission: showManagementButton,
    external: true,
  },
  {
    title: Pages.DASHBOARD,
    link: DASHBOARD.name,
    permission: showAnalyticsButton,
  },
  {
    title: Pages.ANALYTICS,
    link: ANALYTICS.name,
    permission: showExploreDataButton,
  },
  {
    title: Pages.LESSON_HISTORY,
    link: LESSON_HISTORY.name,
    permission: showLessonHistoryButton,
  },
  {
    title: Pages.PARENT_VISITING,
    link: PARENTS_KIDS.name,
    permission: showParentVisitingButton,
  },
  {
    title: Pages.DIAGNOSTICS_RESULTS,
    link: PARENTS_RESULTS.name,
    permission: showKidsResultsPage,
  },
  {
    title: Pages.SCHEDULE,
    link: SHOW_SCHEDULE.name,
    permission: showScheduleButton,
  },
  {
    title: Pages.EMAIL,
    link: "https://ex.kpfu.ru",
    permission: showEmailButton,
    external: true,
  },
  {
    title: Pages.MENUS,
    link: MENUS.name,
    permission: showMenusButton,
  },
]);
