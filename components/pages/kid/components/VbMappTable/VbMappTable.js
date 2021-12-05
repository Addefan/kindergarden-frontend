import React from 'react';
import { Wrapper, Column, ColumnItem } from './styled';
import TableItem from '../TableItem';

const count = [ 5, ' ', 4, ' ', 3, ' ', 2, ' ', 1, ' ']

const VbMappTable = ({ level }) => (
  <Wrapper>
    <Column>
      <ColumnItem> </ColumnItem>
      {count.map((item) => <ColumnItem> {item === ' ' ? ' ' : ((level.id - 1) * 5) + item} </ColumnItem>)}
    </Column>
    {level.columns.map(item =>
      <Column>
        <ColumnItem> { item } </ColumnItem>
        {count.map(() => <TableItem />)}
      </Column>)
    }
  </Wrapper>
)

export default VbMappTable;