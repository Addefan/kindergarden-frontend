import React, { useEffect, useState } from "react";
import moment from "moment";
import withAuthSecurity from "hocs/withAuthSecurity";
import withRoutesRules from "hocs/withRoutesRules";

import Loader from "components/shared/atoms/Loader";
import Header from "components/shared/moleculs/Header";
import Breadcrumbs from "components/shared/atoms/Breadcrumbs";

import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";
import { MainContent } from "components/pages/kid/components/LeftUserInfo/styled";
import { SHOW_COURSE_HOMEWORK, COURSES } from "config/routes";
import { Router } from "routes";
import { useCourses } from "hooks/state/courses";
import { useCourseTask } from "hooks/state/homework";
import { useCreateCourseTask, useUpdateCourseTask } from "hooks/action/homework";
import TaskForm from "../../../homework/components/TaskForm";

const EditHomework = ({ query }) => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const { course, date, event } = query;
  const { data: courses, isLoading } = useCourses();
  const { isLoading: isTaskLoading, tasks } = useCourseTask({ event });

  const breadcrumbs = [
    {
      name: "Назад к списку курсов",
      url: COURSES.pattern,
    },
  ];

  const onSubmit = () => {
    Router.push({
      pathname: SHOW_COURSE_HOMEWORK.pattern,
      query,
    });
  };

  const [action] =
    tasks?.length > 0
      ? useUpdateCourseTask({ onSubmit, course, date, id: tasks[0]?.id })
      : useCreateCourseTask({ onSubmit, course, date, course_event: event });

  useEffect(() => {
    setSelectedCourse(courses.find((item) => item.id === +course));
  }, [courses, course]);

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="d-flex flex-row align-items-baseline">
            <Breadcrumbs links={breadcrumbs} />
            <div style={{ maxWidth: "35rem" }} className="input-group me-2" role="group" aria-label="First group">
              {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
              <label className="input-group-text btn-group-header" htmlFor="group">
                Курс {selectedCourse?.title} - домашнее задание за {moment(date).format("DD.MM.YYYY")}
              </label>
            </div>
          </div>
          {!isLoading && !isTaskLoading ? <TaskForm task={tasks[0]} submit={action} /> : <Loader />}
        </MainContent>
      </MainWrapper>
    </>
  );
};

export default withAuthSecurity(withRoutesRules(EditHomework));
