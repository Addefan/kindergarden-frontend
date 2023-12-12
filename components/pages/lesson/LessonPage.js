import React from "react";
import withAuthSecurity from "hocs/withAuthSecurity";
import Header from "components/shared/moleculs/Header";
import Breadcrumbs from "components/shared/atoms/Breadcrumbs";
import Loader from "components/shared/atoms/Loader";
import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";
import { MainContent } from "components/pages/kid/components/LeftUserInfo/styled";
import { SHOW_SCHEDULE } from "config/routes";
import { useLesson, useOOD } from "hooks/state/lessons";
import { useHomeworks } from "hooks/state/homework";
import Lesson from "./components/Lesson";
import OODForm from "./components/OODForm";

const LessonPage = ({ query }) => {
  const { id } = query;
  const { lesson, isLoading: isLessonLoading } = useLesson({ id });
  const { homeworks, isLoading: isHomeworkLoading } = useHomeworks();
  const { OOD, isLoading: isAreasLoading } = useOOD({ lessonId: id });

  const role = localStorage.getItem("role");

  const breadcrumbs = [
    {
      name: "Назад к расписанию",
      url: SHOW_SCHEDULE.name,
    },
  ];

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <div className="container-fluid">
            <Breadcrumbs links={breadcrumbs} />
            {!isLessonLoading && !isHomeworkLoading && !isAreasLoading ? (
              <>
                <Lesson lesson={lesson} homework={homeworks} role={role} OOD={OOD} />
                {role !== "parent" && <OODForm lessonId={id} />}
              </>
            ) : (
              <Loader />
            )}
          </div>
        </MainContent>
      </MainWrapper>
    </>
  );
};

export default withAuthSecurity(LessonPage);
