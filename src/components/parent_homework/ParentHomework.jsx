import isEmpty from "lodash/isEmpty.js";
import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { PARENTS_KIDS } from "@/router/index.jsx";
import Breadcrumbs from "@/components/shared/breadcrumbs/Breadcrumbs.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getTaskByIdApi } from "@/api/state/homework.js";
import CreateMarkTask from "@/components/parent_homework/CreateMarkTask.jsx";

const ParentHomework = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const childId = searchParams.get("childId");

  const [refetchTask, setRefetchTask] = useState(false);
  const [task, setTask] = useState({});
  const [getTaskById, isTaskLoading] = useLoaderAndErrors(getTaskByIdApi);
  useEffect(() => {
    (async () => {
      const data = await getTaskById({ id });
      setTask(data);
    })();
  }, [id, refetchTask]);

  const breadcrumbs = [
    {
      name: "Назад",
      url: PARENTS_KIDS.path,
    },
  ];

  return (
    <>
      <div className="d-flex flex-row align-items-baseline">
        <Breadcrumbs links={breadcrumbs} />
      </div>
      {isTaskLoading && <Loader />}
      {!isTaskLoading && !isEmpty(task) && (
        <CreateMarkTask setRefetchTask={setRefetchTask} task={task} childId={childId} />
      )}
    </>
  );
};

export default ParentHomework;
