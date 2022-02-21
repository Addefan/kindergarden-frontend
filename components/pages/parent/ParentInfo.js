import React, { useState } from 'react';
import LineInfoCard from 'components/shared/moleculs/LineInfoCard/LineInfoCard';
import isEmpty from 'lodash/isEmpty';
import { useUpdateParent } from 'hooks/action/parent';


const ParentInfo = ({ parent }) => {
    const { child, work_company, work_position, address_official, address_real, phone, id  } = parent;
    const [parentState, setParentState] = useState(parent)
    const [updateParent] = useUpdateParent({ id });

    const childValues = [
        {
            name: 'ФИО',
            initialValue: !isEmpty(child)  ? child[0].patronymic ? `${child[0].last_name} ${child[0].first_name} ${child[0].patronymic}` : `${child[0].first_name  } ${child[0].last_name}` : '',
          },
          {
            name: 'Дата Рождения',
            initialValue: child?.birthdate,
          },
    ];

    const addressValues = [
        {
            name: 'Адрес регистрации по месту жительства',
            initialValue: address_official || 'Не указано',
            key: 'address_official',
          },
          {
            name: 'Адрес места фактического проживания',
            initialValue: address_real || 'Не указано',
            key: 'address_real',
          },
    ];

    const workValues = [
        {
            name: 'Место работы',
            initialValue: work_company || 'Не указано',
            key: 'work_company'
          },
          {
            name: 'Должность',
            initialValue: work_position || 'Не указано',
            key: 'work_position'
          },
    ];

    const contactsValues = [
        {
            name: 'Номер телефона',
            initialValue: phone,
            key: 'phone'
          },
          {
            name: 'Адрес электорнной почты',
            initialValue: 'test@test.com',
            key: 'fullName'
          },
    ];

    return (
        <>
            <LineInfoCard action={updateParent} state={parentState} setState={setParentState} title="Ребенок" data={childValues} isNotEdit />
            <LineInfoCard action={updateParent} state={parentState} setState={setParentState} title="Адрес" data={addressValues} />
            <LineInfoCard action={updateParent} state={parentState} setState={setParentState} title="Работа" data={workValues} />
            <LineInfoCard action={updateParent} state={parentState} setState={setParentState} title="Контакты" data={contactsValues} />
        </>
    )
}

export default ParentInfo;