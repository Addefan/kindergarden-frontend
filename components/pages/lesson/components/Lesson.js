import React from "react";
import {Router} from "routes";
import {EDIT_LESSON, EDIT_LESSONS_HOMEWORK} from "config/routes";
import {SubTitle, Text, EditButton, MainText} from "../styled";

const Lesson = ({ lesson, homework, role, OOD }) => {
    const lessonId = lesson.id;

    const homeworkList = homework.length > 0 ? [homework.find((h) => h.lesson.id === lessonId)] : [];
    const homeworkId = (homeworkList.length > 0 && homeworkList[0] !== undefined) ? homeworkList[0].id : 0;

    // TODO переделать в ссылки, оставив дизайн таким же
    const onLessonClick = () => {
        Router.pushRoute(EDIT_LESSON.name, { id: lessonId });
    }

    const onHomeworkClick = () => {
        Router.pushRoute(EDIT_LESSONS_HOMEWORK.name, { id: homeworkId, lessonId });
    }

    return (
        <div className="container-fluid">
            <div style={{ margin: '1.5rem 0'}}>
                <MainText ><SubTitle> Название: </SubTitle> {lesson.title} </MainText>
                <Text><SubTitle> Описание: </SubTitle> {lesson.description} </Text>
                <Text><SubTitle> Тип: </SubTitle> {lesson.is_individual ? "Индивидуальное" : "Групповое"} </Text>
                {lesson.is_individual ? (
                    <Text><SubTitle> Ребёнок: </SubTitle> {lesson?.child && lesson?.child.first_name} {lesson?.child && lesson?.child.last_name}</Text>
                ) : (
                    <Text><SubTitle> Группа: </SubTitle> {lesson?.group && lesson?.group.name} </Text>
                )}
                <Text><SubTitle> Дата проведения: </SubTitle> {lesson.start_date} </Text>
                <Text><SubTitle> Время: </SubTitle> {lesson.start_time} - {lesson.finish_time} </Text>
                <MainText style={{ marginTop: '1rem'}}><SubTitle> Домашнее задание: </SubTitle></MainText>
                {homeworkList?.map((h) => <Text><SubTitle> {h?.title} </SubTitle> {h?.description} </Text>)}
            </div>
            <div style={{ margin: '1.5rem 0'}}>
                <MainText style={{ marginTop: '1rem', marginBottom: '1rem'}}><SubTitle> Образовательная область: </SubTitle>{lesson?.educational_area?.title}</MainText>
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
                        <Text><SubTitle> Используемая литература (автор, название, № ООД, страница): </SubTitle></Text>
                        <Text style={{ marginBottom: '1rem'}}>{o.literature}</Text>
                    </>
                ))}
            </div>
            {role !== 'parent' && (
                <>
                    <EditButton type="submit" onClick={() => onLessonClick()}> Редактировать занятие </EditButton>
                    <EditButton type="submit" onClick={() => onHomeworkClick()}> Изменить ДЗ </EditButton>
                </>
            )}

        </div>
    )
}

export default Lesson;