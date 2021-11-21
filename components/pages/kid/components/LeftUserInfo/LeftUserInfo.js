import React from 'react';
import { BlockTitle, LeftColumn, Title, TitleInfo } from './styled';
import VisitGardenChart from '../dashboard/VisitGardenChart';

const LeftUserInfo = () => (
  <>
    <LeftColumn>
      <Title> Информация о родителях </Title>

      <p> <TitleInfo> Ф.И.О. матери (законного представителя) </TitleInfo> Петрова Анна Николаевна </p>
      <p> <TitleInfo> Место работы </TitleInfo>   ОАО «Гарант» </p>
      <p> <TitleInfo> Должность  </TitleInfo>   менеджер </p>
      <p> <TitleInfo> Контактный телефон: </TitleInfo> 89045666447 </p>
      <p> <TitleInfo> Эл. почта </TitleInfo>    PEtrova1987@mail.ru </p>
      <br/>
      <p> <TitleInfo> Ф.И.О. отца (законного представителя </TitleInfo> Петров Андрей Иванович </p>
      <p> <TitleInfo> Место работы </TitleInfo>   ОАО «Гарант» </p>
      <p> <TitleInfo> Должность  </TitleInfo>   менеджер </p>
      <p> <TitleInfo> Контактный телефон: </TitleInfo> 89045666447 </p>
      <p> <TitleInfo> Эл. почта </TitleInfo>    PEtrova1987@mail.ru </p>

      <Title> Заявление на поступление: </Title>
      <p> <TitleInfo> Статус: </TitleInfo>  на рассмотрении </p>
      <p> <TitleInfo> Дата подачи: </TitleInfo>  01.09.2021г. </p>
      <p> <TitleInfo> Желаемая дата приема на обучение: </TitleInfo>  01.09.2021г. </p>

      <Title> Анализ посещаемости </Title>
      <VisitGardenChart title="Табель посещаемости Десткого сада" data={[{category: "Посетеил", value: 34}, {category: "Пропущено", value: 5}]}/>
      <VisitGardenChart title="Табель посещаемости индивидуальных занятий" data={[{category: "Посетеил", value: 34}, {category: "Пропущено", value: 15}]}/>
      <VisitGardenChart title="Табель посещаемости платных услуг" data={[{category: "Посетеил", value: 34}, {category: "Пропущено", value: 1}]}/>
      <Title> Акеты и опросы для родителей </Title>
      Здесь буду отображаться доступные для родителя анкеты и опросы
      <Title> Список исследований </Title>
      <p> <TitleInfo> 1. Название исследования 1 </TitleInfo> </p>
      <p> <TitleInfo> 2. Название исследования 2 </TitleInfo> </p>
    </LeftColumn>
  </>
)

export default LeftUserInfo;