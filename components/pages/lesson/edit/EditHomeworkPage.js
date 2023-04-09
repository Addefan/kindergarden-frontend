import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';

import Header from 'components/shared/moleculs/Header';
import Breadcrumbs from 'components/shared/atoms/Breadcrumbs';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import {SHOW_LESSON} from 'config/routes';
import HomeworkForm from "../components/HomeworkForm";
import Loader from "../../../shared/atoms/Loader";
import {useHomework} from "../../../../hooks/state/homework";
import {Router} from "../../../../routes";
import {useCreateHomework, useUpdateHomework} from "../../../../hooks/action/homework";

const EditHomeworkPage = ({ query }) => {
  const { id, lessonId } = query;
  const { homework, isLoading: isHomeworkLoading, } = useHomework({id});

  const breadcrumbs = [
    {
      name: 'Назад к занятию',
      url: SHOW_LESSON.name,
      params: { id: lessonId },
    },
  ];

    const onSubmit = () => {
        Router.pushRoute(SHOW_LESSON.name, { id: lessonId })
      }

    const [submit] = +id !== 0 ? useUpdateHomework({ onSubmit, id, lessonId }) : useCreateHomework({ onSubmit, lessonId});

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="d-flex flex-row align-items-baseline">
            <Breadcrumbs links={breadcrumbs} />
          </div>
          {!isHomeworkLoading ?
              <HomeworkForm submit={submit} homework={homework} lessonId={id} /> : <Loader />}
        </MainContent>
      </MainWrapper>
    </>
  )
}

export default withAuthSecurity(withRoutesRules(EditHomeworkPage));