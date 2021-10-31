import React from 'react';
import AnyChart from 'anychart-react'
import { ChartWrapper } from './styled';

const PieChart = () => (
  <ChartWrapper>
    <AnyChart
      id="pieChart"
      width={400}
      height={350}
      type="pie"
      animation
      data={[1, 2, 3, 4]}
    />
  </ChartWrapper>
)

export default PieChart;