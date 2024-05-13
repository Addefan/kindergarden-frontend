import moment from "moment/moment";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useLoaderAndErrors } from "@/hooks/api.js";
import Breadcrumbs from "@/components/shared/breadcrumbs/Breadcrumbs.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import EmptyTask from "@/components/show_course_homework/empty_task/EmptyTask.jsx";
import Task from "@/components/show_course_homework/task/Task.jsx";
import { getCourseEventsByCourseIdApi, getCoursesApi, getCourseTaskApi } from "@/api/state/courses.js";
import { COURSES } from "@/router/index.jsx";

const ShowCourseHomework = () => {
  const [searchParams] = useSearchParams();
  const course = searchParams.get("course");
  const event = searchParams.get("event");
  const date = searchParams.get("date");

  const [courses, setCourses] = useState([]);
  const [getCourses] = useLoaderAndErrors(getCoursesApi);
  useEffect(() => {
    (async () => {
      const response = await getCourses();
      setCourses(response);
    })();
  }, []);

  const [events, setEvents] = useState([]);
  const [getCourseEventsByCourseId, isCourseEventsByCourseIdLoading] = useLoaderAndErrors(getCourseEventsByCourseIdApi);
  useEffect(() => {
    (async () => {
      const response = await getCourseEventsByCourseId(course);
      setEvents(response);
    })();
  }, []);

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [tasks, setTasks] = useState([]);
  const [getCourseTask, isTaskLoading] = useLoaderAndErrors(getCourseTaskApi);
  useEffect(() => {
    (async () => {
      const response = await getCourseTask({ event });
      setTasks(response);
    })();
  }, [event]);

  const breadcrumbs = [
    {
      name: "Назад к списку курсов",
      url: COURSES.path,
    },
  ];

  useEffect(() => {
    setSelectedEvent(events.find((item) => item.id === +event));
    setSelectedCourse(courses.find((item) => item.id === +course));
  }, [events, event, courses, course]);

  return (
    <>
      <div className="d-flex flex-row align-items-baseline">
        <Breadcrumbs links={breadcrumbs} />
        {selectedCourse && (
          <div style={{ maxWidth: "35rem" }} className="input-group me-2" role="group" aria-label="First group">
            <label className="input-group-text btn-group-header" htmlFor="group">
              Занятие курса &quot; {selectedCourse?.title} &quot; - домашнее задание за
              {moment(date).format("DD.MM.YYYY")}
            </label>
          </div>
        )}
      </div>
      {(isCourseEventsByCourseIdLoading || isTaskLoading) && <Loader />}
      {!!tasks.length &&
        !isTaskLoading &&
        tasks.map((item) => (
          <Task key={item.id} task={item} selectedEvent={selectedEvent} attenders={selectedCourse?.attenders} />
        ))}
      {selectedEvent && !isTaskLoading && !tasks.length && <EmptyTask />}
    </>
  );
};

export default ShowCourseHomework;
