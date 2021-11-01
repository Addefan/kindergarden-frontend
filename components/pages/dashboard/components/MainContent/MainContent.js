import React from 'react';
import PersonnelComposition from '../PersonnelComposition';
import ColumnCharts from '../Charts/ColumnCharts';
import { ChartsWrapper, TopData } from './styled';
import PieChart from '../Charts/PieChart';
import BudgetCard from '../BudgetCard/BudgetCard';
import Appeal from '../Appeal/Appeal';
import KitchenButton from '../KitchenButton';

const MainContent = () => (
  <div>
    <TopData>
      <PersonnelComposition />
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