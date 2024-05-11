import { useEffect, useState } from "react";
import moment from "moment/moment";
import { COURSES, SHOW_COURSE_HOMEWORK } from "@/router/index.jsx";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getCoursesApi, getCourseTaskApi } from "@/api/state/courses.js";
import Breadcrumbs from "@/components/shared/breadcrumbs/Breadcrumbs.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { createCourseTaskApi, updateCourseTaskApi } from "@/api/action/homework.js";
import TaskForm from "@/components/edit_homework/task_form/TaskForm.jsx";

const EditCourseHomework = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const course = searchParams.get("course");
  const date = searchParams.get("date");
  const event = searchParams.get("event");

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [courses, setCourses] = useState([]);
  const [getCourses, isCoursesLoading] = useLoaderAndErrors(getCoursesApi);
  useEffect(() => {
    (async () => {
      const response = await getCourses();
      setCourses(response);
    })();
  }, []);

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

  const onSubmit = () => {
    navigate({ pathname: SHOW_COURSE_HOMEWORK.path, search: searchParams.toString() });
  };

  const [action, , actionErrors] =
    tasks?.length > 0 ? useLoaderAndErrors(updateCourseTaskApi) : useLoaderAndErrors(createCourseTaskApi);

  useEffect(() => {
    setSelectedCourse(courses.find((item) => item.id === +course));
  }, [courses, course]);

  return (
    <>
      <div className="d-flex flex-row align-items-baseline">
        <Breadcrumbs links={breadcrumbs} />
        <div style={{ maxWidth: "35rem" }} className="input-group me-2" role="group" aria-label="First group">
          <label className="input-group-text btn-group-header" htmlFor="group">
            Курс {selectedCourse?.title} - домашнее задание за {moment(date).format("DD.MM.YYYY")}
          </label>
        </div>
      </div>
      {!isCoursesLoading && !isTaskLoading ? (
        <TaskForm
          task={tasks[0]}
          submit={async (taskData) => {
            await action({ course, date, id: tasks[0]?.id, course_event: event, taskData });
            if (!actionErrors) {
              onSubmit();
            }
          }}
        />
      ) : (
        <Loader />
      )}
    </>
  );
};

export default EditCourseHomework;
