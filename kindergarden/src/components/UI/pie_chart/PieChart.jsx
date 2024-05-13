import { Pie } from "react-chartjs-2";
import theme from "@/assets/theme.js";
import { PieWrapper } from "@/components/UI/pie_chart/styled.js";
import {
  ArcElement,
  BarController,
  BarElement,
  BubbleController,
  CategoryScale,
  Chart,
  Decimation,
  DoughnutController,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  LogarithmicScale,
  PieController,
  PointElement,
  PolarAreaController,
  RadarController,
  RadialLinearScale,
  ScatterController,
  TimeScale,
  TimeSeriesScale,
  Title,
  Tooltip,
} from "chart.js";

Chart.register(
  ArcElement,
  LineElement,
  BarElement,
  PointElement,
  BarController,
  BubbleController,
  DoughnutController,
  LineController,
  PieController,
  PolarAreaController,
  RadarController,
  ScatterController,
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  RadialLinearScale,
  TimeScale,
  TimeSeriesScale,
  Decimation,
  Filler,
  Legend,
  Title,
  Tooltip
);

const PieChart = ({ labels, values, title, tooltip = {} }) => {
  const options = {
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
      ...tooltip,
    },
  };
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
      <Pie options={options} data={data} type="pit" />
    </PieWrapper>
  );
};

export default PieChart;
