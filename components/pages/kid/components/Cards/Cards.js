import React from 'react';
import {
  ItemWrapper,
  PersonnelWrapper,
  Name
} from './styled';

const personnel = [
  {
    name: 'Заявления',
  },
  {
    name: 'Договора',
  },
  {
    name: 'Заявки',
  },
  {
    name: 'Анкеты, опросы',
  },
]

const Cards = () => (
  <div>
    <PersonnelWrapper>
      {personnel.map(({ name}) => (
        <ItemWrapper>
          <Name> {name} </Name>
        </ItemWrapper>
      ))}
    </PersonnelWrapper>
  </div>
)

export default Cards;