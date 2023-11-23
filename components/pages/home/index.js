import React, { useEffect } from "react";
import withAuthSecurity from 'hocs/withAuthSecurity';
import withOAuthFinish from 'hocs/withOAuthFinish';
import { EMPLOYEE, PARENT, SUPER_USER } from "roles/rolesMap";
import { Router } from "routes";
import { DASHBOARD, GROUPS, PARENTS_KIDS, PROFILE } from "config/routes";
import {TableCell} from "./components/TableCell";
import {TableContainer} from "./components/TableContainer";
import {TableRow} from "./components/TableRow";
import {MainWrapper} from "../../shared/atoms/MainWrapper/styled";
import NotifierProvider from "../../../contexts/NotifierContext";
import Header from "../../shared/moleculs/Header";
import "./styles/styles.module.css";

const HomePage = () => {
    const data = [
        [
            {title: "Обо мне"},
            {title: "Расписание"},
            {title: "Портфолио"},
        ],
        [
            {title: "Группы"},
            {title: "Диагностики"},
            {title: "Посещаемость"},
        ],
        [
            {title: "Консультации"},
            {title: "Система тестирования"},
            {title: "Мероприятия"},
        ],
        [
            {title: "Меню"},
            {title: "Отчет по дням"}
        ]
    ]

    return (
        <NotifierProvider>
            <Header />
            <MainWrapper>
                <TableContainer rows={data} />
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