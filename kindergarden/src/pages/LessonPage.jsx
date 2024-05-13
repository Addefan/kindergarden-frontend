import Lesson from "@/components/lesson/Lesson.jsx";
import { MainContent } from "@/components/shared/main_content/styled.js";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { useParams } from "react-router-dom";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";

const LessonPage = () => {
  const params = useParams();

  return (
    <MainWrapper>
      <MainContent>
        <Lesson query={params} />
      </MainContent>
    </MainWrapper>
  );
};

export default withAuthSecurity(LessonPage);
