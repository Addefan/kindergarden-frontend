import React, {useEffect, useState} from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';

import Header from 'components/shared/moleculs/Header';
import Breadcrumbs from 'components/shared/atoms/Breadcrumbs';

import Loader from 'components/shared/atoms/Loader';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import {SHOW_SCHEDULE} from 'config/routes';
import {useLesson} from "../../../hooks/state/lessons";
import {useHomework} from "../../../hooks/state/homework";
import Lesson from "./components/Lesson";
import {apiUrl} from "../../../hooks/utils";


const LessonPage = ({ query }) => {
  const { id } = query;
  const { lesson, isLoading: isLessonLoading, } = useLesson({ id });
  const { homework, isLoading: isHomeworkLoading, } = useHomework();
  const [ homeworkList, setHomeworkList ] = useState([]);
  const role = localStorage.getItem("role");

  const breadcrumbs = [
    {
      name: 'Назад к расписанию',
      url: SHOW_SCHEDULE.name,
    },
  ];

  useEffect(() => {
    setHomeworkList(homework.find((h) => h.lesson.id === id))
  }, [homework, id])

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="container-fluid">
            <Breadcrumbs links={breadcrumbs} />
            {(!isLessonLoading && !isHomeworkLoading) ?
                <Lesson lesson={lesson} homework={homework} role={role} /> : <Loader />}
          </div>
        </MainContent>
      </MainWrapper>
    </>
  )
}

export default withAuthSecurity(LessonPage);