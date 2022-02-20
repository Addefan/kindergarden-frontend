import React from 'react';
import { VBMAPP } from 'config/routes';
import { PollTitle } from 'components/pages/dashboard/polls/styled';
import { Link } from 'routes';
import userHasAccess from 'roles/userHasAccess';
import { showVbmappButton } from 'roles/rules/pages';
import { LeftColumn, Title } from './styled';

const RightUserInfo = ({ id }) => {
  const isShowVbmappButton = userHasAccess({role: window.localStorage.getItem('role')}, showVbmappButton);

  return (
    <>
      <LeftColumn>
        <Title> Диагностика </Title>
        {isShowVbmappButton &&
          <Link
            route={VBMAPP.name}
            params={{ id }}
          >
            <PollTitle> Пройти Vbmapp тестирование </PollTitle>
          </Link>
        }
        <Title> Трекинг развития  </Title>
        <Title> Дневник достижений </Title>
        <Title> Индивидуальная программа развития </Title>
        <Title> Цифровой портрет выпускника </Title>
      </LeftColumn>
    </>
  )
}

export default RightUserInfo;