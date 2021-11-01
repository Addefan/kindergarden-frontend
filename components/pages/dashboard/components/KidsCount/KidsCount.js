import React from 'react';
import { KidsTitle, KidsWrapper, KidsNumber, Wrapper, KidsIcon, PillIcon, PlayingChildrenIcon, ChildrenIcon } from './styled';

const data = [
  {
    count: 5,
    name: 'Групп',
    icon: <KidsIcon />
  },
  {
    count: 50,
    name: 'Воспитанников',
    icon: <ChildrenIcon />
  },
  {
    count: 2,
    name: 'Болеют',
    icon: <PillIcon />
  },
  {
    count: 48,
    name: 'Присутствуют',
    icon: <PlayingChildrenIcon />
  },
]
export const KidsCount = () => (
  <Wrapper>
    {data.map(({ count, name, icon }) => (
      <KidsWrapper>
        {icon}
        <KidsNumber> {count} </KidsNumber>
        <KidsTitle> {name} </KidsTitle>
      </KidsWrapper>
    ))}
  </Wrapper>
 )

export default KidsCount;