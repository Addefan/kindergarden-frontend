import React from 'react';

import { FlexDiv } from 'components/pages/kids/dashboards/styled';
import BarChart from 'components/pages/kids/dashboards/BarChart';
import PollsChart from 'components/pages/kids/dashboards/PollsChart';
import KidsVisitingChart from 'components/pages/kids/dashboards/KidsVisitingChart';

import PersonnelComposition from '../PersonnelComposition';
import { ChartsWrapper, TopData, DataWrapper } from './styled';
import BudgetCard from '../BudgetCard/BudgetCard';
import Appeal from '../Appeal';
import KitchenButton from '../KitchenButton';
import { Count, ItemWrapper, Name, PersonnelWrapper } from '../PersonnelComposition/styled';

const MainContent = ({ data, allData }) => (
  <div>
    <TopData>
      <PersonnelComposition />
      <DataWrapper>
          <PersonnelWrapper>
            <ItemWrapper>
              <Count> 7 </Count>
              <Name> Анкеты,опросы </Name>
            </ItemWrapper>
          </PersonnelWrapper>
          <PersonnelWrapper>
            <ItemWrapper>
              <Count> 19 </Count>
              <Name> Заявки на поступление </Name>
            </ItemWrapper>
          </PersonnelWrapper>
      </DataWrapper>
    </TopData>
    <ChartsWrapper>
      <FlexDiv>
        <BarChart data={data} />
        <PollsChart />
      </FlexDiv>
      <KidsVisitingChart title="2020 - 2021 уч.год" data={data}/>
      <KidsVisitingChart title="Данные по всем группам" data={allData}/>
    </ChartsWrapper>
    <div>
      <BudgetCard title='Внебюджет' sum='130 000 руб.' />
      <BudgetCard title='Благотворительность' sum='190 000 руб.' />
      <Appeal title="Справки и заявления" countLeft={25} subtitleLeft="обращений" countRight={21} subtitleRight="выдано" />
      <Appeal title="Обращения родителей" countLeft={13} subtitleLeft="поступило" countRight={11} subtitleRight="обработано" />
      <KitchenButton />
    </div>
  </div>
)

export default MainContent;