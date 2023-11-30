import React from "react";
import moment from "moment";
import DefaultBarChart from "components/pages/kids/dashboards/DefaultBarChart";
import months from "config/months";
import theme from "public/styles/theme";

const VisitingBarChart = ({ title, data }) => {
  if (!data) {
    return null;
  }
  const colors = [
    theme.colors.lightBlue,
    "rgba(54, 162, 235, 1)",
    theme.colors.yellowF5,
    theme.colors.green,
    theme.colors.lightGray,
    theme.colors.red,
  ];

  const labels = [
    months[moment().subtract(2, "month").month() + 1],
    months[moment().subtract(1, "month").month() + 1],
    months[moment().month() + 1],
  ];

  const datasets = data.map((item, i) => ({
    label: item.group.name,
    data: [item.two_months_before, item.prev, item.current],
    backgroundColor: colors[i % colors.length],
  }));

  return <DefaultBarChart title={title} labels={labels} datasets={datasets} />;
};

export default VisitingBarChart;
