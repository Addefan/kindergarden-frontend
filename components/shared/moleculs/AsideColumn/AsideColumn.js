import React from 'react';
import { Link } from 'routes';
import { TIMESHEET, POLLS, KIDS_GROUPS } from 'config/routes';
import { ColumnWrapper } from 'components/pages/dashboard/components/KidsColumn/styled';
import Calendar from 'components/shared/atoms/Calendar';
import { InfoTitle, InfoWrapper } from './styled';

const AsideColumn = () => (
  <ColumnWrapper>
    <Calendar />
    <Link passHref route={KIDS_GROUPS.pattern}>
      <InfoWrapper>
        <InfoTitle> Список детей по группам </InfoTitle>
      </InfoWrapper>
    </Link>
    <Link passHref route={TIMESHEET.name} params={{ id: 10}}>
      <InfoWrapper>
        <InfoTitle> Табель посещаемости </InfoTitle>
      </InfoWrapper>
    </Link>
    <InfoWrapper>
      <InfoTitle> Родители воспитанников </InfoTitle>
    </InfoWrapper>
    <InfoWrapper>
      <InfoTitle> Специалисты работающие в группе</InfoTitle>
    </InfoWrapper>
    <Link route={POLLS.pattern}>
      <InfoWrapper>
        <InfoTitle> Список тестирований </InfoTitle>
      </InfoWrapper>
    </Link>

    <InfoWrapper>
      <InfoTitle> Исследования по группам </InfoTitle>
    </InfoWrapper>
  </ColumnWrapper>
)

export default AsideColumn;