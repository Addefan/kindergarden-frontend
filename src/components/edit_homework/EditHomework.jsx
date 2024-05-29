import { useEffect, useState } from "react";
import { Input } from "@bootstrap-styled/v4";
import { createSearchParams, useNavigate, useSearchParams } from "react-router-dom";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getGroupsApi } from "@/api/state/groups.js";
import { getTaskApi } from "@/api/state/homework.js";
import { GROUPS, SHOW_HOMEWORK } from "@/router/index.jsx";
import Breadcrumbs from "@/components/shared/breadcrumbs/Breadcrumbs.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { createTaskApi, updateTaskApi } from "@/api/action/homework.js";
import TaskForm from "@/components/edit_homework/task_form/TaskForm.jsx";

const EditHomework = () => {
  const navigate = useNavigate();
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const group = searchParams.get("group");
  const date = searchParams.get("date");

  const [groups, setGroups] = useState([]);
  const [getGroups, isGroupsLoading] = useLoaderAndErrors(getGroupsApi);
  useEffect(() => {
    (async () => {
      const data = await getGroups();
      setGroups(data);
    })();
  }, []);

  const [tasks, setTasks] = useState([]);
  const [getTask, isTaskLoading] = useLoaderAndErrors(getTaskApi);
  useEffect(() => {
    (async () => {
      const data = await getTask({ group, date });
      setTasks(data);
    })();
  }, [group, date]);

  const breadcrumbs = [
    {
      name: "Назад к списку группы",
      url: GROUPS.path,
      query: { group },
    },
  ];

  const onSubmit = () => {
    navigate({ pathname: SHOW_HOMEWORK.path, search: `?${createSearchParams({ group, date })}` });
  };

  const [action,, errors] =
    tasks?.length > 0
      ? useLoaderAndErrors(updateTaskApi)
      : useLoaderAndErrors(createTaskApi);

  useEffect(() => {
    setSelectedGroup(groups.find((item) => item.id === +group));
  }, [group, groups]);

  return (
    <>
      <div className="d-flex flex-row align-items-baseline">
        <Breadcrumbs links={breadcrumbs} />
        <div style={{ maxWidth: "35rem" }} className="input-group me-2" role="group" aria-label="First group">
          <label className="input-group-text btn-group-header" htmlFor="group">
            Группа {selectedGroup?.name} - домашнее задание за
          </label>
          <Input defaultValue={date} type="date" />
        </div>
      </div>
      {isGroupsLoading || isTaskLoading ?
        <Loader /> :
        <TaskForm
          task={tasks[0]}
          submit={async (taskData) => {
            await action({ group, date, id: tasks[0]?.id, taskData });
            if (!errors) {
              onSubmit();
            }
          }}
        />
      }
    </>
  );
};

export default EditHomework;
