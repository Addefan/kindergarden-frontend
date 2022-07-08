import React from 'react';
import { VBMAPP } from 'config/routes';
import { Link } from 'routes';
import userHasAccess from 'roles/userHasAccess';
import { showVbmappButton } from 'roles/rules/pages';
import FeedbackFeed from 'components/shared/moleculs/FeedbackFeed';
import { LeftColumn, Title, VbmappLink } from './styled';
import FeedbackForm from '../FeedbackForm';
import Testings from "../Testings/Testings";

const RightUserInfo = ({ child }) => {
  const isShowVbmappButton = userHasAccess({role: window.localStorage.getItem('role')}, showVbmappButton);
  const {id, testings} = child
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
        <Testings
          testings={testings}
        />
        <Title>Комментарии</Title>
        <FeedbackFeed childId={ child.id} />
        <FeedbackForm childId={ child.id} />
      </LeftColumn>
    </>
  )
}

export default RightUserInfo;
