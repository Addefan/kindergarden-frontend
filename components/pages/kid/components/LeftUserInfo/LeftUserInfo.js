import React from 'react';
import { BlockTitle, LeftColumn, Title, TitleInfo } from './styled';
import VisitGardenChart from '../dashboard/VisitGardenChart';

const LeftUserInfo = () => (
  <>
    <LeftColumn>
      <Title> Информация о ребенке </Title>
      <BlockTitle> Реквизиты свидетельства о рождении ребенка: </BlockTitle>
      <p> <TitleInfo> Серия: </TitleInfo> III-КБ  </p>
      <p> <TitleInfo> Номер: </TitleInfo> 858935 </p>
      <p> <TitleInfo> Дата выдачи: </TitleInfo> 26.07.2017  </p>
      <p> <TitleInfo> Кем выдано: </TitleInfo> Управление ЗАГС Исполнительного комитета муниципального образования г.Казани РТ </p>

      <BlockTitle> Адрес места жительства: </BlockTitle>
      <p> <TitleInfo> Адрес регистрации по месту жительства: </TitleInfo> РТ, г.Казань, ул.Чуйкова, д.45, кв.76  </p>
      <p> <TitleInfo> Адрес места фактического проживания: </TitleInfo> РТ, г.Казань, ул.Чуйкова, д.45, кв.76  </p>

      <Title> Информация о родителях </Title>

      <p> <TitleInfo> Ф.И.О. матери (законного представителя) </TitleInfo> Петрова Анна Николаевна </p>
      <p> <TitleInfo> Место работы </TitleInfo>   ОАО «Гарант» </p>
      <p> <TitleInfo> Должность  </TitleInfo>   менеджер </p>
      <p> <TitleInfo> Контактный телефон: </TitleInfo> 89045666447 </p>
      <p> <TitleInfo> Эл. почта </TitleInfo>    PEtrova1987@mail.ru </p>
      <BlockTitle> Реквизиты документа (паспорт) </BlockTitle>
      <p> <TitleInfo> Номер: </TitleInfo> 896478  <TitleInfo> Серия: </TitleInfo> 9206 </p>
      <p> <TitleInfo> Дата выдачи: </TitleInfo> 30.07.2011 </p>
      <p> <TitleInfo> Кем выдан: </TitleInfo>  отделением УФМС России по РТ в Мамадышском районе </p>
      <p> <TitleInfo> Код подразделения: </TitleInfo> 160-059 </p>
      <br/>
      <p> <TitleInfo> Ф.И.О. отца (законного представителя </TitleInfo> Петров Андрей Иванович </p>
      <p> <TitleInfo> Место работы </TitleInfo>   ОАО «Гарант» </p>
      <p> <TitleInfo> Должность  </TitleInfo>   менеджер </p>
      <p> <TitleInfo> Контактный телефон: </TitleInfo> 89045666447 </p>
      <p> <TitleInfo> Эл. почта </TitleInfo>    PEtrova1987@mail.ru </p>
      <BlockTitle> Реквизиты документа (паспорт) </BlockTitle>
      <p> <TitleInfo> Номер: </TitleInfo> 896478  <TitleInfo> Серия: </TitleInfo> 9206 </p>
      <p> <TitleInfo> Дата выдачи: </TitleInfo> 30.07.2011 </p>
      <p> <TitleInfo> Кем выдан: </TitleInfo>  отделением УФМС России по РТ в Мамадышском районе </p>
      <p> <TitleInfo> Код подразделения: </TitleInfo> 160-059 </p>
      <br />

      <Title> Заявление на поступление: </Title>
      <p> <TitleInfo> Статус: </TitleInfo>  на рассмотрении </p>
      <p> <TitleInfo> Дата подачи: </TitleInfo>  01.09.2021г. </p>
      <p> <TitleInfo> Желаемая дата приема на обучение: </TitleInfo>  01.09.2021г. </p>

      <Title> Анализ посещаемости </Title>
      <VisitGardenChart ttile="Табель посещаемости Десткого сада" data={[{x: "Посетеил", value: 34}, {x: "Пропущено", value: 5}]}/>
      <VisitGardenChart ttile="Табель посещаемости индивидуальных занятий" data={[{x: "Посетеил", value: 34}, {x: "Пропущено", value: 15}]}/>
      <VisitGardenChart ttile="Табель посещаемости платных услуг" data={[{x: "Посетеил", value: 34}, {x: "Пропущено", value: 1}]}/>
      <Title> Акеты и поросы для родителей </Title>
      Здесь буду отображаться доступные для родителя анкеты и опросы
      <Title> Список исследований </Title>
      <p> <TitleInfo> 1. Название исследования 1 </TitleInfo> </p>
      <p> <TitleInfo> 2. Название исследования 2 </TitleInfo> </p>
    </LeftColumn>
  </>
)

export default LeftUserInfo;