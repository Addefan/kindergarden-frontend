import React from "react";
import PieChart from "../../../../shared/atoms/PieChart/PieChart";

const CertificationsPieChart = ({employeesPedagogicalCertification}) => (
    <PieChart title='Категориальный уровень педагогов'
              labels={employeesPedagogicalCertification.labels}
              values={employeesPedagogicalCertification.values}/>)
export default CertificationsPieChart;