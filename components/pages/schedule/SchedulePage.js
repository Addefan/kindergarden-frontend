import React, {useState} from "react";
import Header from 'components/shared/moleculs/Header';
import moment from "moment";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from '@fullcalendar/timegrid';
// import {Form} from "react-bootstrap";
import withRoutesRules from "hocs/withRoutesRules";
import withAuthSecurity from "hocs/withAuthSecurity";
import {MainWrapper} from "components/shared/atoms/MainWrapper/styled";
import NotifierProvider from "contexts/NotifierContext";
import Notifier from "components/shared/atoms/Notifier";
import {Router} from "routes";
import {EDIT_LESSON, SHOW_LESSON} from "config/routes";
import {useLessons} from "hooks/state/lessons";
import {EditButton, CalendarStyle} from "./styled";
// import {StyledButton} from "../homework/components/TaskForm/styled";


const SchedulePage = () => {
    const role = localStorage.getItem("role");

    const [currentDate, setCurrentDate] = useState(moment().format('YYYY-MM-DD'));
    // const [dateToMove, setDateToMove] = useState(currentDate)
    const { lessons: data } = useLessons();

    const getEvents = () => {
        if (typeof data !== 'undefined') {

            return data.map((lesson) =>
                ({
                id: lesson.id,
                title: `${lesson.title} (${lesson.is_individual ? (lesson.child[0].first_name+lesson.child[0].last_name) : lesson.group[0].name})`,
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
          Router.pushRoute(SHOW_LESSON.name, { id: event.event.id });
        }
      }

    const onNewLessonClick = () => {
        Router.pushRoute(EDIT_LESSON.name, { id: 0 });
      }

      // const onFormSubmit = () => {
      //   console.log(1)
      //   calendar.fullCalendar( 'gotoDate', dateToMove )
      // }
      //
      // const onDateChange = (event) => {
      //   setDateToMove(new Date (event.target.value))
      // }
      //
    return (
        <NotifierProvider>
          <Header />
          <MainWrapper>
              <div className="container-fluid">
                  {role !== 'parent' &&
                    <EditButton type="submit" onClick={() => onNewLessonClick()}> Добавить занятие </EditButton>
                  }
            {/*
                  <Form >
                      <Form.Group className="mb-3">
                        <Form.Control
                          type='date'
                          name='move_to_date'
                          placeholder="Введите дату, к которой хотите перейти"
                          defaultValue={currentDate}
                          onChange={(event) => onDateChange(event)}
                        />
                        <StyledButton variant="primary" onClick={() => onFormSubmit()}>
                            Перейти
                          </StyledButton>
                      </Form.Group>
                  </Form>
*/}

                  <CalendarStyle>
                      <FullCalendar
                        initialDate={currentDate}
                        plugins={[ timeGridPlugin ]}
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
                                dayHeaderFormat: { weekday: 'long', day: 'numeric', month: 'long', },
                                titleFormat: { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'},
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

              </div>
          </MainWrapper>
        <Notifier />
        </NotifierProvider>
    )
    
}

export default withRoutesRules(withAuthSecurity(SchedulePage));