import { Bar } from "react-chartjs-2";
import { BarChartWrapper, Title } from "@/components/dashboard/dashboard_charts/styled.js";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);
const DefaultBarChart = ({ title, labels, datasets }) => (
  <div>
    <Title>{title}</Title>
    <BarChartWrapper>
      <Bar
        data={{
          labels,
          datasets,
        }}
        height={370}
        width={100}
        options={{
          maintainAspectRatio: false,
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

export default DefaultBarChart;
