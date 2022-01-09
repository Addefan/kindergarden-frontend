import React from 'react';
import LineInfoCard from 'components/shared/moleculs/LineInfoCard/LineInfoCard';


const ParentInfo = ({ parent }) => {
    const { child, work_company, work_position } = parent;
    const { address_official, address_real } = child;

    const childValues = [
        {
            name: 'ФИО',
            initialValue: child ? child.patronymic ? `${child.last_name} ${child.first_name} ${child.patronymic}` : `${child.first_name  } ${child.last_name}` : '',
          },
          {
            name: 'Дата Рождения',
            initialValue: '20.02.2001',
          },
          {
            name: 'Свидетельство о рождении',
            initialValue: '1873687139г192830193',
          }
    ];

    const addressValues = [
        {
            name: 'Адрес регистрации по месту жительства',
            initialValue: address_official || 'Не указано',
          },
          {
            name: 'Адрес места фактического проживания',
            initialValue: address_real || 'Не указано',
          },
    ];

    const workValues = [
        {
            name: 'Место работы',
            initialValue: work_company || 'Не указано',
          },
          {
            name: 'Должность',
            initialValue: work_position || 'Не указано',
          },
    ];

    const contactsValues = [
        {
            name: 'Номер телефона',
            initialValue: '8(982)-795-32-39',
          },
          {
            name: 'Адрес электорнной почты',
            initialValue: 'test@test.com',
          },
    ];

    return (
        <>
        <LineInfoCard title="Ребенок" data={childValues} />
        <LineInfoCard title="Адрес" data={addressValues} />
        <LineInfoCard title="Работа" data={workValues} />
        <LineInfoCard title="Контакты" data={contactsValues} />
        </>
    )
}

export default ParentInfo;