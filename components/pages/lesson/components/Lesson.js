import React from "react";
import {Router} from "../../../../routes";
import {EDIT_LESSON, EDIT_LESSONS_HOMEWORK} from "../../../../config/routes";
import {SubTitle, Text, EditButton} from "../styled";

const Lesson = ({ lesson, homework, role }) => {
    const lessonId = lesson.id;

    const homeworkList = homework.length > 0 ? [homework.find((h) => h.lesson.id === lessonId)] : [];
    const homeworkId = (homeworkList.length > 0 && homeworkList[0] !== undefined) ? homeworkList[0].id : 0;

    const onLessonClick = () => {
        Router.pushRoute(EDIT_LESSON.name, { id: lessonId });
    }

    const onHomeworkClick = () => {
        Router.pushRoute(EDIT_LESSONS_HOMEWORK.name, { id: homeworkId, lessonId });
    }

    return (
        <div className="container-fluid">
            <div style={{ margin: '1.5rem 0'}}>
                <Text><SubTitle> Название: </SubTitle> {lesson.title} </Text>
                <Text><SubTitle> Цель занятия: </SubTitle> {lesson.purpose} </Text>
                <Text><SubTitle> Описание: </SubTitle> {lesson.description} </Text>
                <Text><SubTitle> Тип: </SubTitle> {lesson.is_individual ? "Индивидуальное" : "Групповое"} </Text>
                {lesson.is_individual ? (
                    <Text><SubTitle> Ребёнок: </SubTitle> {lesson?.child && lesson?.child[0].first_name} {lesson?.child && lesson?.child[0].last_name}</Text>
                ) : (
                    <Text><SubTitle> Группа: </SubTitle> {lesson?.group && lesson?.group[0].name} </Text>
                )}
                <Text><SubTitle> Дата проведения: </SubTitle> {lesson.start_date} </Text>
                <Text><SubTitle> Время: </SubTitle> {lesson.start_time} - {lesson.finish_time} </Text>
                <Text style={{ marginTop: '1rem'}}><SubTitle> Домашнее задание: </SubTitle></Text>
                {homeworkList?.map((h) => <Text><SubTitle> {h?.title} </SubTitle> {h?.description} </Text>)}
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