import React from 'react';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import {Calendar, momentLocalizer} from 'react-big-calendar'
import moment from "moment";
import 'moment/locale/ru';
import Header from "../../../shared/moleculs/Header";
import {useEvents} from "../../../../hooks/state/events";
import Loader from "../../../shared/atoms/Loader";

const ProfileEventsPage = () => {
  moment.locale('ru');
  const localizer = momentLocalizer(moment);
  const {events, isEventsLoading} = useEvents();

  return (
    <>
      <Header />
      { !isEventsLoading ? <Calendar
        className="p-4"
        localizer={localizer}
        events={events}
        views={['month', 'week', 'day']}
        onSelectEvent={console.log}
        onSelectSlot={console.log}
        style={{ height: 600 }}
      /> : <Loader /> }
    </>
  );
};

export default ProfileEventsPage;