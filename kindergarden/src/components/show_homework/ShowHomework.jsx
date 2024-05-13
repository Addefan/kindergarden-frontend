import { useEffect, useState } from "react";
import { Input } from "@bootstrap-styled/v4";
import { getTaskApi } from "@/api/state/homework.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { useSearchParams } from "react-router-dom";
import { getGroupsApi } from "@/api/state/groups.js";
import { GROUPS } from "@/router/index.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import Breadcrumbs from "@/components/shared/breadcrumbs/Breadcrumbs.jsx";
import Task from "@/components/show_homework/task/Task.jsx";
import EmptyTask from "@/components/show_homework/empty_task/EmptyTask.jsx";

const ShowHomework = () => {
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

  const [selectedGroup, setSelectedGroup] = useState(null);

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

  const onCalendarChange = (newDate) => {
    setSearchParams({ group, date: newDate });
  };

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
          <Input
            min={selectedGroup?.created_at}
            max={selectedGroup?.graduated_at}
            onChange={(event) => onCalendarChange(event.target.value)}
            defaultValue={date}
            type="date"
          />
        </div>
      </div>
      {(isGroupsLoading || isTaskLoading) && <Loader />}
      {!!tasks.length &&
        !isTaskLoading &&
        tasks.map((item) => (
          <Task key={item.id} searchParams={searchParams} task={item} selectedGroup={selectedGroup} />
        ))}
      {selectedGroup && !isTaskLoading && !tasks.length && <EmptyTask searchParams={searchParams} />}
    </>
  );
};

export default ShowHomework;
