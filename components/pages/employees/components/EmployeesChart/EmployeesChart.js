import React from 'react';
import PieChart from 'components/shared/atoms/PieChart/PieChart';
import { CategoryLevel, EducationLevel, StaffingLevel, AgeLevel, ExperienceLevel, dataCountInYear } from 'config/employeesChartsData';
import KidsVisitingChart from 'components/pages/kids/dashboards/KidsVisitingChart';
import { Wrapper } from './styled';

const EmployeesChart = ({employeesPedagogicalCertification}) => (
  <Wrapper>
    <Wrapper>
      <PieChart title={'Категориальный уровень педагогов'}
                labels={employeesPedagogicalCertification.labels}
                values={employeesPedagogicalCertification.values} />
      {/*<KidsVisitingChart title="" data={dataCountInYear}/>*/}
    </Wrapper>
  {/*  <Wrapper>*/}
  {/*    <PieChart title={EducationLevel.title} labels={EducationLevel.labels} values={EducationLevel.values} />*/}
  {/*    <KidsVisitingChart title="" data={dataCountInYear}/>*/}
  {/*  </Wrapper>*/}
  {/*  <Wrapper>*/}
  {/*    <PieChart title={StaffingLevel.title} labels={StaffingLevel.labels} values={StaffingLevel.values} />*/}
  {/*    <KidsVisitingChart title="" data={dataCountInYear}/>*/}
  {/*  </Wrapper>*/}
  {/*  <Wrapper>*/}
  {/*  <PieChart title={CategoryLevel.title} labels={CategoryLevel.labels} values={CategoryLevel.values} />*/}
  {/*  <KidsVisitingChart title="" data={dataCountInYear}/>*/}
  {/*</Wrapper>*/}
  {/*  <Wrapper>*/}
  {/*    <PieChart title={AgeLevel.title} labels={AgeLevel.labels} values={AgeLevel.values} />*/}
  {/*    <KidsVisitingChart title="" data={dataCountInYear}/>*/}
  {/*  </Wrapper>*/}
  {/*  <Wrapper>*/}
  {/*    <PieChart title={ExperienceLevel.title} labels={ExperienceLevel.labels} values={ExperienceLevel.values} />*/}
  {/*    <KidsVisitingChart title="" data={dataCountInYear}/>*/}
  {/*  </Wrapper>*/}
  </Wrapper>
)

export default EmployeesChart;