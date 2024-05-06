import Breadcrumbs from "@/components/shared/breadcrumbs/Breadcrumbs.jsx";

import { SHOW_SCHEDULE } from "@/router/index.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import LessonForm from "@/components/edit_lesson/LessonForm.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getEducationalAreasApi, getLessonApi } from "@/api/state/lessons.js";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getGroupsApi } from "@/api/state/groups.js";
import { getChildrenApi } from "@/api/state/child.js";
import { useCreateLesson, useUpdateLesson } from "@/hooks/lessons.js";

const EditLesson = ({ query }) => {
  const { id } = query;
  const navigate = useNavigate();
  const [lesson, setLesson] = useState({});
  const [groups, setGroups] = useState([]);
  const [childrenList, setChildrenList] = useState([]);
  const [educationalAreas, setEducationalAreas] = useState([]);

  const [fetchLesson, isLoading] = useLoaderAndErrors(getLessonApi);
  const [fetchGroups, isGroupsLoading] = useLoaderAndErrors(getGroupsApi);
  const [fetchChildren, isChildrenLoading] = useLoaderAndErrors(getChildrenApi);
  const [fetchEducationalAreas, isAreasLoading] = useLoaderAndErrors(getEducationalAreasApi);

  useEffect(() => {
    (async () => {
      const data = await Promise.all([fetchLesson({ id }),
      fetchGroups(), fetchChildren(), fetchEducationalAreas()]);
      setLesson(data[0]);
      setGroups(data[1]);
      setChildrenList(data[2]);
      setEducationalAreas(data[3]);
    })()
  }, []);

  const breadcrumbs =
    +id !== 0
      ? [
          {
            name: "Назад к занятию",
            // url: SHOW_LESSON.name,
            url: "http://localhost",
            params: { id },
          },
        ]
      : [
          {
            name: "Назад к расписанию",
            url: SHOW_SCHEDULE.path,
          },
        ];

  const onSubmit = () => {
    navigate(SHOW_SCHEDULE.path);
  };

  const [action, isLessonLoading, errors] =
    +id !== 0 ? useUpdateLesson({onSubmit, id}) : useCreateLesson({ onSubmit });
  return (
    <>
          <div className="d-flex flex-row align-items-baseline">
            <Breadcrumbs links={breadcrumbs} />
          </div>
          {!isGroupsLoading && !isLoading && !isChildrenLoading && !isAreasLoading ? (
            <LessonForm
              lesson={+id !== 0 ? lesson : null}
              submit={action}
              isLessonLoading={isLessonLoading}
              errors={errors}
              groups={groups}
              childrenList={childrenList}
              educationalAreas={educationalAreas}
            />
          ) : (
            <Loader />
          )}
    </>
  );
};

export default EditLesson;
