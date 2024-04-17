import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import LogoutButton from "@/components/UI/buttons/LogoutButton/LogoutButton.jsx";

import { MainContent } from "@/components/shared/main_content/styled.js";
import EmployeeProfileWrapper from "@/components/profile/employee_profile_wrapper/EmployeeProfileWrapper.jsx";
import SuperadminProfileWrapper from "@/components/profile/superadmin_profile_wrapper/SuperadminProfileWrapper.jsx";
import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import ParentProfileWrapper from "@/components/profile/parent_profile_wrapper/ParentProfileWrapper.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";

const ProfilePage = () => {
  const { role } = useContext(AuthContext);

  const renderProfile = () => {
    switch (role) {
      case "parent": {
        return (
          <MainContent>
            <ParentProfileWrapper />
          </MainContent>
        );
      }
      case "superuser": {
        return <SuperadminProfileWrapper />;
      }
      default: {
        return <EmployeeProfileWrapper role={role} />;
      }
    }
  };

  return (
    <>
      <MainWrapper>
        <MainContent>
          <LogoutButton />
          {renderProfile()}
        </MainContent>
      </MainWrapper>
    </>
  );
};

export default withAuthSecurity(ProfilePage);
