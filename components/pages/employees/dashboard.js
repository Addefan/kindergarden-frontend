import React from "react";
import withAuthSecurity from "hocs/withAuthSecurity";

import Header from "components/shared/moleculs/Header";
import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";
import EmployeesChart from "./components/EmployeesChart/EmployeesChart";

const EmployeesDashboardPage = () => (
  <>
    <Header />
    <MainWrapper>
      <EmployeesChart />
    </MainWrapper>
  </>
);

export default withAuthSecurity(EmployeesDashboardPage);
