import React, {useState} from "react";
import Header from 'components/shared/moleculs/Header';
import moment from "moment";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from '@fullcalendar/daygrid';
// import timeGridPlugin from '@fullcalendar/timegrid';
import {EditButton} from "./styled";
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import {MainWrapper} from "../../shared/atoms/MainWrapper/styled";
import NotifierProvider from "../../../contexts/NotifierContext";
import Notifier from "../../shared/atoms/Notifier";
import {Link} from "../../../routes";
import {EDIT_LESSON} from "../../../config/routes";
import {useLessons} from "../../../hooks/state/lessons";
import Loader from "../../shared/atoms/Loader";


const SchedulePage = () => {
    const role = localStorage.getItem("role");

    const [currentDate, setCurrentDate] = useState(moment().format('YYYY-MM-DD'));
    const { lessons, isLoading } = useLessons();

    const events = lessons.map((lesson) => ({
            id: lesson.id,
            title: lesson.title,
            start: `${lesson.date}T${lesson.start_time}:00`,
            end: `${lesson.date}T${lesson.finish_time}:00`,
            className: lesson.is_individual ? 'text-hw' : 'text-warning',
        }))

    const onEventClick = (event) => {
        console.log(event)
        // event.jsEvent.preventDefault();
        // // eslint-disable-next-line no-underscore-dangle
        // const currentEventProps = event.event._def.extendedProps;
        // if (currentEventProps.id) {
        //   Router.pushRoute(SHOW_LESSON.name, { lessonId: currentEventProps.id });
        // }
      }
    
    return (
        <NotifierProvider>
          <Header />
          <MainWrapper>
              <div className="container-fluid">
                  {role !== 'parent' &&
                      <Link passHref route={EDIT_LESSON.pattern}>
                        <EditButton type="submit"> Добавить занятие </EditButton>
                      </Link>
                  }
                  {!isLoading ? (
                      <FullCalendar
                        initialDate={currentDate}
                        plugins={[ dayGridPlugin ]}
                        eventClick={onEventClick}
                        events={events}
                        initialView="dayGridWeek"
                        locale="ru"
                        buttonText={{
                          today: "Сегодня",
                        }}
                        datesSet={(dateInfo) => {
                          setCurrentDate(moment(dateInfo.view.getCurrentData().currentDate).format('YYYY-MM-DD'))
                        }}
                      />
                  ) : <Loader /> }

              </div>
          </MainWrapper>
        <Notifier />
        </NotifierProvider>
    )
    
}

export default withRoutesRules(withAuthSecurity(SchedulePage));