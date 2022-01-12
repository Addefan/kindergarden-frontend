import React from 'react';
import { VBMAPP } from 'config/routes';
import { PollTitle } from 'components/pages/dashboard/polls/styled';
import { Link } from 'routes';
import { LeftColumn, Title } from './styled';

const RightUserInfo = ({ id }) => (
  <>
    <LeftColumn>
      <Title> Диагностика </Title>
      <Link
        route={VBMAPP.name}
        params={{ id }}
      >
        <PollTitle> Пройти Vbmapp тестирование </PollTitle>
      </Link>
      <Title> Трегинг развития  </Title>
      <Title> Дневник достижений </Title>
      <Title> Индивидуальная программа развития </Title>
      <Title> Цифровой портрет выпускника </Title>
    </LeftColumn>
  </>
)

export default RightUserInfo;