import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';

import Header from 'components/shared/moleculs/Header';
import Breadcrumbs from 'components/shared/atoms/Breadcrumbs';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import { SHOW_SCHEDULE } from 'config/routes';
import { Router } from 'routes';
import { useCreateLesson, useUpdateLesson } from 'hooks/action/lessons';
import LessonForm from "../components/LessonForm";
import {useSpecialist} from "../../../../hooks/state/employee";
import {useGroups} from "../../../../hooks/state/groups";
import Loader from "../../../shared/atoms/Loader";

const EditLessonPage = ( ) => {
  // const lessonId = id || null;
  // const { lessons: data } = lessonId ? useLesson({lessonId}) : null;
  const {specialist, isSpecialistLoading} = useSpecialist();
  const specialistId = specialist.id;
  const {data: groups, isGroupsLoading} = useGroups();
  const lessonId = null;
  const data = null;

  const breadcrumbs = [
    {
      name: 'Назад к расписанию',
      url: SHOW_SCHEDULE.name,
    },
  ];

  const onSubmit = () => {
    Router.pushRoute(SHOW_SCHEDULE.name, )
  }

  const [action] = data ? useUpdateLesson({ onSubmit, lessonId, specialistId }) : useCreateLesson({ onSubmit, specialistId });


  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="d-flex flex-row align-items-baseline">
            <Breadcrumbs links={breadcrumbs} />
          </div>
          {(!isGroupsLoading && !isSpecialistLoading) ?
              <LessonForm lesson={data} submit={action} specialistId={specialistId} groups={groups} /> : <Loader />}
        </MainContent>
      </MainWrapper>
    </>
  )
}

export default withAuthSecurity(withRoutesRules(EditLessonPage));