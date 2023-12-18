import React, { useEffect, useState } from "react";
import withAuthSecurity from "hocs/withAuthSecurity";
import withRoutesRules from "hocs/withRoutesRules";

import Loader from "components/shared/atoms/Loader";
import Header from "components/shared/moleculs/Header";
import Breadcrumbs from "components/shared/atoms/Breadcrumbs";

import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";
import { MainContent } from "components/pages/kid/components/LeftUserInfo/styled";
import { SHOW_HOMEWORK, GROUPS } from "config/routes";
import { Router } from "routes";
import { useGroups } from "hooks/state/groups";
import { useTask } from "hooks/state/homework";
import { useCreateTask, useUpdateTask } from "hooks/action/homework";
import { Input } from "@bootstrap-styled/v4";
import TaskForm from "../components/TaskForm";

const EditHomework = ({ query }) => {
  const [selectedGroup, setSelectedGroup] = useState(null);
  const { group, date } = query;
  const { data: groups, isLoading } = useGroups();
  const { isLoading: isTaskLoading, tasks } = useTask({ group, date });

  const breadcrumbs = [
    {
      name: "Назад к списку группы",
      url: GROUPS.name,
      params: { group },
    },
  ];

  const onSubmit = () => {
    Router.pushRoute(SHOW_HOMEWORK.name, { group, date });
  };

  const [action] =
    tasks?.length > 0
      ? useUpdateTask({ onSubmit, group, date, id: tasks[0]?.id })
      : useCreateTask({ onSubmit, group, date });

  useEffect(() => {
    setSelectedGroup(groups.find((item) => item.id === +group));
  }, [group, groups]);

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="d-flex flex-row align-items-baseline">
            <Breadcrumbs links={breadcrumbs} />
            <div style={{ maxWidth: "35rem" }} className="input-group me-2" role="group" aria-label="First group">
              {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
              <label className="input-group-text btn-group-header" htmlFor="group">
                Группа {selectedGroup?.name} - домашнее задание за
              </label>
              <Input defaultValue={date} type="date" />
            </div>
          </div>
          {!isLoading && !isTaskLoading ? <TaskForm task={tasks[0]} submit={action} /> : <Loader />}
        </MainContent>
      </MainWrapper>
    </>
  );
};

export default withAuthSecurity(withRoutesRules(EditHomework));
