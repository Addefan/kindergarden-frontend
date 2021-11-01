import React from 'react';
import { Title, Name, Count, ItemWrapper, PersonnelWrapper } from './styled';

const personnel = [
  {
    name: 'Сотрудники',
    count: 23,
  },
  {
    name: 'Исследователи',
    count: 11,
  },
  {
    name: 'Соторонние лица',
    count: 9,
  },
]

const PersonnelComposition = () => (
  <div>
    <Title>
      Кадровый состав
    </Title>
    <PersonnelWrapper>
      {personnel.map(({ count, name}) => (
        <ItemWrapper>
          <Count> {count} </Count>
          <Name> {name} </Name>
        </ItemWrapper>
      ))}
    </PersonnelWrapper>
  </div>
)

export default PersonnelComposition;