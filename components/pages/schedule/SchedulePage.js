import React, {useState} from "react";
import Header from 'components/shared/moleculs/Header';
import moment from "moment";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from '@fullcalendar/daygrid';
import {EditButton, CalendarStyle} from "./styled";
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import {MainWrapper} from "../../shared/atoms/MainWrapper/styled";
import NotifierProvider from "../../../contexts/NotifierContext";
import Notifier from "../../shared/atoms/Notifier";
import {Router} from "../../../routes";
import {EDIT_LESSON, SHOW_LESSON} from "../../../config/routes";
import {useLessons} from "../../../hooks/state/lessons";


const SchedulePage = () => {
    const role = localStorage.getItem("role");

    const [currentDate, setCurrentDate] = useState(moment().format('YYYY-MM-DD'));
    const { lessons: data } = useLessons();

    const getEvents = () => {
        if (typeof data !== 'undefined') {

            return data.map(({id, title, start_date, start_time, finish_time, is_individual}) =>
                ({
                id,
                title,
                start: `${start_date}T${start_time}`,
                end: `${start_date}T${finish_time}`,
                backgroundColor: is_individual ? '#115590' : '#f7782f',
            }))
        }
        return [];
    }

    const events = [...getEvents()];

    const onEventClick = (event) => {
        if (event.event.id) {
          Router.pushRoute(SHOW_LESSON.name, { id: event.event.id });
        }
      }

    const onNewLessonClick = () => {
        Router.pushRoute(EDIT_LESSON.name, { id: 0 });
      }
    
    return (
        <NotifierProvider>
          <Header />
          <MainWrapper>
              <div className="container-fluid">
                  {role !== 'parent' &&
                    <EditButton type="submit" onClick={() => onNewLessonClick()}> Добавить занятие </EditButton>
                  }
                  <CalendarStyle>
                      <FullCalendar
                        initialDate={currentDate}
                        plugins={[ dayGridPlugin ]}
                        eventClick={onEventClick}
                        events={events}
                        initialView="dayGridWeek"
                        locale="ru"
                        firstDay={1}
                        buttonText={{
                          today: "Сегодня",
                        }}
                        datesSet={(dateInfo) => {
                          setCurrentDate(moment(dateInfo.view.getCurrentData().currentDate).format('YYYY-MM-DD'))
                        }}
                        height={550}
                        eventTimeFormat={{
                          hour: '2-digit',
                          minute: '2-digit',
                        }}
                        displayEventEnd
                        eventDisplay="block"
                      />
                  </CalendarStyle>


              </div>
          </MainWrapper>
        <Notifier />
        </NotifierProvider>
    )
    
}

export default withRoutesRules(withAuthSecurity(SchedulePage));