import React from 'react';
import { ColumnWrapper } from './styled';
import KidsCount from '../KidsCount';
import KidsGroupList from '../KidsGroupList';

const KidsColumn = ({ groups }) => (
    <ColumnWrapper>
      <KidsCount groups={groups} />
      <KidsGroupList groups={groups}/>
    </ColumnWrapper>
  )

export default KidsColumn;
