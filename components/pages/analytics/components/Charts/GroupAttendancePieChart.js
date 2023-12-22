import React from "react";
import PieChart from "../../../../shared/atoms/PieChart/PieChart";
import { StatusEnum } from "../../data";

export const GroupAttendancePieChart = ({ groupAttendanceData }) => {
  const statusTooltips = Object.entries(StatusEnum).map(([key, value]) => [value, key.toLowerCase()]);
  const getLabelCache = () => {
    const cache = {};
    statusTooltips.forEach(([key, value]) => {
      cache[key] = `${key}: ${groupAttendanceData[value].count} (${groupAttendanceData[value].percentage})`;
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
      title="Посещаемость детей"
      labels={Object.values(StatusEnum)}
      values={[groupAttendanceData.attended.count, groupAttendanceData.not_attended.count]}
      tooltip={tooltip}
    />
  );
};
