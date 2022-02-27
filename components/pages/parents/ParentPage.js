import React from 'react';
import { Link } from 'routes';
import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';

import Header from 'components/shared/moleculs/Header';
import AsideColumn from 'components/shared/moleculs/AsideColumn';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';

import { PARENT_PROFILE } from 'config/routes';
import { MainContent } from '../kid/components/LeftUserInfo/styled';

import { RoleButton } from './styled';

const ParentPage = () => (
      <>
      <Header />
      <MainWrapper>
        <AsideColumn />
        <MainContent>
            <>
            <Link route={PARENT_PROFILE.name} params={{name: 'mother'}}>
              <RoleButton>Данные матери</RoleButton>
            </Link>
            <Link route={PARENT_PROFILE.name} params={{name: 'father'}}>
              <RoleButton>Данные отца</RoleButton>
            </Link>
            </>
        </MainContent>
      </MainWrapper>
    </>
  );

export default withRoutesRules(withAuthSecurity(ParentPage));