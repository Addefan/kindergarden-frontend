import { Wrapper } from "@/components/employees_dashboard/styled.js";
import PieChart from "@/components/UI/pie_chart/PieChart.jsx";
import KidsVisitingChart from "@/components/employees_dashboard/KidsVisitingChart.jsx";
import {
  AgeLevel,
  CategoryLevel,
  dataCountInYear,
  EducationLevel,
  ExperienceLevel,
  StaffingLevel,
} from "@/utils/employeesChartsData.js";

const EmployeesChart = () => (
  <Wrapper>
    <Wrapper>
      <PieChart title={CategoryLevel.title} labels={CategoryLevel.labels} values={CategoryLevel.values} />
      <KidsVisitingChart title="" data={dataCountInYear} />
    </Wrapper>
    <Wrapper>
      <PieChart title={EducationLevel.title} labels={EducationLevel.labels} values={EducationLevel.values} />
      <KidsVisitingChart title="" data={dataCountInYear} />
    </Wrapper>
    <Wrapper>
      <PieChart title={StaffingLevel.title} labels={StaffingLevel.labels} values={StaffingLevel.values} />
      <KidsVisitingChart title="" data={dataCountInYear} />
    </Wrapper>
    <Wrapper>
      <PieChart title={CategoryLevel.title} labels={CategoryLevel.labels} values={CategoryLevel.values} />
      <KidsVisitingChart title="" data={dataCountInYear} />
    </Wrapper>
    <Wrapper>
      <PieChart title={AgeLevel.title} labels={AgeLevel.labels} values={AgeLevel.values} />
      <KidsVisitingChart title="" data={dataCountInYear} />
    </Wrapper>
    <Wrapper>
      <PieChart title={ExperienceLevel.title} labels={ExperienceLevel.labels} values={ExperienceLevel.values} />
      <KidsVisitingChart title="" data={dataCountInYear} />
    </Wrapper>
  </Wrapper>
);

export default EmployeesChart;
