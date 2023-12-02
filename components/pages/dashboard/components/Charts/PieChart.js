import React from 'react';
import AnyChart from 'anychart-react' // TODO удалить эту библиотеку. Она используется только в компонентах, которые выглядят как неиспользуемые
import { ChartWrapper } from './styled';

// TODO не выглядит как используемое. Убрать, если это действительно так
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