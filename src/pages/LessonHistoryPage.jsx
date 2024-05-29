import NotifierProvider from "@/contexts/NotifierContext.jsx";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import LessonHistory from "@/components/lesson_history/LessonHistory.jsx";

const LessonHistoryPage = () => {
  return (
    <NotifierProvider>
      <MainWrapper>
        <LessonHistory />
      </MainWrapper>
    </NotifierProvider>
  );
};

export default withRoutesRules(withAuthSecurity(LessonHistoryPage));
