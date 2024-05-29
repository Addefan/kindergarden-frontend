import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { MainContent } from "@/components/shared/main_content/styled.js";
import ShowHomework from "@/components/show_homework/ShowHomework.jsx";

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
