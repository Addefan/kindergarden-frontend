import React from "react";
import PieChart from "../../../../shared/atoms/PieChart/PieChart";

const AnalyticsPieChart = ({ title, data }) => <PieChart title={title} labels={data.labels} values={data.values} />;
export default AnalyticsPieChart;
