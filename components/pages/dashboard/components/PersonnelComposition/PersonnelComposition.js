import React from 'react';
import { Name, Count, ItemWrapper, PersonnelWrapper } from './styled';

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
    name: 'Специалисты',
    count: 9,
  },
  {
    name: 'Волонтёры',
    count: 5,
  },
]

const PersonnelComposition = () => (
  <div>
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