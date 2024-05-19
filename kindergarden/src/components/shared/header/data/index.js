import { Pages } from "@/components/shared/header/data/enum.js";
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
} from "@/router/rules/elements.js";
import {
  ANALYTICS,
  DASHBOARD,
  LESSON_HISTORY,
  MENUS,
  PARENTS_KIDS,
  PARENTS_RESULTS,
  SHOW_SCHEDULE,
} from "@/router/index.jsx";

export const links = Object.freeze([
  {
    title: Pages.MANAGEMENT,
    link: "http://ds.kpfu.ru/wp-admin/",
    permission: showManagementButton,
    external: true,
  },
  {
    title: Pages.DASHBOARD,
    link: DASHBOARD.path,
    permission: showAnalyticsButton,
  },
  {
    title: Pages.ANALYTICS,
    link: ANALYTICS.path,
    permission: showExploreDataButton,
  },
  {
    title: Pages.LESSON_HISTORY,
    link: LESSON_HISTORY.path,
    permission: showLessonHistoryButton,
  },
  {
    title: Pages.PARENT_VISITING,
    link: PARENTS_KIDS.path,
    permission: showParentVisitingButton,
  },
  {
    title: Pages.DIAGNOSTICS_RESULTS,
    link: PARENTS_RESULTS.path,
    permission: showKidsResultsPage,
  },
  {
    title: Pages.SCHEDULE,
    link: SHOW_SCHEDULE.path,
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
    link: MENUS.path,
    permission: showMenusButton,
  },
]);
