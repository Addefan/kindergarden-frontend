import { useParams, useSearchParams } from "react-router-dom";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { MainContent } from "@/components/shared/main_content/styled.js";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import EditLessonHomework from "@/components/edit_lesson_homework/EditLessonHomework.jsx";

const EditLessonHomeworkPage = () => {
  const params = useParams();
  const [searchParams] = useSearchParams();
  return (
    <MainWrapper>
      <MainContent>
        <EditLessonHomework
          query={{
            ...params,
            lessonId: searchParams.get("lessonId"),
          }}
        />
      </MainContent>
    </MainWrapper>
  );
};

export default withAuthSecurity(withRoutesRules(EditLessonHomeworkPage));
