import React from 'react';
import { VBMAPP } from 'config/routes';
import { Link } from 'routes';
import userHasAccess from 'roles/userHasAccess';
import { showVbmappButton } from 'roles/rules/pages';
import { LeftColumn, Title, VbmappLink } from './styled';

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
            <VbmappLink> Пройти Vbmapp тестирование </VbmappLink>
          </Link>
        }
      </LeftColumn>
    </>
  )
}

export default RightUserInfo;