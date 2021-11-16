import React from 'react';
import Header from 'components/shared/moleculs/Header';
import { MainWrapper } from '../../../shared/atoms/MainWrapper/styled';
import AsideColumn from '../components/AsideColumn/AsideColumn';
import KidInfoCard from '../components/KidInfoCard/KidInfoCard';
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
        <KidInfoCard />
        <Wrapper>
          <LeftUserInfo />
          <RightUserInfo />
        </Wrapper>
      </MainContent>
    </MainWrapper>
  </>
)

export default KidPage;