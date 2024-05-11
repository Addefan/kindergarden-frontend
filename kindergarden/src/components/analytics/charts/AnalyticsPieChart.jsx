import React from "react";
import PieChart from "@/components/UI/pie_chart/PieChart.jsx";

const AnalyticsPieChart = ({ title, data }) => <PieChart title={title} labels={data.labels} values={data.values} />;
export default AnalyticsPieChart;