import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import { MainContent } from "@/components/shared/main_content/styled.js";
import EditLesson from "@/components/edit_lesson/EditLesson.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import { useSearchParams } from "react-router-dom";

const EditLessonPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  return (
    <MainWrapper>
      <MainContent>
        <EditLesson query={{id: searchParams.get("id")}} />
      </MainContent>
    </MainWrapper>
  )
}

export default withAuthSecurity(withRoutesRules(EditLessonPage));