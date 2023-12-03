import {DIAGNOSTICS, GROUPS, PROFILE, PROFILE_EVENTS as EVENTS, CONSULTATIONS} from "config/routes";
import {Pages} from "./enum";
import {SHOW_SCHEDULE as SCHEDULE} from "../../../../config/routes";
import {apiHostTestingSystem} from "../../../../hooks/utils";

export const cards = [
    [
        {
            title: Pages.PROFILE,
            url: PROFILE.pattern
        },
        {
            title: Pages.SCHEDULE,
            url: SCHEDULE.pattern
        },
        {
            title: Pages.PORTFOLIO,
            url: ''
        }, // TODO add link
    ],
    [
        {
            title: Pages.GROUPS,
            url: GROUPS.pattern
        },
        {
            title: Pages.DIAGNOSTICS,
            url: DIAGNOSTICS.pattern
        },
        {
            title: Pages.ATTENDANCE,
            url: GROUPS.pattern
        },
    ],
    [
        {
            title: Pages.CONSULTATIONS,
            url: CONSULTATIONS.pattern
        },
        {
            title: Pages.TESTING_SYSTEM,
            url: `${apiHostTestingSystem}/login/`
        },
        {
            title: Pages.EVENTS,
            url: EVENTS.pattern
        },
    ],
    [
        {
            title: Pages.MENU,
            url: ''
        }, // TODO add link
        {
            title: Pages.REPORTS,
            url: ''
        } // TODO add link
    ]
]