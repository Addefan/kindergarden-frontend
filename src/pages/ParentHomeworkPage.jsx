import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { MainContent } from "@/components/shared/main_content/styled.js";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import ParentHomework from "@/components/parent_homework/ParentHomework.jsx";

const ParentHomeworkPage = () => {
  return (
    <MainWrapper>
      <MainContent>
        <ParentHomework />
      </MainContent>
    </MainWrapper>
  );
};

export default withAuthSecurity(ParentHomeworkPage);
