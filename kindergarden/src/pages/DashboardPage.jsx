import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import DashboardContent from "@/components/dashboard/DashboardContent/DashboardContent.jsx";

const DashboardPage = () => {
  return (
    <>
      <MainWrapper>
        <DashboardContent data={data} groups={groups} />
      </MainWrapper>
    </>
  );
};

export default withAuthSecurity(DashboardPage);
