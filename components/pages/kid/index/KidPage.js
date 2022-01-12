import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';

import { useChild } from 'hooks/state/child';
import Header from 'components/shared/moleculs/Header';
import AsideColumn from 'components/shared/moleculs/AsideColumn';
import UserInfoCard from 'components/shared/moleculs/UserInfoCard';

import Loader from 'components/shared/atoms/Loader';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent, Wrapper } from '../components/LeftUserInfo/styled';
import LeftUserInfo from '../components/LeftUserInfo/LeftUserInfo';
import RightUserInfo from '../components/RightUserInfo';
import Cards from '../components/Cards/Cards';

const KidPage = ({ query }) => {
  const { id } = query;
  const { child, isLoading } = useChild({ id });
  const { last_name, first_name, patronymic, birthdate} = child;
  const fullName = patronymic ? `${last_name  } ${first_name  } ${patronymic}` : `${first_name  } ${last_name}`;

  return (
    <>
      <Header />
      <MainWrapper>
        <AsideColumn />
        <MainContent>
          {(isLoading || !last_name) ? <Loader /> :
            <>
              <Cards />
              <UserInfoCard fullName={fullName} birthdate={birthdate} />
              <Wrapper>
                <LeftUserInfo child={child} />
                <RightUserInfo id={id} />
              </Wrapper>
            </>
          }

        </MainContent>
      </MainWrapper>
    </>
  )
}

export default withAuthSecurity(KidPage);