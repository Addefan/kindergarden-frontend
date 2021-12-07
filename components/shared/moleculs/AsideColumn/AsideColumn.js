import React from 'react';
import { ColumnWrapper } from '../../../pages/dashboard/components/KidsColumn/styled';
import { InfoTitle, InfoWrapper } from './styled';

const AsideColumn = () => (
  <ColumnWrapper>
    <InfoWrapper>
      <InfoTitle> Список детей по группам </InfoTitle>
    </InfoWrapper>
    <InfoWrapper>
      <InfoTitle> Табель посещаемости </InfoTitle>
    </InfoWrapper>
    <InfoWrapper>
      <InfoTitle> Родители воспитанников </InfoTitle>
    </InfoWrapper>
    <InfoWrapper>
      <InfoTitle> Специалисты работающие в группе</InfoTitle>
    </InfoWrapper>
    <InfoWrapper>
      <InfoTitle> Сетка ООД </InfoTitle>
    </InfoWrapper>
    <InfoWrapper>
      <InfoTitle> Исследования по группам </InfoTitle>
    </InfoWrapper>
  </ColumnWrapper>
)

export default AsideColumn;