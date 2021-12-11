import React from 'react';
import { Wrapper, Column, ColumnItem } from './styled';
import TableItem from '../TableItem';
import { Circle, CircleItem, CircleWrapper } from '../TableItem/styled';

const count = [ 5, ' ', 4, ' ', 3, ' ', 2, ' ', 1, ' ']


const VbMappTable = ({ level }) => (
  <Wrapper>
    <Column className='first'>
      <ColumnItem> </ColumnItem>
      {level.id === 4 ?
        [3,2,1].map((i) => (count.map((item) => <ColumnItem> {item === ' ' ? ' ' : `${((i - 1) * 5) + item}-M`} </ColumnItem>))) :
      count.map((item) => <ColumnItem> {item === ' ' ? ' ' : `${((level.id - 1) * 5) + item}-M`} </ColumnItem>)}
    </Column>
    {level.columns.map(item =>
      <Column>
        <ColumnItem> { item } </ColumnItem>
        {level.id === 4 ? [3,2,1].map(() => count.map(() => <TableItem />)) : count.map(() => <TableItem />)}
        <CircleItem>
          <CircleWrapper>
            <Circle />
          </CircleWrapper>
          <CircleWrapper>
            <Circle />
          </CircleWrapper>
          <CircleWrapper>
            <Circle />
          </CircleWrapper>
          <CircleWrapper>
            <Circle />
          </CircleWrapper>
        </CircleItem>
      </Column>)
    }
  </Wrapper>
)

export default VbMappTable;