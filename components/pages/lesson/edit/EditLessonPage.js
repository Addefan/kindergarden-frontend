import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';

import Header from 'components/shared/moleculs/Header';
import Breadcrumbs from 'components/shared/atoms/Breadcrumbs';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import { SHOW_LESSON, SHOW_SCHEDULE } from 'config/routes';
import { Router } from 'routes';
import { useCreateLesson, useUpdateLesson } from 'hooks/action/lessons';
import LessonForm from "../components/LessonForm";
import {useGroups} from "../../../../hooks/state/groups";
import {useLesson} from "../../../../hooks/state/lessons";
import {useChildren} from "../../../../hooks/state/child"
import Loader from "../../../shared/atoms/Loader";

const EditLessonPage = ({ query }) => {
  const { id } = query;
  const { lesson, isLoading } = useLesson({ id });
  const { data: groups, isLoading: isGroupsLoading } = useGroups();
  const { children: childrenList, isLoading: isChildrenLoading } = useChildren();

  const breadcrumbs = +id !== 0 ?
    [{
      name: 'Назад к занятию',
      url: SHOW_LESSON.name,
      params: {id},
    },] : [{
      name: 'Назад к расписанию',
      url: SHOW_SCHEDULE.name,
      },];

  const onSubmit = () => {
    Router.pushRoute(SHOW_SCHEDULE.name)
  }

  const [action] = +id !== 0 ? useUpdateLesson({ onSubmit, id }) : useCreateLesson({ onSubmit });


  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="d-flex flex-row align-items-baseline">
            <Breadcrumbs links={breadcrumbs} />
          </div>
          {(!isGroupsLoading && !isLoading && !isChildrenLoading) ?
              <LessonForm lesson={+id !== 0 ? lesson : null} submit={action} groups={groups} childrenList={childrenList} /> : <Loader />}
        </MainContent>
      </MainWrapper>
    </>
  )
}

export default withAuthSecurity(withRoutesRules(EditLessonPage));