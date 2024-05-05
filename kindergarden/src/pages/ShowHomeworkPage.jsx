import React from "react";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { MainContent } from "@/components/shared/main_content/styled.js";

const ShowHomeworkPage = () => {
  return (
    <MainWrapper>
      <MainContent>
        <ShowHomework />
      </MainContent>
    </MainWrapper>
  );
};

export default withAuthSecurity(withRoutesRules(ShowHomeworkPage));