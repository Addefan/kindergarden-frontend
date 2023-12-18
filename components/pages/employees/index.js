import React from "react";
import plural from "plural-ru";
import withAuthSecurity from "hocs/withAuthSecurity";
import withRoutesRules from "hocs/withRoutesRules";

import Header from "components/shared/moleculs/Header";
import UserInfoCard from "components/shared/moleculs/UserInfoCard";

import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";
import { MainContent } from "../kid/components/LeftUserInfo/styled";
import EmployeesInfo from "./components/EmployeesInfo";

export const EmployeeInfo = (specialist) =>
  [
    {
      type: "line",
      title: "Должность",
      values: [
        {
          name: "Должность",
          initialValue: specialist.position,
        },
        {
          name: "Категория сотрудника",
          initialValue: specialist.employee_category || "-",
        },
      ],
    },
    {
      type: "block",
      title: "Высшее образование",
      values: [
        {
          date: specialist.university_year,
          initialValue: specialist.university_organization,
        },
        specialist.additional_organization && {
          date: specialist.additional_year,
          initialValue: specialist.additional_organization,
        },
      ].filter(Boolean),
    },
    {
      type: "block",
      title: "Профессиональная переподготовка",
      values: [
        {
          date: specialist.retraining_year,
          initialValue: specialist.retraining_organization,
        },
      ].filter(Boolean),
    },
    {
      type: "block",
      title: "Курсы повышения квалификации",
      values: [
        {
          date: specialist.qualification_gt64_date,
          initialValue: specialist.qualification_gt64_organization,
        },
      ].filter(Boolean),
    },
    {
      type: "line",
      title: "Квалификационная категория",
      values: [
        {
          name: "Категория",
          initialValue: specialist.category_category,
        },
        {
          name: "Год присвоения",
          initialValue: specialist.category_year,
        },
        {
          name: "Подтверждающий документ: ",
          initialValue: specialist.category_proof,
        },
      ],
    },
    {
      type: "line",
      title: "Стаж работы",
      values: [
        {
          name: "Общий стаж",
          initialValue: specialist.overall_exp_date_from
            ? `с ${specialist.overall_exp_date_from} (${specialist.overall_exp_years_count} года)`
            : "Нет данных",
        },
        {
          name: "Профильный педагогический стаж",
          initialValue: specialist.profile_exp_date_from
            ? `с ${specialist.profile_exp_date_from} (${specialist.profile_exp_years_count} года)`
            : "Нет данных",
        },
        {
          name: "Стаж в данной должности",
          initialValue: specialist.current_position_exp_date_from
            ? `с ${specialist.current_position_exp_date_from} (${specialist.current_position_exp_years_count} года)`
            : "Нет данных",
        },
        {
          name: "Непрерывный стаж в КФУ",
          initialValue: specialist.kpfu_exp_date_from
            ? `с ${specialist.kpfu_exp_date_from} (${specialist.kpfu_exp_years_count} года)`
            : "Нет данных",
        },
        {
          name: "Научно-педагогический стаж стаж",
          initialValue: specialist.science_exp_date_from
            ? `с ${specialist.science_exp_date_from} (${plural(
                specialist.science_exp_years_count,
                "%d год",
                "%d года",
                "%d лет"
              )})`
            : "Нет данных",
        },
        {
          name: "Выслуга лет",
          initialValue: specialist.current_organization_exp_years_count
            ? `${plural(specialist.current_organization_exp_years_count, "%d год", "%d года", "%d лет")}`
            : "Нет данных",
        },
      ],
    },
    {
      type: "block",
      title: "Результативность работы",
      values: specialist?.results_set?.map((item) => ({
        date: item.year,
        initialValue: item.type,
      })),
    },
    {
      type: "block",
      title: "Педагогические аттестации",
      values: specialist?.pedagogical_certifications
        ?.sort((a, b) => a.year - b.year)
        .map((item) => ({
          date: item.year,
          initialValue: item.category,
        })),
    },
  ].filter(Boolean);

const EmployeesPage = () => (
  <>
    <Header />
    <MainWrapper>
      <MainContent>
        <UserInfoCard avatar="/image/img.png" fullName="Нигматуллина Ирина Александровна" />
        <EmployeesInfo data={EmployeeInfo} />
      </MainContent>
    </MainWrapper>
  </>
);

export default withRoutesRules(withAuthSecurity(EmployeesPage));
