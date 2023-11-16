import React, {useEffect, useMemo, useState} from "react";
import Header from 'components/shared/moleculs/Header';
import moment from "moment";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from '@fullcalendar/timegrid';
import withRoutesRules from "hocs/withRoutesRules";
import withAuthSecurity from "hocs/withAuthSecurity";
import {MainWrapper} from "components/shared/atoms/MainWrapper/styled";
import NotifierProvider from "contexts/NotifierContext";
import Notifier from "components/shared/atoms/Notifier";
import {Router} from "routes";
import {EDIT_LESSON, SHOW_LESSON} from "config/routes";
import {useLessons, useSpecialistLessons} from "hooks/state/lessons";
import {EditButton, CalendarStyle, CheckBox} from "./styled";
import {useSpecialist} from "../../../hooks/state/employee";
import {Button, Form} from "react-bootstrap";
import Loader from "../../shared/atoms/Loader";


const SchedulePage = () => {
    const [flagSpecialistLessons, setFlagSpecialistLessons] = useState(false)
    const [showLessons, setShowLessons] = useState([])
    const role = localStorage.getItem("role");
    const [currentDate, setCurrentDate] = useState(moment().format('YYYY-MM-DD'));
    const { lessons: data, isLoading: allLessonsLoading} = useLessons();
    const {specialist, specialistLoading, hasData } = useSpecialist();
    const { lessons: specLessons, isLoading: specLessonsLoading} = useSpecialistLessons({specialistId: specialist.id});

    useEffect(() => {
        setShowLessons(data)
    }, [data]);

    const changeLessons = () => {
        if (flagSpecialistLessons) {
            setShowLessons(data)
        }
        else {
            setShowLessons(specLessons)
        }
        setFlagSpecialistLessons(!flagSpecialistLessons)
    }

    const getEvents = () => {
        if (typeof showLessons !== 'undefined') {

            return showLessons.map((lesson) =>
                ({
                    id: lesson.id,
                    title: `${lesson.title} (${lesson.is_individual ? (`${lesson.child.first_name} ${lesson.child.last_name}`) : lesson.group.name})`,
                    start: `${lesson.start_date}T${lesson.start_time}`,
                    end: `${lesson.start_date}T${lesson.finish_time}`,
                    backgroundColor: lesson.is_individual ? '#115590' : '#965EBC',
                }))
        }
        return [];
    }

    const events = [...getEvents()];

    const onEventClick = (event) => {
        if (event.event.id) {
            Router.pushRoute(SHOW_LESSON.name, {id: event.event.id});
        }
    }

    const onNewLessonClick = () => {
        Router.pushRoute(EDIT_LESSON.name, {id: 0});
    }
    console.log(allLessonsLoading, specLessonsLoading)

    return (
        <NotifierProvider>
            <Header/>
            <MainWrapper>
                {(specialistLoading || allLessonsLoading || specLessonsLoading) ? <Loader/> :
                <div className="container-fluid">
                    {role !== 'parent' &&
                        <div className="d-flex flex-row align-items-center mb-3">
                            <Button></Button>
                            <EditButton type="submit" onClick={() => onNewLessonClick()}> Добавить занятие </EditButton>
                            {role === 'specialist' &&
                                <Form>
                                    <CheckBox className="ms-3">
                                        <Form.Check type="checkbox" id={`default-checkbox`} label="Показать мои уроки"
                                                    checked={flagSpecialistLessons}
                                                    onChange={changeLessons}/>
                                    </CheckBox>
                                </Form>}
                        </div>
                    }
                    <CalendarStyle>
                        <FullCalendar
                            initialDate={currentDate}
                            plugins={[timeGridPlugin]}
                            eventClick={onEventClick}
                            events={events}
                            initialView="timeGridWeek"
                            locale="ru"
                            firstDay={1}
                            buttonText={{
                                today: "Сегодня",
                            }}
                            datesSet={(dateInfo) => {
                                setCurrentDate(moment(dateInfo.view.getCurrentData().currentDate).format('YYYY-MM-DD'))
                            }}
                            slotMinTime="09:00:00"
                            slotMaxTime="18:00:00"
                            slotDuration="00:05:00"
                            views={{
                                timeGridWeek: {
                                    dayHeaderFormat: {weekday: 'long', day: 'numeric', month: 'long',},
                                }
                            }}
                            allDaySlot={false}
                            height={550}
                            eventTimeFormat={{
                                hour: '2-digit',
                                minute: '2-digit',
                            }}
                            displayEventEnd

                        />
                    </CalendarStyle>

                </div>}
            </MainWrapper>
            <Notifier/>
        </NotifierProvider>
    )

}

export default withRoutesRules(withAuthSecurity(SchedulePage));