import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';

import { useDashboardData } from 'hooks/state/chart';
import { useGroups } from 'hooks/state/timesheet';

import Loader from 'components/shared/atoms/Loader';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import Header from 'components/shared/moleculs/Header';
import KidsColumn from '../components/KidsColumn';
import MainContent from '../components/MainContent';

const DashboardPage = () => {
  const { data: groups, isLoading } = useGroups();
  const { data, isLoading: loading, allData } = useDashboardData();

  return (
    <>
      <Header />
      <MainWrapper>
        {(isLoading || loading) ? <Loader /> :
          <>
            <KidsColumn groups={groups?.groups || []} />
            <MainContent allData={allData} data={data} />
          </>
        }
      </MainWrapper>
    </>
  )
};

export default withAuthSecurity(DashboardPage);
