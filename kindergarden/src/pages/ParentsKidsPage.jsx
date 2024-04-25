import React from "react";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { MainContent } from "@/components/shared/main_content/styled.js";
import KidsAttendance from "@/components/parent_kids/KidsAttendance.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";

const ParentsKidsPage = () => {
  return (
    <MainWrapper>
      <MainContent>
        <KidsAttendance />
      </MainContent>
    </MainWrapper>
  );
};

export default withRoutesRules(withAuthSecurity(ParentsKidsPage));