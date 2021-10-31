import React from 'react';
import PersonnelComposition from '../PersonnelComposition';
import ColumnCharts from '../Charts/ColumnCharts';
import { TopData } from './styled';
import PieChart from '../Charts/PieChart';

const MainContent = () => (
  <div>
    <TopData>
      <PersonnelComposition />
    </TopData>
    <ColumnCharts />
    <PieChart />
  </div>
)

export default MainContent;