import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';

import Header from 'components/shared/moleculs/Header';
import AsideColumn from 'components/shared/moleculs/AsideColumn';
import UserInfoCard from 'components/shared/moleculs/UserInfoCard';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent, Wrapper } from '../components/LeftUserInfo/styled';
import LeftUserInfo from '../components/LeftUserInfo/LeftUserInfo';
import RightUserInfo from '../components/RightUserInfo';
import Cards from '../components/Cards/Cards';

const KidPage = () => (
  <>
    <Header />
    <MainWrapper>
      <AsideColumn />
      <MainContent>
        <Cards />
        <UserInfoCard />
        <Wrapper>
          <LeftUserInfo />
          <RightUserInfo />
        </Wrapper>
      </MainContent>
    </MainWrapper>
  </>
)

export default withAuthSecurity(KidPage);