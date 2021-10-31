import React from 'react';
import { ColumnWrapper } from './styled';
import KidsCount from '../KidsCount';
import KidsGroupList from '../KidsGroupList';

const KidsColumn = () => (
    <ColumnWrapper>
      <KidsCount />
      <KidsGroupList />
    </ColumnWrapper>
  )

export default KidsColumn;