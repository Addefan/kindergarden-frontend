import React from 'react';
import Header from 'components/shared/moleculs/Header';
import AsideColumn from 'components/shared/moleculs/AsideColumn';
import UserInfoCard from 'components/shared/moleculs/UserInfoCard';
import EmployeesInfo from 'components/pages/employees/components/EmployeesInfo';
import withAuthSecurity from 'hocs/withAuthSecurity';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from '../components/LeftUserInfo/styled';

const ParentInfo = [
  {
    type: 'line',
    title: 'Ребенок',
    values: [
      {
        name: 'ФИО',
        initialValue: 'Кутявина Вера Владимировна',
      },
      {
        name: 'Дата Рождения',
        initialValue: '20.02.2001',
      },
      {
        name: 'Свидетельство о рождении',
        initialValue: '1873687139г192830193',
      }
    ]
  },
  {
    type: 'line',
    title: 'Адрес',
    values: [
      {
        name: 'Адрес регистрации по месту жительства',
        initialValue: 'г. Казань, ул. Гвардейская д. 27',
      },
      {
        name: 'Адрес места фактического проживания',
        initialValue: 'г. Казань, ул. Гвардейская д. 29',
      },
    ]
  },
  {
    type: 'line',
    title: 'Работа',
    values: [
      {
        name: 'Место работы',
        initialValue: 'Казанский Федепальный Университет',
      },
      {
        name: 'Должность',
        initialValue: 'Старший преподаватель',
      },
    ]
  },
  {
    type: 'line',
    title: 'Контакты',
    values: [
      {
        name: 'Номер телефона',
        initialValue: '8(982)-795-32-39',
      },
      {
        name: 'Адрес электорнной почты',
        initialValue: 'test@test.com',
      },
    ]
  },
]

const ParentPage = () => (
  <>
    <Header />
    <MainWrapper>
      <AsideColumn />
      <MainContent>
        <UserInfoCard avatar='/image/img.png' fullName='Иванова Екатерина Сергеевна' />
        <EmployeesInfo data={ParentInfo} />
      </MainContent>
    </MainWrapper>
  </>
)

export default withAuthSecurity(ParentPage);