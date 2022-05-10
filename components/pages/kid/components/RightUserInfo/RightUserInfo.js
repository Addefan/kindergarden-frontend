import React from 'react';
import { VBMAPP } from 'config/routes';
import { Link } from 'routes';
import userHasAccess from 'roles/userHasAccess';
import { showVbmappButton } from 'roles/rules/pages';
import FeedbackFeed from 'components/shared/moleculs/FeedbackFeed';
import { LeftColumn, Title, VbmappLink } from './styled';
import FeedbackForm from '../FeedbackForm';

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
        <Title>Комментарии</Title>
        <FeedbackFeed childId={id} />
        <FeedbackForm childId={id} />
      </LeftColumn>
    </>
  )
}

export default RightUserInfo;