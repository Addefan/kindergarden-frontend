import DefaultBarChart from "@/components/UI/default_bar_chart/DefaultBarChart.jsx";
import theme from "@/assets/theme.js";
import { translateDiagnosticConsultation } from "@/utils/enums.js";

const ConsultationsDiagnosticsCountBarChart = ({ title, data }) => {
  if (!data) {
    return null;
  }
  const colors = [theme.colors.lightBlue, theme.colors.color2];

  const labels = ["Количество пройденных консультации и первичных диагностик"];
  const datasets = Object.entries(data.completed).map(([label, value], i) => ({
    label: translateDiagnosticConsultation[label],
    data: [value],
    backgroundColor: colors[i % colors.length],
  }));

  return <DefaultBarChart title={title} labels={labels} datasets={datasets} />;
};

export default ConsultationsDiagnosticsCountBarChart;
