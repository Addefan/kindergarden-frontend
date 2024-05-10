import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import EmployeesChart from "@/components/employees_dashboard/EmployeesChart.jsx";

const EmployeesDashboardPage = () => (<>
  <MainWrapper>
    <EmployeesChart />
  </MainWrapper>
</>);

export default withAuthSecurity(EmployeesDashboardPage);