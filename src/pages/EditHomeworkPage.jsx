import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { MainContent } from "@/components/shared/main_content/styled.js";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import EditHomework from "@/components/edit_homework/EditHomework.jsx";

const EditHomeworkPage = () => {
  return (
    <MainWrapper>
      <MainContent>
        <EditHomework />
      </MainContent>
    </MainWrapper>
  );
};

export default withAuthSecurity(withRoutesRules(EditHomeworkPage));
