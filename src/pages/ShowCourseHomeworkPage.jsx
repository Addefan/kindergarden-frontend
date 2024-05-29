import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { MainContent } from "@/components/shared/main_content/styled.js";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import ShowCourseHomework from "@/components/show_course_homework/ShowCourseHomework.jsx";

const ShowCourseHomeworkPage = () => {
  return (
    <MainWrapper>
      <MainContent>
        <ShowCourseHomework />
      </MainContent>
    </MainWrapper>
  );
};

export default withAuthSecurity(withRoutesRules(ShowCourseHomeworkPage));
