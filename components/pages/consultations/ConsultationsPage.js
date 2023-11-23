import React, {useEffect, useState} from 'react';
import Header from 'components/shared/moleculs/Header';
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import moment from "moment/moment";
import NotifierProvider from "../../../contexts/NotifierContext";
import {MainWrapper} from "../../shared/atoms/MainWrapper/styled";
import Loader from "../../shared/atoms/Loader";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import Notifier from "../../shared/atoms/Notifier";
import {useAllConsultationsDiagnostics, useFilterConsultationsDiagnostics} from "../../../hooks/state/consultations";
import SpecialistConsultationsCheckButton from "./components/SpecialistConsultationsCheckButton";
import {CalendarStyle, EditButton} from "./styled";
import EventsFilter from "./components/EventsFilter";

const ConsultationsPage = () => {
    const role = localStorage.getItem("role");
    const [currentDate, setCurrentDate] = useState(moment().format('YYYY-MM-DD'));
    const {data, isLoading: allConsultationsDiagnosticsIsLoading} = useAllConsultationsDiagnostics();
    const [showConsultationsDiagnostics, setShowConsultationsDiagnostics] = useState([])
    const [filter, setFilter] = useState('all')
    const [showModalForm, setShowModalForm] = useState(false)
    const sortedEvents = useFilterConsultationsDiagnostics(showConsultationsDiagnostics, filter)


    useEffect(() => {
        setShowConsultationsDiagnostics(data)
    }, [data]);


    const getEvents = () => {
        if (typeof sortedEvents !== 'undefined') {
            return sortedEvents.map((element) =>
                ({
                    id: element.id,
                    title: `${element.full_name}`,
                    start: `${element.start_time}`,
                    end: `${element.end_time}`,
                    backgroundColor: element.type === 'consultation' ? '#115590' : '#965EBC',
                }))
        }
        return [];
    }

    const events = [...getEvents()];

    const onEventClick = (event) => {
    //     TODO modal window to show event (event in arg is not JS event)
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
                        {role !== 'parent' &&
                            <div className="d-flex flex-column">
                                <div className="d-flex flex-row align-items-center mb-3">
                                    <EditButton type="submit" onClick={() => onOpenDiagnosticsPage()}> Заявки на
                                        диганостику </EditButton>
                                    <EventsFilter filter={filter} setFilter={setFilter}/>
                                </div>
                                {role === 'specialist' &&
                                    <SpecialistConsultationsCheckButton allConsultationsDiagnostics={data} setShowConsultationsDiagnostics={setShowConsultationsDiagnostics}/>
                                }
                            </div>
                        }
                        <MyModal title={"Информация о событии"}
                                 handleClose={() => closeModalForm(setShowModalForm)}
                                 size="lg"
                                 show={showModalForm}>
                            <FormCreateConsultation aheadModalForm={aheadModalForm}/>
                        </MyModal>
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

export default withRoutesRules(withAuthSecurity(ConsultationsPage));