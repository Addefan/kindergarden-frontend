import React, { useState } from "react";
import isEmpty from "lodash/isEmpty";
import withAuthSecurity from "hocs/withAuthSecurity";

import Header from "components/shared/moleculs/Header";
import Breadcrumbs from "components/shared/atoms/Breadcrumbs";

import Loader from "components/shared/atoms/Loader";
import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";
import { MainContent } from "components/pages/kid/components/LeftUserInfo/styled";
import { PARENTS_KIDS } from "config/routes";
import { useTaskById } from "hooks/state/homework";
import CreateMarkTask from "./CreateMarkTask";

const ParentsHomeworkPage = ({ query }) => {
  const { id, childId } = query;
  const [refetchTask, setRefetchTask] = useState(false);
  const { isLoading: isTaskLoading, task } = useTaskById({ id, refetchTask });

  const breadcrumbs = [
    {
      name: "Назад",
      url: PARENTS_KIDS.name,
    },
  ];

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="d-flex flex-row align-items-baseline">
            <Breadcrumbs links={breadcrumbs} />
          </div>
          {isTaskLoading && <Loader />}
          {!isTaskLoading && !isEmpty(task) && (
            <CreateMarkTask setRefetchTask={setRefetchTask} task={task} childId={childId} />
          )}
        </MainContent>
      </MainWrapper>
    </>
  );
};

export default withAuthSecurity(ParentsHomeworkPage);
