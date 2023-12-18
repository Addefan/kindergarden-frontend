import React, { useEffect, useState } from "react";
import moment from "moment";
import withAuthSecurity from "hocs/withAuthSecurity";
import withRoutesRules from "hocs/withRoutesRules";

import Header from "components/shared/moleculs/Header";
import Breadcrumbs from "components/shared/atoms/Breadcrumbs";

import Loader from "components/shared/atoms/Loader";
import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";
import { MainContent } from "components/pages/kid/components/LeftUserInfo/styled";
import { COURSES } from "config/routes";
import { useCourses, useCourseEventsByCourseId } from "hooks/state/courses";
import { useCourseTask } from "hooks/state/homework";

import Task from "../components/Task";
import EmptyTaskPage from "../components/EmptyTaskPage";

const ShowHomework = ({ query }) => {
  const { course, event, date } = query;

  if (typeof course === "undefined" || typeof event === "undefined") return <Loader />;

  const { data: courses } = useCourses();
  const { data: events, isLoading } = useCourseEventsByCourseId(course);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const { isLoading: isTaskLoading, tasks } = useCourseTask({ event });

  const breadcrumbs = [
    {
      name: "Назад к списку курсов",
      url: COURSES.pattern,
    },
  ];

  useEffect(() => {
    setSelectedEvent(events.find((item) => item.id === +event));
    setSelectedCourse(courses.find((item) => item.id === +course));
  }, [events, event, courses, course]);

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="d-flex flex-row align-items-baseline">
            <Breadcrumbs links={breadcrumbs} />
            {selectedCourse && (
              <div style={{ maxWidth: "35rem" }} className="input-group me-2" role="group" aria-label="First group">
                {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                <label className="input-group-text btn-group-header" htmlFor="group">
                  Занятие курса &quot; {selectedCourse?.title} &quot; - домашнее задание за
                  {moment(date).format("DD.MM.YYYY")}
                </label>
              </div>
            )}
          </div>
          {(isLoading || isTaskLoading) && <Loader />}
          {!!tasks.length &&
            !isTaskLoading &&
            tasks.map((item) => (
              <Task query={query} task={item} selectedEvent={selectedEvent} attenders={selectedCourse?.attenders} />
            ))}
          {selectedEvent && !isTaskLoading && !tasks.length && <EmptyTaskPage query={query} />}
        </MainContent>
      </MainWrapper>
    </>
  );
};

export default withAuthSecurity(withRoutesRules(ShowHomework));
