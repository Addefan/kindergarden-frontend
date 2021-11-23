import React from 'react';
import Header from 'components/shared/moleculs/Header';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import AsideColumn from 'components/pages/kid/components/AsideColumn/AsideColumn';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import Cards from '../kid/components/Cards';
import KidsVisitingChart from './dashboards/KidsVisitingChart';
import BarChart from './dashboards/BarChart';
import PollsChart from './dashboards/PollsChart';
import { FlexDiv } from './dashboards/styled';

const KidsPage = () => {
  const dataVisiting = [
    { date: 'Aпрель, 2019', value: 59, group: 'Группа 1' },
    { date: 'Mай, 2019', value: 67, group: 'Группа 1' },
    { date: 'Июнь, 2019', value: 30, group: 'Группа 1' },
    { date: 'Aпрель, 2019', value: 100, group: 'Группа 2' },
    { date: 'Mай, 2019', value: 78, group: 'Группа 2' },
    { date: 'Июнь, 2019', value: 40, group: 'Группа 2' },
    { date: 'Июнь, 2019', value: 59, group: 'Группа 3' },
    { date: 'Aпрель, 2019', value: 78, group: 'Группа 3' },
    { date: 'Mай, 2019', value: 30, group: 'Группа 3' },
  ];

  return (
  <>
    <Header />
    <MainWrapper>
      <AsideColumn />
      <MainContent>
        <Cards />
        <FlexDiv>
          <BarChart />
          <PollsChart />
        </FlexDiv>
        <KidsVisitingChart title="2020 - 2021 уч.год" data={dataVisiting}/>
        <KidsVisitingChart title="2019 - 2020 уч.год" data={dataVisiting}/>
      </MainContent>
    </MainWrapper>
  </>
)};

export default KidsPage;