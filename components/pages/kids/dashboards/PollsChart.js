import React from 'react'
import { Bar } from 'react-chartjs-2'
import theme from 'public/styles/theme';
import { BarChartWrapper, Title } from './styled';

const PollsChart = () => (
    <div>
      <Title>Заявления и договора</Title>
      <BarChartWrapper>
        <Bar
          data={{
            labels: ['Детский сад (поступление)', 'Платные услуги'],
            datasets: [
              {
                label: 'Поступившие заявления',
                data: [3, 5],
                backgroundColor: theme.colors.lightBlue,
              },
              {
                label: 'Зарегистрированные заявления',
                data: [17, 14],
                backgroundColor: 'rgba(54, 162, 235, 1)',
              },
              {
                label: 'Заключенные договора ',
                data: [20, 10],
                backgroundColor: theme.colors.yellowF5,
              },
              {
                label: 'Расторженные договора',
                data: [12, 5],
                backgroundColor: theme.colors.gray,
              },
              {
                label: 'Поступившие заявления на отчисления',
                data: [5, 10],
                backgroundColor: theme.colors.red,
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

export default PollsChart;