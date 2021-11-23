import React from 'react'
import { Bar } from 'react-chartjs-2'
import theme from 'public/styles/theme';
import { BarChartWrapper, Title } from './styled';

const BarChart = () => (
    <div>
      <Title>Посещаемость воспитанников</Title>
      <BarChartWrapper>
        <Bar
          data={{
            labels: ['Сентябрь', 'Октябрь', 'Ноябрь'],
            datasets: [
              {
                label: 'Группа 1',
                data: [3, 52, 67],
                backgroundColor: theme.colors.lightBlue,
              },
              {
                label: 'Группа 2',
                data: [37, 44, 3],
                backgroundColor: 'rgba(54, 162, 235, 1)',
              },
              {
                label: 'Группа 3',
                data: [67, 88, 67],
                backgroundColor: theme.colors.yellowF5,
              },
            ],
          }}
          height={370}
          width={100}
          options={{
            maintainAspectRatio: false,
            scales: {
              yAxes: [
                {
                  ticks: {
                    beginAtZero: true,
                  },
                },
              ],
            },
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

export default BarChart