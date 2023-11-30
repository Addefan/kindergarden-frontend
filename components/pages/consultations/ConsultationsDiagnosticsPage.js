import React, {useEffect, useState} from 'react';
import Header from 'components/shared/moleculs/Header';
import moment from "moment/moment";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import NotifierProvider from "../../../contexts/NotifierContext";
import {MainWrapper} from "../../shared/atoms/MainWrapper/styled";
import Loader from "../../shared/atoms/Loader";
import Notifier from "../../shared/atoms/Notifier";
import {useAllConsultationsDiagnostics, useFilterConsultationsDiagnostics} from "../../../hooks/state/consultations";
import SpecialistConsultationsCheckButton from "./components/pageComponents/SpecialistConsultationsCheckButton";
import {CalendarStyle, EditButton} from "./styled";
import EventsFilter from "./components/pageComponents/EventsFilter";
import ModalConsultationInfo from "./components/pageComponents/ModalConsultationInfo";
import EditEventModal from "./components/EditEventModal";
import theme from "../../../public/styles/theme";
import {PARENT, EMPLOYEE} from "../../../roles/rolesMap"

const ConsultationsDiagnosticsPage = () => {
    const role = localStorage.getItem("role");
    const [currentDate, setCurrentDate] = useState(moment().format('YYYY-MM-DD'));
    const {data, isLoading: allConsultationsDiagnosticsIsLoading} = useAllConsultationsDiagnostics();
    const [consultationsDiagnosticsToShow, setConsultationsDiagnosticsToShow] = useState([])
    const [filter, setFilter] = useState('all')
    const [showModalForm, setShowModalForm] = useState(false)
    const [calendarEventToShow, setCalendarEventToShow] = useState({})
    const sortedEvents = useFilterConsultationsDiagnostics(consultationsDiagnosticsToShow, filter)


    useEffect(() => {
        setConsultationsDiagnosticsToShow(data)
    }, [data]);

    const getEvents = () => sortedEvents?.map((element) =>
        ({
            id: element.id,
            title: `${element.full_name}`,
            start: `${element.start_time}`,
            end: `${element.end_time}`,
            type: `${element.type}`,
            backgroundColor: element.type === 'consultation' ? theme.colors.darkBlue : theme.colors.color1,
        })) ?? []

    const events = [...getEvents()];

    const onEventClick = (calendarEvent) => {
        setShowModalForm(true)
        setCalendarEventToShow(calendarEvent.event)

    }
    const closeModalForm = (setCloseFunction) => {
        setCloseFunction(false)
        setCalendarEventToShow({})
    }
    const onOpenDiagnosticsPage = () => {
        // TODO open diagnostic page to set time
    }
    return (
        <NotifierProvider>
            <Header/>
            <MainWrapper>
                {allConsultationsDiagnosticsIsLoading ? <Loader/> :
                    <div className="container-fluid">
                        {role !== PARENT &&
                            <div className="d-flex flex-column">
                                <div className="d-flex flex-row align-items-center mb-3">
                                    <EditButton type="submit" onClick={() => onOpenDiagnosticsPage()}> Заявки на
                                        диганостику </EditButton>
                                    <EventsFilter filter={filter} setFilter={setFilter}/>
                                </div>
                                {role === EMPLOYEE &&
                                    <SpecialistConsultationsCheckButton allConsultationsDiagnostics={data} setShowConsultationsDiagnostics={setConsultationsDiagnosticsToShow}/>
                                }
                            </div>
                        }
                        <ModalConsultationInfo
                                title="Информация о мероприятии"
                                handleClose={() => closeModalForm(setShowModalForm)}
                                size="lg"
                                show={showModalForm}>
                            <EditEventModal calendarEvent={calendarEventToShow} closeModalForm={() => closeModalForm(setShowModalForm)}/>
                        </ModalConsultationInfo>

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
                                slotMinTime="07:00:00"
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

};

export default withRoutesRules(withAuthSecurity(ConsultationsDiagnosticsPage));