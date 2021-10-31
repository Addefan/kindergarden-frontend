import React from 'react';
import DashboardHeader from '../components/DashboardHeader';
import { MainWrapper } from '../../../shared/atoms/MainWrapper/styled';
import PersonnelComposition from '../components/PersonnelComposition';
import KidsColumn from '../components/KidsColumn';

const DashboardPage = () => (
  <>
    <DashboardHeader />
    <MainWrapper>
      <KidsColumn />
      <PersonnelComposition />
    </MainWrapper>


  </>
  )

export default DashboardPage;