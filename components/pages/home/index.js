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

const HomePage = () => {
    const data = [
        [
            {title: "Обо мне",
             url: PROFILE.pattern},
            {title: "Расписание",
             url: SCHEDULE.pattern},
            {title: "Портфолио",
             url: GROUPS.pattern},
        ],
        [
            {title: "Группы",
             url: GROUPS.pattern},
            {title: "Диагностики",
             url: DIAGNOSTICS.pattern},
            {title: "Посещаемость",
             url: GROUPS.pattern},
        ],
        [
            {title: "Консультации",
             url: GROUPS.pattern},
            {title: "Система тестирования",
             url: GROUPS.pattern},
            {title: "Мероприятия",
             url: EVENTS.pattern},
        ],
        [
            {title: "Меню",
             url: GROUPS.pattern},
            {title: "Отчет по дням",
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