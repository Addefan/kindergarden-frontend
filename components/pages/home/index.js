import React, { useEffect } from "react";
import withAuthSecurity from 'hocs/withAuthSecurity';
import withOAuthFinish from 'hocs/withOAuthFinish';
import { EMPLOYEE, PARENT, SUPER_USER } from "roles/rolesMap";
import { Router } from "routes";
import {DASHBOARD, DIAGNOSTICS, GROUPS, PARENTS_KIDS, PROFILE, PROFILE_EVENTS as EVENTS, SHOW_SCHEDULE as SCHEDULE} from "config/routes";
import {GridContainer} from "./components/GridContainer";
import {MainWrapper} from "../../shared/atoms/MainWrapper/styled";
import NotifierProvider from "../../../contexts/NotifierContext";
import Header from "../../shared/moleculs/Header";
import {Pages} from "./enum";
import {apiHostTestingSystem} from "../../../hooks/utils";

const HomePage = () => {
    const data = [
        [
            {title: Pages.PROFILE,
             url: PROFILE.pattern},
            {title: Pages.SCHEDULE,
             url: SCHEDULE.pattern},
            {title: Pages.PORTFOLIO,
             url: GROUPS.pattern},
        ],
        [
            {title: Pages.GROUPS,
             url: GROUPS.pattern},
            {title: Pages.DIAGNOSTICS,
             url: DIAGNOSTICS.pattern},
            {title: Pages.ATTENDANCE,
             url: GROUPS.pattern},
        ],
        [
            {title: Pages.CONSULTATIONS,
             url: GROUPS.pattern},
            {title: Pages.TESTING_SYSTEM,
             url: `${apiHostTestingSystem}/login/`},
            {title: Pages.EVENTS,
             url: EVENTS.pattern},
        ],
        [
            {title: Pages.MENU,
             url: GROUPS.pattern},
            {title: Pages.REPORTS,
             url: GROUPS.pattern}
        ]
    ]

    return (
        <NotifierProvider>
            <Header />
            <MainWrapper>
                <GridContainer rows={data} />
            </MainWrapper>
        </NotifierProvider>
    )
}

  // if (typeof window !== "undefined") {
  //   // TODO: брать из API
  //   const role = localStorage.getItem("role");
  //
  //   useEffect(() => {
  //     switch(role) {
  //       case PARENT: {
  //         Router.push(PARENTS_KIDS.pattern) ;
  //         break;
  //       }
  //       case SUPER_USER : {
  //         Router.push(DASHBOARD.pattern);
  //         break;
  //       }
  //       case EMPLOYEE : {
  //         Router.push(GROUPS.pattern);
  //         break;
  //       }
  //       default: {
  //         Router.push(PROFILE.pattern);
  //       }
  //     }
  //   })
  // }


export default withOAuthFinish(withAuthSecurity(HomePage));