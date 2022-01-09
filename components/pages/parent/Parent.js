import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';

import Header from 'components/shared/moleculs/Header';
import AsideColumn from 'components/shared/moleculs/AsideColumn';
// import UserInfoCard from 'components/shared/moleculs/UserInfoCard';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';

import { MainContent } from '../kid/components/LeftUserInfo/styled';
// import ParentInfo from './ParentInfo';

const Parent = () => {
    console.log('parent');
    return (
        <>
          <Header />
          <MainWrapper>
            <AsideColumn />
            <MainContent>
                Hello
            </MainContent>
          </MainWrapper>
        </>
      );
}

export default withAuthSecurity(Parent);