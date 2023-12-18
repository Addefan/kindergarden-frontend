import React from "react";
import AnyChart from "anychart-react";
import theme from "public/styles/theme";
import { ChartWrapper } from "./styled";

const dataStyles = {
  normal: {
    fill: theme.colors.blue,
    stroke: null,
    label: { enabled: true },
  },
  hovered: {
    fill: theme.colors.lightBlue,
    stroke: null,
    label: { enabled: true },
  },
  selected: {
    fill: theme.colors.darkBlue,
    stroke: null,
    label: { enabled: true },
  },
};

// TODO не выглядит как используемое. Убрать, если это действительно так
const complexSettings = {
  width: 400,
  height: 350,
  type: "column",
  animation: true,
  data: [
    { x: "John", value: 10000 },
    { x: "Jake", value: 12000 },
    { x: "Peter", value: 13000, ...dataStyles },
    { x: "James", value: 10000 },
    { x: "Mary", value: 9000 },
  ],
  title: "Chart example",
  yAxis: [
    1,
    {
      orientation: "right",
      enabled: true,
      labels: {
        format: "{%Value}{decimalPoint:\\,}",
        fontColor: "red",
      },
    },
  ],
  lineMarker: {
    value: 4.5,
  },
};

const ColumnCharts = () => (
  <ChartWrapper>
    <AnyChart {...complexSettings} />
  </ChartWrapper>
);

export default ColumnCharts;
