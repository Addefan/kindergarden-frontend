import React from "react";
import PieChart from "../../../../shared/atoms/PieChart/PieChart";
import { StatusEnum } from "../../data";

export const GroupAttendancePieChart = ({ groupAttendanceData }) => (
  <PieChart
    title="Аналитика посещения детей"
    labels={Object.values(StatusEnum)}
    values={[groupAttendanceData.attended.count, groupAttendanceData.not_attended.count]}
  />
);
