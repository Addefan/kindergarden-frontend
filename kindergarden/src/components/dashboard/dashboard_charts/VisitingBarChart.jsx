import moment from "moment";
import theme from "@/assets/theme.js";
import { months } from "@/utils/enums.js";
import DefaultBarChart from "@/components/dashboard/dashboard_charts/DefaultBarChart.jsx";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);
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
