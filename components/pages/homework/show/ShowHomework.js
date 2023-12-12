import React, { useEffect, useState } from "react";
import withAuthSecurity from "hocs/withAuthSecurity";
import withRoutesRules from "hocs/withRoutesRules";

import Header from "components/shared/moleculs/Header";
import Breadcrumbs from "components/shared/atoms/Breadcrumbs";

import Loader from "components/shared/atoms/Loader";
import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";
import { MainContent } from "components/pages/kid/components/LeftUserInfo/styled";
import { GROUPS, SHOW_HOMEWORK } from "config/routes";
import { useGroups } from "hooks/state/groups";
import { useTask } from "hooks/state/homework";
import { Input } from "@bootstrap-styled/v4";
import { Router } from "routes";

import Task from "../components/Task";
import EmptyTaskPage from "../components/EmptyTaskPage";

const ShowHomework = ({ query }) => {
  const { group, date } = query;
  const { data: groups, isLoading } = useGroups();
  const [selectedGroup, setSelectedGroup] = useState(null);
  const { isLoading: isTaskLoading, tasks } = useTask({ group, date });

  const breadcrumbs = [
    {
      name: "Назад к списку группы",
      url: GROUPS.name,
      params: { group },
    },
  ];

  const onCalendarChange = (newDate) => {
    Router.pushRoute(SHOW_HOMEWORK.name, { ...query, date: newDate });
  };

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
              <Input
                min={selectedGroup?.created_at}
                max={selectedGroup?.graduated_at}
                onChange={(event) => onCalendarChange(event.target.value)}
                defaultValue={date}
                type="date"
              />
            </div>
          </div>
          {(isLoading || isTaskLoading) && <Loader />}
          {!!tasks.length &&
            !isTaskLoading &&
            tasks.map((item) => <Task query={query} task={item} selectedGroup={selectedGroup} />)}
          {selectedGroup && !isTaskLoading && !tasks.length && <EmptyTaskPage query={query} />}
        </MainContent>
      </MainWrapper>
    </>
  );
};

export default withAuthSecurity(withRoutesRules(ShowHomework));
