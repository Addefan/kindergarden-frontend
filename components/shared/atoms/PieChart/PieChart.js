import React from "react";
import { Pie } from "react-chartjs-2";
import theme from "public/styles/theme";
import { PieWrapper } from "./styled";

const PieChart = ({ labels, values, title }) => {
  const data = {
    labels,
    datasets: [
      {
        label: "My First Dataset",
        data: values,
        backgroundColor: [
          theme.colors.lightBlue,
          theme.colors.yellowF5,
          theme.colors.blue,
          theme.colors.red,
          theme.colors.color4,
        ],
        hoverOffset: 4,
      },
    ],
  };

  return (
    <PieWrapper>
      <Pie
        options={{
          plugins: {
            legend: {
              position: "right",
            },
            title: {
              display: true,
              text: title,
              font: {
                size: 16,
              },
            },
          },
        }}
        data={data}
        type="pit"
      />
    </PieWrapper>
  );
};

export default PieChart;
