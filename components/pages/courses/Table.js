import React, { useMemo, useState, useEffect } from "react";
import moment from "moment";
import { Link } from "routes";
import { SHOW_COURSE_HOMEWORK, KID } from "config/routes";
import { useCourseEvents, useIndividualVisits } from "hooks/state/courses";
import Loader from "components/shared/atoms/Loader";
import { Cell } from "./Cell";
import { LinkTh } from "./styled";

// TODO убрать дублирование кода с группами
const Table = ({ course, month, searchChild }) => {
  const date = useMemo(() => new Date(month), [month]);
  const startDate = useMemo(() => moment(date).startOf("month").format("YYYY-MM-DD"), [date]);
  const finishDate = useMemo(() => moment(date).endOf("month").format("YYYY-MM-DD"), [date]);

  const { data: events, isLoading } = useCourseEvents(course.id, startDate, finishDate);

  const { attenders } = course;
  const [filterChildren, setFilterChildren] = useState(attenders);

  useEffect(() => {
    if (searchChild !== "") {
      // TODO заменить на filter()
      const findChild = attenders.find(
        (child) => `${child.first_name} ${child.last_name}`.toLowerCase().indexOf(searchChild.toLowerCase()) !== -1
      );
      if (findChild) setFilterChildren([findChild]);
    } else {
      setFilterChildren(attenders);
    }
  }, [searchChild, attenders]);

  const { data: visits, isVisitsLoading } = useIndividualVisits();
  if (isLoading || isVisitsLoading || typeof events === "undefined" || typeof visits === "undefined") return <Loader />;

  const getStatus = (id, childId) => {
    // TODO слишком большая сложность получается. Лучше подготовить объект в памяти, а потом из него вытаскивать по ключу нужное значение
    const res = visits[childId - 1].group_visits.find(
      (visit) => visit.course_event.id === +id && visit.child === childId
    );
    return typeof res !== "undefined" ? res.status : "";
  };

  const getDate = (day) => {
    const newDay = new Date(date);
    newDay.setDate(day);
    return newDay.toISOString().split("T")[0];
  };

  return (
    <table className="table table-light table-bordered">
      <thead>
        <tr>
          <th>№</th>
          <th>Фамилия, имя ребенка</th>
          {events.map((event) => {
            const { start } = event;
            const day = moment(start).date();
            return (
              <Link
                key={event.id}
                href={{
                  pathname: SHOW_COURSE_HOMEWORK.pattern,
                  query: { course: course.id, event: event.id, date: getDate(day) },
                }}
              >
                <LinkTh>{day}</LinkTh>
              </Link>
            );
          })}
          <th style={{ writingMode: "vertical-rl" }}>Пропуск</th>
          <th style={{ writingMode: "vertical-rl" }}>Посещение</th>
        </tr>
      </thead>

      <tbody>
        {filterChildren.map((child, index) => (
          <tr>
            <td>{index + 1}</td>
            <td className="table-name">
              <Link route={KID.name} passHref params={{ id: child.id }} target="_blank">
                <a style={{ color: "rgb(17, 85, 144)" }}>
                  {child.first_name} {child.last_name}
                </a>
              </Link>
            </td>
            {events.map((event) => {
              const { start } = event;
              const day = moment(start).date();
              const newDate = new Date(date.getFullYear(), date.getMonth(), day);
              const cellDate = moment(newDate).format("YYYY-MM-DD");
              const cellStatus = getStatus(event.id, child.id);

              return <Cell childId={child.id} courseEvent={event.id} date={cellDate} status={cellStatus} />;
            })}
            <td>27</td>
            <td>4</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

Table.displayName = "CourseEventsTable";

export default Table;
