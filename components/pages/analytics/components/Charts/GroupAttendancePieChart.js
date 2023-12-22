import React from "react";
import PieChart from "../../../../shared/atoms/PieChart/PieChart";
import { StatusEnum } from "../../data";

export const GroupAttendancePieChart = ({ groupAttendanceData }) => {
  const tooltip = {
    tooltip: {
      enabled: true,
      callbacks: {
        label(context) {
          // eslint-disable-next-line no-restricted-syntax
          for (const [key, value] of Object.entries(StatusEnum).map((item) => [item[0].toLowerCase(), item[1]])) {
            if (value === context.label) {
              return `${context.label}: ${groupAttendanceData[key].count} (${groupAttendanceData[key].percentage})`;
            }
          }
          return ``;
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
