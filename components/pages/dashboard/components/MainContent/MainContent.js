import React from 'react';
import PersonnelComposition from '../PersonnelComposition';
import ColumnCharts from '../Charts/ColumnCharts';
import { ChartsWrapper, TopData, DataWrapper } from './styled';
import PieChart from '../Charts/PieChart';
import BudgetCard from '../BudgetCard/BudgetCard';
import Appeal from '../Appeal/Appeal';
import KitchenButton from '../KitchenButton';
import { Count, ItemWrapper, Name, PersonnelWrapper } from '../PersonnelComposition/styled';

const MainContent = () => (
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
      <ColumnCharts />
      <PieChart />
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