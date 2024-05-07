
import { EDIT_LESSON,
  // TODO refactor
  // EDIT_LESSONS_HOMEWORK,
  SHOW_SCHEDULE } from "@/router/index.jsx";
import Alert from "react-bootstrap/Alert";
import { SubTitle, Text, EditButton, MainText } from "@/components/lesson/styled.js";
import ButtonSpinner from "@/components/UI/spinner/ButtonSpinner.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { deleteLessonApi } from "@/api/action/lessons.js";
import { createSearchParams, Link, useNavigate } from "react-router-dom";

const LessonComponent = ({ lesson, homework, role, OOD }) => {
  const lessonId = lesson.id;

  const homeworkList = homework.length > 0 ? [homework.find((h) => h.lesson.id === lessonId)] : [];
  const homeworkId = homeworkList.length > 0 && homeworkList[0] !== undefined ? homeworkList[0].id : 0;

  const navigate = useNavigate();
  const [deleteLesson, isDeleteLoading, isDeleteError] = useLoaderAndErrors(deleteLessonApi);

  const onDeleteLesson = async () => {
    await deleteLesson({ id: lessonId });

    if (!isDeleteLoading && !isDeleteError) {
      navigate(SHOW_SCHEDULE.path);
    }
  };

  return (
    <div className="container-fluid">
      <div style={{ margin: "1.5rem 0" }}>
        <MainText>
          <SubTitle> Название: </SubTitle> {lesson.title}
        </MainText>
        <Text>
          <SubTitle> Описание: </SubTitle> {lesson.description}
        </Text>
        <Text>
          <SubTitle> Тип: </SubTitle> {lesson.is_individual ? "Индивидуальное" : "Групповое"}
        </Text>
        {lesson.is_individual ? (
          <Text>
            <SubTitle> Ребёнок: </SubTitle> {lesson?.child && lesson?.child.first_name}
            {lesson?.child && lesson?.child.last_name}
          </Text>
        ) : (
          <Text>
            <SubTitle> Группа: </SubTitle> {lesson?.group && lesson?.group.name}
          </Text>
        )}
        <Text>
          <SubTitle> Дата проведения: </SubTitle> {lesson.start_date}
        </Text>
        <Text>
          <SubTitle> Время: </SubTitle> {lesson.start_time} - {lesson.finish_time}
        </Text>
        <MainText style={{ marginTop: "1rem" }}>
          <SubTitle> Домашнее задание: </SubTitle>
        </MainText>
        {homeworkList?.map((h) => (
          <Text key={h?.id}>
            <SubTitle> {h?.title} </SubTitle> {h?.description}
          </Text>
        ))}
      </div>
      <div style={{ margin: "1.5rem 0" }}>
        <MainText style={{ marginTop: "1rem", marginBottom: "1rem" }}>
          <SubTitle> Образовательная область: </SubTitle>
          {lesson?.educational_area?.title}
        </MainText>
        {OOD?.map((o) => (
          <>
            <Text>
              <SubTitle> Цель организованной образовательной деятельности (ООД): </SubTitle>
              {o.purpose}
            </Text>
            <Text>
              <SubTitle> Название организованной образовательной деятельности (ООД): </SubTitle>
              {o.title}
            </Text>
            <Text>
              <SubTitle> Тема организованной образовательной деятельности (ООД): </SubTitle>
              {o.theme}
            </Text>
            <Text>
              <SubTitle> Используемая литература (автор, название, № ООД, страница): </SubTitle>
            </Text>
            <Text style={{ marginBottom: "1rem" }}>{o.literature}</Text>
          </>
        ))}
      </div>
      {role !== "parent" && (
        <>
          {isDeleteError && <Alert variant="danger">Произошла ошибка при удалении</Alert>}
          <Link to={
            {pathname: EDIT_LESSON.path,
              search: `?${createSearchParams({ id: lessonId })}`
            }
          }>
            <EditButton type="button">Редактировать занятие</EditButton>
          </Link>
          <Link to={
            {
              pathname: "http://localhost"
              // EDIT_LESSONS_HOMEWORK.path
              ,
              search: `?${createSearchParams({ id: homeworkId, lessonId })}`
            }
          }>
            <EditButton type="button">Изменить ДЗ</EditButton>
          </Link>
          <EditButton type="button" onClick={onDeleteLesson} disabled={isDeleteLoading}>
            <ButtonSpinner isLoading={isDeleteLoading} />
            Удалить занятие
          </EditButton>
        </>
      )}
    </div>
  );
};

export default LessonComponent;
