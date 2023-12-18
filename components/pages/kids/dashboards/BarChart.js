import React from "react";
import { Bar } from "react-chartjs-2";
import theme from "public/styles/theme";
import moment from "moment";
import months from "config/months";

import { BarChartWrapper, Title } from "./styled";

// TODO это не BarChart, а график посещаемости. Переименовать
const BarChart = ({ data }) => {
  const month1 = moment().subtract(1, "months").month() + 1;
  const month2 = moment().subtract(2, "months").month() + 1;
  const month3 = moment().subtract(3, "months").month() + 1;
  let chartValues = {};

  data.forEach((val) => {
    const name = val.group;
    if (chartValues[name]) {
      chartValues = { ...chartValues, [name]: [...chartValues[name], val.value] };
    } else chartValues = { ...chartValues, [name]: [val.value] };
  });

  const colors = [
    theme.colors.lightBlue,
    "rgba(54, 162, 235, 1)",
    theme.colors.yellowF5,
    theme.colors.green,
    theme.colors.lightGray,
    theme.colors.red,
  ];

  let datasets = [];
  Object.keys(chartValues).forEach((item, i) => {
    datasets = [...datasets, { label: item, data: chartValues[item], backgroundColor: colors[i] }];
  });

  return (
    <div>
      <Title>Посещаемость воспитанников</Title>
      <BarChartWrapper>
        <Bar
          data={{
            labels: [months[month3], months[month2], months[month1]],
            datasets,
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
          type="bar"
        />
      </BarChartWrapper>
    </div>
  );
};

export default BarChart;
