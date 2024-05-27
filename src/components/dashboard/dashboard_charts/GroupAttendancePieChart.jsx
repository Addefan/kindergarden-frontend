import PieChart from "@/components/UI/pie_chart/PieChart.jsx";
import { StatusEnum } from "@/utils/enums.js";

export const GroupAttendancePieChart = ({ groupAttendanceData }) => {
  const statusTooltips = Object.entries(StatusEnum).map(([key, value]) => [value, key.toLowerCase()]);
  const getLabelCache = () => {
    const cache = {};
    statusTooltips.forEach(([key, value]) => {
      cache[key] = `${key}: ${groupAttendanceData[value]?.count} (${groupAttendanceData[value]?.percentage})`;
    });
    return cache;
  };
  const labelCache = getLabelCache();

  const tooltip = {
    tooltip: {
      enabled: true,
      callbacks: {
        label(context) {
          return labelCache[context.label];
        },
      },
    },
  };

  return (
    <PieChart
      labels={Object.values(StatusEnum)}
      values={[groupAttendanceData.attended?.count, groupAttendanceData.not_attended?.count]}
      tooltip={tooltip}
    />
  );
};
