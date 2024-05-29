import { useEffect, useMemo, useState } from "react";
import moment from "moment/moment";
import { LinkTh } from "@/components/courses/styled.js";
import { KID, SHOW_COURSE_HOMEWORK } from "@/router/index.jsx";
import { createSearchParams, generatePath, Link } from "react-router-dom";
import { getCourseEventsApi, getIndividualVisitsApi } from "@/api/state/courses.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import Cell from "@/components/courses/Cell.jsx";

// TODO убрать дублирование кода с группами
const Table = ({ course, month, searchChild }) => {
  const date = useMemo(() => new Date(month), [month]);
  const startDate = useMemo(() => moment(date).startOf("month").format("YYYY-MM-DD"), [date]);
  const finishDate = useMemo(() => moment(date).endOf("month").format("YYYY-MM-DD"), [date]);

  const [events, setEvents] = useState([]);
  const [getCourseEvents, isCourseEventsLoading] = useLoaderAndErrors(getCourseEventsApi);
  useEffect(() => {
    (async () => {
      const response = await getCourseEvents(course.id, startDate, finishDate);
      setEvents(response);
    })();
  }, [course.id, startDate, finishDate]);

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

  const [visits, setVisits] = useState([]);
  const [getVisits, isVisitsLoading] = useLoaderAndErrors(getIndividualVisitsApi);
  useEffect(() => {
    (async () => {
      const response = await getVisits();
      setVisits(response);
    })();
  }, []);

  if (isCourseEventsLoading || isVisitsLoading) return <Loader />;

  const getStatus = (id, childId) => {
    // TODO слишком большая сложность получается. Лучше подготовить объект в памяти, а потом из него вытаскивать по ключу нужное значение
    const res = visits[childId - 1]?.group_visits?.find(
      (visit) => visit.course_event.id === +id && visit.child === childId
    );
    return res?.status || "";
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
              <LinkTh>
                <Link
                  key={event.id}
                  to={{
                    pathname: SHOW_COURSE_HOMEWORK.path,
                    search: `?${createSearchParams({ course: course.id, event: event.id, date: getDate(day) })}`,
                  }}
                >
                  {day}
                </Link>
              </LinkTh>
            );
          })}
          <th style={{ writingMode: "vertical-rl" }}>Пропуск</th>
          <th style={{ writingMode: "vertical-rl" }}>Посещение</th>
        </tr>
      </thead>

      <tbody>
        {filterChildren.map((child, index) => (
          <tr key={child.id}>
            <td>{index + 1}</td>
            <td className="table-name">
              <Link to={generatePath(KID.path, { id: child.id })}>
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

              return <Cell key={event.id} childId={child.id} courseEvent={event.id} date={cellDate} status={cellStatus} />;
            })}
            <td>27</td>
            <td>4</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
