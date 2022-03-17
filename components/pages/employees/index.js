import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';

import Header from 'components/shared/moleculs/Header';
import UserInfoCard from 'components/shared/moleculs/UserInfoCard';
import AsideColumn from 'components/shared/moleculs/AsideColumn';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from '../kid/components/LeftUserInfo/styled';
import EmployeesInfo from './components/EmployeesInfo';

export const EmployeeInfo = [
  {
    type: 'line',
    title: 'Должность',
    values: [
      {
        name: 'Должность',
        initialValue: 'Заведующий',
      },
      {
        name: 'Категория сотрудника',
        initialValue: 'Административный работник',
      }
    ]
  },
  {
    type: 'block',
    title: 'Высшее образование',
    values: [
      {
        date: '2003',
        initialValue: 'ГОУ ВПО МСГИ, Логопедия, учитель-логопед',
      },
      {
        date: '1999',
        initialValue: 'КГУ им. В.И. Ульянова-Ленина, Филология: русский язык и литература, филолог. преподаватель по специальности',
      }
    ]
  },
  {
    type: 'block',
    title: 'Профессиональная переподготовка',
    values: [
      {
        date: '2020',
        initialValue: 'ГАОУ ДПО «Институт развития образования Республики Татарстан», «Педагогика и методика дополнительного образования»',
      },
    ]
  },
  {
    type: 'block',
    title: 'Курсы повышения квалификации',
    values: [
      {
        date: '4.11.2020',
        initialValue: 'Приволжский межрегиональный центр повышения квалификации и профессиональной переподготовки работников образования института психологии и образования Казанского (Приволжского) Федерального Университета, "Методическое обеспечение профессиональной успешности педагогов ДОО в реализации основной образовательной программы дошкольного образования"',
      },
    ]
  },
  {
    type: 'line',
    title: 'Категорийный уровень',
    values: [
      {
        name: 'Категория',
        initialValue: 'Высшая',
      },
      {
        name: 'Год присвоения',
        initialValue: '2018',
      },
      {
        name: 'Подтверждающий документ: ',
        initialValue: 'Приказ МОиНРТ от 27.12.2018г  № под -1984/18 ',
      }
    ]
  },
  {
    type: 'line',
    title: 'Стаж работы',
    values: [
      {
        name: 'Общий стаж',
        initialValue: 'с 01.12.1993 (26 лет)',
      },
      {
        name: 'Профильный педагогический стаж',
        initialValue: 'с 01.12.1993 (13 лет) ',
      },
      {
        name: 'Стаж в данной должности',
        initialValue: 'с 01.09.2020 (2 года)',
      },
      {
        name: 'Непрерывный стаж в КФУ',
        initialValue: 'с 01.12.1993 (13 лет)',
      },
      {
        name: 'Научно-педагогический стаж стаж',
        initialValue: 'с 01.12.1993 (13 лет)',
      },
      {
        name: 'Выслуга лет',
        initialValue: '13 лет',
      }
    ]
  },
  {
    type: 'block',
    title: 'Результативность работы',
    values: [
      {
        date: '2018',
          initialValue: 'Участие в конференции: Дефицитарность речевых возможностей школьников с бисенсорными нарушениями: альтернативные методы коррекции / И.А.Нигматуллина //Эволюция слепоглухоты и что из этого следует: сборник материалов Четвертой Международной научно-практической конференции.-М.:ИНФА-М. -2018.-С.68-69 tezisy_Nigmatullina_I.A..pdf',
        },
      {
        date: '2018',
        initialValue: ' Статья: Оценка базовых навыков у детей дошкольного возраста с расстройствами аутистического спектра с помощью методики VB-MAPP / И.А.Нигматуллина , Н.С.Борисова , А.С.Фролова // Аутизм и нарушения развития. - 2021. - Том 19. - № 1 (70). - C. 25—33.statya.pdf',
      }
    ]
  },
]

const EmployeesPage = () => (
    <>
      <Header />
      <MainWrapper>
        <AsideColumn />
        <MainContent>
          <UserInfoCard avatar='/image/img.png' fullName='Нигматуллина Ирина Александровна' />
          <EmployeesInfo data={EmployeeInfo} />
        </MainContent>
      </MainWrapper>
    </>
  )

export default withRoutesRules(withAuthSecurity(EmployeesPage));