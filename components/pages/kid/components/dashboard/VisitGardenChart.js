import React from 'react';
import AnyChart from 'anychart-react'
import { ChartWrapper } from 'components/pages/dashboard/components/Charts/styled';

const VisitGardenChart = ({ data, ttile }) => (
  <ChartWrapper>
    <AnyChart
      title={ttile}
      id="pieChart"
      width={350}
      height={300}
      type="pie"
      animation
      data={data}
    />
  </ChartWrapper>
)

export default VisitGardenChart;