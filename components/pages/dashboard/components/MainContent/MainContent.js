import React from 'react';
import PersonnelComposition from '../PersonnelComposition';
import ColumnCharts from '../Charts/ColumnCharts';
import { TopData } from './styled';
import PieChart from '../Charts/PieChart';
import BudgetCard from '../BudgetCard/BudgetCard';
import Appeal from '../Appeal/Appeal';

const MainContent = () => (
  <div>
    <TopData>
      <PersonnelComposition />
    </TopData>
    <div>
      <ColumnCharts />
      <PieChart />
    </div>
    <div>
    </div>
    <div>
      <BudgetCard title='Внебюджет' sum='130 000 руб.' />
      <BudgetCard title='Благотворительность' sum='190 000 руб.' />
      <Appeal title="Справки и заявления" countLeft={25} subtitleLeft="обращений" countRight={21} subtitleRight="выдано" />
      <Appeal title="Обращения родителей" countLeft={13} subtitleLeft="поступило" countRight={11} subtitleRight="обработано" />
    </div>
  </div>
)

export default MainContent;