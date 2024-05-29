import Breadcrumbs from "@/components/shared/breadcrumbs/Breadcrumbs.jsx";
import { SHOW_LESSON } from "@/router/index.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import HomeworkForm from "@/components/edit_lesson_homework/HomeworkForm.jsx";
import { generatePath, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getHomeworkApi } from "@/api/state/homework.js";
import { useCreateHomework, useUpdateHomework } from "@/hooks/homework.js";

const EditLessonHomework = ({ query }) => {
  const { id, lessonId } = query;
  const navigate = useNavigate();

  const [homework, setHomework] = useState({});
  const [fetchHomework, isHomeworkLoading] = useLoaderAndErrors(getHomeworkApi);

  useEffect(() => {
    (async () => {
      const data = await fetchHomework({ id });
      setHomework(data);
    })();
  }, []);

  const breadcrumbs = [
    {
      name: "Назад к занятию",
      url: SHOW_LESSON.path,
      params: { id: lessonId },
    },
  ];

  const onSubmit = () => {
    navigate(generatePath(SHOW_LESSON.path, {id: lessonId}));
  };

  const [submit] =
    +id !== 0 ? useUpdateHomework({ onSubmit, id, lessonId }) : useCreateHomework({ onSubmit, lessonId });

  return (
    <>
      <div className="d-flex flex-row align-items-baseline">
        <Breadcrumbs links={breadcrumbs} />
      </div>
      {!isHomeworkLoading ? <HomeworkForm submit={submit} homework={homework} lessonId={id} /> : <Loader />}
    </>
  );
};

export default EditLessonHomework;
