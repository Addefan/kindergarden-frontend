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
  const { id } = query;
  const { homework, isLoading: isHomeworkLoading, } = useHomework();
  const [ homeworkList, setHomeworkList ] = useState([]);
  console.log(isHomeworkLoading, homework);

  const breadcrumbs = [
    {
      name: 'Назад к занятию',
      url: SHOW_LESSON.name,
      params: { id },
    },
  ];

  useEffect(() => {
    setHomeworkList([homework.find((h) => h.lesson.id === id)]);
  }, [homework, id])

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="d-flex flex-row align-items-baseline">
            <Breadcrumbs links={breadcrumbs} />
          </div>
          {!isHomeworkLoading ?
              <HomeworkForm homework={homework} lessonId={id} /> : <Loader />}
        </MainContent>
      </MainWrapper>
    </>
  )
}

export default withAuthSecurity(withRoutesRules(EditHomeworkPage));