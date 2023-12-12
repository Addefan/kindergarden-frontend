/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useState } from "react";
import moment from "moment";
import { Typeahead } from "react-bootstrap-typeahead";

import { useCourses } from "hooks/state/courses";

import NotifierProvider from "contexts/NotifierContext";

import Loader from "components/shared/atoms/Loader";
import Header from "components/shared/moleculs/Header";
import ChildrenSearch from "components/shared/atoms/ChildrenSearch";
import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";
import { Calendar } from "@styled-icons/bootstrap";
import { dateRange } from "config/utils";
import Table from "./Table";

// TODO вынести в константы и заменить все такие же переменные в других файлах на использование этой константы
// все использования можно найти при поиске по проекту по 'numeric'
const dateOptions = { month: "long", year: "numeric" };

const CoursesPage = () => {
  const { data: courses, isLoading } = useCourses();
  const [selectedCourse, setSelectedCourse] = useState(undefined);

  const currentDateStr = moment().format("YYYY-MM-DD");

  let range = [currentDateStr];
  const [selectedMonth, setSelectedMonth] = useState(currentDateStr);

  if (selectedCourse && selectedCourse.length !== 0) {
    const { start_date, finish_date } = selectedCourse[0];

    range = dateRange(start_date, finish_date);
  }

  const handleChangeMonth = (event) => {
    setSelectedMonth(event.target.value);
  };

  const [searchChild, setSearchChild] = useState("");

  const handleChangeSearch = (event) => {
    setSearchChild(event.target.value);
  };

  if (isLoading || typeof courses === "undefined") return <Loader />;

  return (
    <NotifierProvider>
      <Header />
      <MainWrapper>
        <div className="container-fluid">
          <div className="btn-toolbar mb-3 mt-2">
            <div className="input-group me-2" role="group" aria-label="First group">
              <label className="input-group-text" htmlFor="month">
                Курсы
              </label>
              <Typeahead
                onChange={(selected) => {
                  setSelectedCourse(selected);
                }}
                labelKey="title"
                options={courses}
                selected={selectedCourse ? selectedCourse.title : undefined}
                placeholder="Не выбрано"
              />
            </div>
            <ChildrenSearch handleChangeSearch={handleChangeSearch} />
            <div className="input-group me-2">
              <label className="input-group-text" htmlFor="month">
                <Calendar width={16} height={16} />
              </label>
              <select name="" id="month" className="form-control float-right" onChange={handleChangeMonth}>
                {range.map((date) => {
                  const dateStr = new Date(date).toLocaleDateString("ru", dateOptions);
                  return (
                    <option value={date} selected={selectedMonth.substring(0, 7) === date.substring(0, 7)}>
                      {dateStr[0].toUpperCase()}
                      {dateStr.slice(1)}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
          {selectedCourse && selectedCourse.length !== 0 && (
            <Table course={selectedCourse[0]} month={selectedMonth} searchChild={searchChild} />
          )}
        </div>
      </MainWrapper>
    </NotifierProvider>
  );
};

CoursesPage.displayName = "CoursesPage";

export default CoursesPage;
