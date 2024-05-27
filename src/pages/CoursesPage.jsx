import NotifierProvider from "@/contexts/NotifierContext.jsx";
import { MainWrapper } from "@/components/shared/main_wrapper/styled.js";
import Courses from "@/components/courses/Courses.jsx";

const CoursesPage = () => {
  return (
    <NotifierProvider>
      <MainWrapper>
        <div className="container-fluid">
          <Courses />
        </div>
      </MainWrapper>
    </NotifierProvider>
  );
};

export default CoursesPage;
