import Breadcrumbs from "@/components/shared/breadcrumbs/Breadcrumbs.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { SHOW_SCHEDULE } from "@/router/index.jsx";
import LessonComponent from "@/components/lesson/LessonComponent.jsx";
import OODForm from "@/components/lesson/OODForm.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getLessonApi, getOODApi } from "@/api/state/lessons.js";
import { useContext, useEffect, useState } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import { getHomeworksApi } from "@/api/state/homework.js";

const Lesson = ({ query }) => {
  const { id } = query;
  const [lesson, setLesson] = useState({});
  const [homeworks, setHomeworks] = useState([]);
  const [OOD, setOOD] = useState([]);

  const [fetchLesson, isLessonLoading] = useLoaderAndErrors(getLessonApi);
  const [fetchHomeworks, isHomeworkLoading] = useLoaderAndErrors(getHomeworksApi);
  const [fetchOOD, isAreasLoading] = useLoaderAndErrors(getOODApi);

  const { role } = useContext(AuthContext);

  const breadcrumbs = [
    {
      name: "Назад к расписанию",
      url: SHOW_SCHEDULE.path,
    },
  ];

  useEffect(() => {
    (async () => {
      const data = await Promise.all([fetchLesson({ id }), fetchHomeworks(), fetchOOD({ lessonId: id })]);

      setLesson(data[0]);
      setHomeworks(data[1]);
      setOOD(data[2]);
    })();
  }, []);

  return (
    <div className="container-fluid">
      <Breadcrumbs links={breadcrumbs} />
      {isLessonLoading || isHomeworkLoading || isAreasLoading ?
        <Loader /> :
        <>
          <LessonComponent lesson={lesson} homework={homeworks} role={role} OOD={OOD} />
          {role !== "parent" && <OODForm lessonId={id} />}
        </>
      }
    </div>
  );
};

export default Lesson;
