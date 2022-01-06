import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';
import { useAllVisiting, useVisiting } from 'hooks/state/chart';

import Loader from 'components/shared/atoms/Loader';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import Header from 'components/shared/moleculs/Header';
import KidsColumn from '../components/KidsColumn';
import MainContent from '../components/MainContent';


const DashboardPage = () => {
  const { data, groups, isLoading } = useVisiting();
  const { data: allData, isLoading: loading } = useAllVisiting();

  return (
    <>
      <Header />
      <MainWrapper>
        {(isLoading || loading) ? <Loader /> :
          <>
            <KidsColumn groups={groups} />
            <MainContent allData={allData} data={data} />
          </>
        }
      </MainWrapper>
    </>
  )
};

export default withAuthSecurity(DashboardPage);
