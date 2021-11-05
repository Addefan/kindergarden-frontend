import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import DashboardHeader from '../components/DashboardHeader';
import KidsColumn from '../components/KidsColumn';
import MainContent from '../components/MainContent';

const DashboardPage = () => (
  <>
    <DashboardHeader />
    <MainWrapper>
      <KidsColumn />
      <MainContent />
    </MainWrapper>
  </>
)

export default withAuthSecurity(DashboardPage);
