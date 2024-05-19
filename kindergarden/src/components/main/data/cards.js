import { Pages } from "@/components/main/data/enum.js";
import {
  CONSULTATIONS,
  DIAGNOSTICS,
  EVENTS,
  GROUPS,
  MENUS,
  PROFILE,
  SHOW_SCHEDULE as SCHEDULE,
} from "@/router/index.jsx";
import { apiHostTestingSystem } from "@/services/consts.js";

export const cards = [
  [
    {
      title: Pages.PROFILE,
      url: PROFILE.path,
    },
    {
      title: Pages.SCHEDULE,
      url: SCHEDULE.path,
    },
    {
      title: Pages.PORTFOLIO,
      url: "", // TODO add link
    },
  ],
  [
    {
      title: Pages.GROUPS,
      url: GROUPS.path,
    },
    {
      title: Pages.DIAGNOSTICS,
      url: DIAGNOSTICS.path,
    },
    {
      title: Pages.ATTENDANCE,
      url: GROUPS.path,
    },
  ],
  [
    {
      title: Pages.CONSULTATIONS,
      url: CONSULTATIONS.path,
    },
    {
      title: Pages.TESTING_SYSTEM,
      url: `${apiHostTestingSystem}/login/`,
    },
    {
      title: Pages.EVENTS,
      url: EVENTS.path,
    },
  ],
  [
    {
      title: Pages.MENU,
      url: MENUS.path,
    },
    {
      title: Pages.REPORTS,
      url: "", // TODO add link
    },
    {
      title: Pages.APPLICATIONS,
      url: `${apiHostTestingSystem}/login/`,
      next: "/admin/testing_system/yandexformresult/",
    },
  ],
];
