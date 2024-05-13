import { Pie } from "react-chartjs-2";
import theme from "@/assets/theme.js";
import { Title } from "@/components/dashboard/dashboard_charts/styled.js";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);
const GroupsPieChart = ({ groups }) => {
  if (!groups) {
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
  const data = {
    labels: [],
    datasets: [],
  };

  const dataset = {
    data: [],
    backgroundColor: [],
    borderColor: [],
    borderWidth: 1,
  };
  groups.forEach((item, i) => {
    data.labels.push(item.name);
    dataset.data.push(item.child_set.length);
    dataset.backgroundColor.push(colors[i % colors.length]);
    dataset.borderColor.push(colors[i % colors.length]);
  });

  data.datasets.push(dataset);

  return (
    <div>
      <Title>Количество детей по группам</Title>
      <Pie width={370} height={370} data={data} />
    </div>
  );
};

export default GroupsPieChart;
