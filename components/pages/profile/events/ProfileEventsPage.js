import React from 'react';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import {Calendar, momentLocalizer} from 'react-big-calendar'
import moment from "moment";
import 'moment/locale/ru';
import Header from "../../../shared/moleculs/Header";

const ProfileEventsPage = () => {
  moment.locale('ru');
  const localizer = momentLocalizer(moment);

  return (
    <>
      <Header />
      <Calendar
        className="p-4"
        localizer={localizer}
        events={[]}
        views={['month', 'week', 'day']}
        onSelectEvent={console.log}
        style={{ height: 600 }}
      />
    </>
  );
};

export default ProfileEventsPage;