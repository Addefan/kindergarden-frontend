import React from 'react';
import {  LeftColumn, Title, TitleInfo } from './styled';
import VisitGardenChart from '../dashboard/VisitGardenChart';
import Application from './application';
import Parent from './parent';

const LeftUserInfo = ({ child }) => {
  const { application, attended, notAttended, individualAttended, individualNotAttended, parent } = child;

  return (
    <>
      <LeftColumn>
        {parent && <Title> Информация о родителях </Title>}
        {parent && parent?.map(user => <Parent parent={user} />)}

        {application.length !== 0 && <Application application={application[0]} />}

        <Title> Анализ посещаемости </Title>

        {(!!attended || !!notAttended) ?
          <VisitGardenChart title="Табель посещаемости Десткого сада" data={[{category: "Посетеил", value: attended}, {category: "Пропущено", value: notAttended}]}/> :
          "У нас нет данных"
        }
        {(!!individualNotAttended || !!individualNotAttended) &&
          <VisitGardenChart title="Табель посещаемости индивидуальных занятий" data={[{category: "Посетеил", value: individualAttended}, {category: "Пропущено", value: individualNotAttended}]}/>
        }
        <Title> Акеты и опросы для родителей </Title>
        Здесь буду отображаться доступные для родителя анкеты и опросы
        <Title> Список исследований </Title>
        <p> <TitleInfo> 1. Название исследования 1 </TitleInfo> </p>
        <p> <TitleInfo> 2. Название исследования 2 </TitleInfo> </p>
      </LeftColumn>
    </>
  )
}

export default LeftUserInfo;