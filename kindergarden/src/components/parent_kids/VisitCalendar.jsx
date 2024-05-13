import { useEffect, useMemo, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import moment from "moment";
import { getTasksApi } from "@/api/state/homework.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getEventsApi } from "@/api/state/courses.js";
import { getChildGroupVisitsApi } from "@/api/state/groups.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import dayGridPlugin from "@fullcalendar/daygrid";
import { createSearchParams, generatePath, useNavigate } from "react-router-dom";
import { PARENT_HOMEWORK } from "@/router/index.jsx";

const VisitCalendar = ({ child, group }) => {
  const navigate = useNavigate();

  const [visits, setVisits] = useState({});
  const [tasks, setTasks] = useState([]);
  const [courseEvents, setCourseEvents] = useState([]);
  const [currentDate, setCurrentDate] = useState(moment().format("YYYY-MM-DD"));

  // TODO в один объект
  const formatDate = useMemo(() => moment(currentDate, "YYYY-MM-DD").toDate(), [currentDate]);
  const startDate = useMemo(() => moment(currentDate).startOf("month").format("YYYY-MM-DD"), [currentDate]);
  const finishDate = useMemo(() => moment(currentDate).endOf("month").format("YYYY-MM-DD"), [currentDate]);

  const [fetchVisits, isVisitsLoading] = useLoaderAndErrors(getChildGroupVisitsApi);
  const [fetchTasks, isTasksLoading] = useLoaderAndErrors(getTasksApi);
  const [fetchEvents, courseEventsIsLoading] = useLoaderAndErrors(getEventsApi);

  useEffect(() => {
    (async () => {
      const data = await fetchVisits(child.id, formatDate.getFullYear(), formatDate.getMonth() + 1);
      setVisits(data);
    })();
  }, [child.id, formatDate.getFullYear(), formatDate.getMonth() + 1]);

  useEffect(() => {
    (async () => {
      const data = await fetchTasks({
        group: group.id,
        year: formatDate.getFullYear(),
        month: formatDate.getMonth() + 1,
      });
      setTasks(data);
    })();
  }, [group.id, formatDate.getFullYear(), formatDate.getMonth() + 1]);

  useEffect(() => {
    (async () => {
      const data = await fetchEvents(child.id, startDate, finishDate);
      setCourseEvents(data);
    })();
  }, [child.id, startDate, finishDate]);

  const getEvents = () => {
    let groups = [];
    const courses = [];

    if (typeof visits !== "undefined" && Object.keys(visits).length !== 0) {
      const { groupVisits } = visits;

      groups = groupVisits.map((visit) => {
        if (visit.status === "НЯ") {
          return {
            title: "Не было по неуважительной причине",
            start: visit.date,
            className: "text-danger",
          };
        }
        return {
          title: "Не было по уважительной причине",
          start: visit.date,
          className: "text-warning",
        };
      });
    }

    if (typeof courseEvents !== "undefined") {
      courseEvents.forEach((event) => {
        if (event.courseeventtask_set.length !== 0) {
          event.courseeventtask_set.forEach((task) =>
            courses.push({
              title: `ДЗ: ${task.title}`,
              start: moment(event.start).format("YYYY-MM-DD"),
              className: "text-hw",
            })
          );
        }
        courses.push({
          title: event.course.title,
          start: moment(event.start).format("YYYY-MM-DD"),
          className: "text-event",
        });
      });
    }
    return [...groups, ...courses];
  };

  const getTasks = () => {
    return (
      tasks?.map(({ title, date, id }) => ({
        title: `ДЗ: ${title}`,
        start: date,
        taskId: id,
      })) || []
    );
  };

  const events = [...getEvents(), ...getTasks()];

  const onEventClick = (event) => {
    event.jsEvent.preventDefault();
    const currentEventProps = event.event._def.extendedProps;
    if (currentEventProps.taskId) {
      navigate({
        pathname: generatePath(PARENT_HOMEWORK.path, { id: currentEventProps.taskId }),
        search: `?${createSearchParams({ childId: child?.id })}`,
      });
    }
  };

  const isLoading = isVisitsLoading || courseEventsIsLoading;
  return isLoading ?
    <Loader /> : // TODO выводить поверх календаря ?
    <FullCalendar
      initialDate={currentDate}
      plugins={[dayGridPlugin]}
      events={events}
      eventClick={onEventClick}
      initialView="dayGridMonth"
      locale="ru"
      buttonText={{
        today: "Сегодня",
      }}
      datesSet={(dateInfo) => {
        setCurrentDate(moment(dateInfo.view.getCurrentData().currentDate).format("YYYY-MM-DD"));
      }}
    />;
};

export default VisitCalendar;
