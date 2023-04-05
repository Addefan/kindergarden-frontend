import React, {useEffect, useState} from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';

import Header from 'components/shared/moleculs/Header';
import Breadcrumbs from 'components/shared/atoms/Breadcrumbs';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import { SHOW_LESSON } from 'config/routes';
import { Router } from 'routes';
import HomeworkForm from "../components/HomeworkForm";
import Loader from "../../../shared/atoms/Loader";
import {useCreateHomework, useUpdateHomework} from "../../../../hooks/action/homework";
import {useHomework} from "../../../../hooks/state/homework";

const EditHomeworkPage = ({ query }) => {
  const { lessonId } = query;
  const { homework, isHomeworkLoading, } = useHomework();
  const [ homeworkList, setHomeworkList ] = useState([]);

  const breadcrumbs = [
    {
      name: 'Назад к занятию',
      url: SHOW_LESSON.name,
      params: { lessonId },
    },
  ];

  const onSubmit = () => {
    Router.pushRoute(SHOW_LESSON.name, { lessonId })
  }

  const [action] = homeworkList ? useUpdateHomework({ onSubmit, lessonId }) : useCreateHomework({ onSubmit, lessonId});

  useEffect(() => {
    setHomeworkList(homework.find((h) => h.lesson === lessonId))
  }, [homework, lessonId])

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="d-flex flex-row align-items-baseline">
            <Breadcrumbs links={breadcrumbs} />
          </div>
          {!isHomeworkLoading ?
              <HomeworkForm homework={homeworkList} submit={action} lessonId={lessonId} /> : <Loader />}
        </MainContent>
      </MainWrapper>
    </>
  )
}

export default withAuthSecurity(withRoutesRules(EditHomeworkPage));