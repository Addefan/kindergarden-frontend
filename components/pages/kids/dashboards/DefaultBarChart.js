import React from 'react';
import { Bar } from 'react-chartjs-2';
import { BarChartWrapper, Title } from './styled';

const DefaultBarChart = ({ title, labels, datasets }) => {
  return (
    <div>
      <Title>{title}</Title>
      <BarChartWrapper>
        <Bar
          data={{
            labels,
            datasets,
          }}
          height={370}
          width={100}
          options={{
            maintainAspectRatio: false,
            legend: {
              labels: {
                fontSize: 25,
              },
            },
          }}
          type='bar'/>
      </BarChartWrapper>
    </div>
  )
}

export default DefaultBarChart;
