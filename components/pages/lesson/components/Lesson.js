import React from "react";
import {Link} from "../../../../routes";
import {EDIT_LESSON, EDIT_LESSONS_HOMEWORK} from "../../../../config/routes";
import {EditButton} from "../../schedule/styled";
import {SubTitle, Text} from "../../../shared/moleculs/LineInfoCard/styled";

const Lesson = ({ lesson, homework, role }) => {
    const lessonId = lesson.id;

    return (
        <div className="container-fluid">
            {role !== 'parent' && (
                <>
                    <Link passHref route={EDIT_LESSON.name} params={{ lessonId }}>
                        <EditButton type="submit"> Редактировать занятие </EditButton>
                    </Link>
                    <Link passHref route={EDIT_LESSONS_HOMEWORK.name} params={{ lessonId }}>
                        <EditButton type="submit"> Добавить или редактировать домашнее задание </EditButton>
                    </Link>

                </>
            )}
            <Text><SubTitle> Название: </SubTitle> {lesson.title} </Text>
            <Text><SubTitle> Описание: </SubTitle> {lesson.description} </Text>
            <Text><SubTitle> Тип: </SubTitle> {lesson.is_individual ? "Индивидуальное" : "Групповое"} </Text>
            {lesson.group ? (
                <Text><SubTitle> Группа: </SubTitle> {lesson.group} </Text>
            ) : (
                <Text><SubTitle> Ребёнок: </SubTitle> {lesson.child} </Text>
            )}
            <Text><SubTitle> Дата проведения: </SubTitle> {lesson.start_date} </Text>
            <Text><SubTitle> Время: </SubTitle> {lesson.start_time} - {lesson.finish_time} </Text>
            <Text><SubTitle> Домашнее задание: </SubTitle></Text>
            {homework?.map((h) => <Text><SubTitle> {h.title} </SubTitle> {h.description} </Text>)}

        </div>
    )
}

export default Lesson;