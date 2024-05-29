import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { MainContent } from "@/components/shared/main_content/styled.js";
import EditCourseHomework from "@/components/edit_course_homework/EditCourseHomework.jsx";

const EditCourseHomeworkPage = () => {
  return (
    <MainWrapper>
      <MainContent>
        <EditCourseHomework />
      </MainContent>
    </MainWrapper>
  );
};

export default withAuthSecurity(withRoutesRules(EditCourseHomeworkPage));
