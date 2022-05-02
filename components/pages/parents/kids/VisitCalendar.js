import React, { useMemo, useState } from 'react';
import moment from 'moment';
import { Router } from 'routes';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import { useChildGroupVisits } from 'hooks/state/groups';
import { useTasks } from 'hooks/state/homework';
import { PARENT_HOMEWORK } from 'config/routes';

import '@fullcalendar/common/main.css'
import '@fullcalendar/daygrid/main.css'

const VisitCalendar = ({ child, group }) => {

  const [currentDate, setCurrentDate] = useState(moment().format('YYYY-MM-DD'));

  const formatDate = useMemo(() => moment(currentDate, 'YYYY-MM-DD').toDate(), [currentDate]);

  const { data: visits } = useChildGroupVisits(child.id, formatDate.getFullYear(), formatDate.getMonth() + 1);
  const { tasks } = useTasks({ group: group.id, year: formatDate.getFullYear(), month: formatDate.getMonth() + 1 });

  const getEvents = () => {
    if (typeof visits !== 'undefined' && Object.keys(visits).length !== 0) {
      const { groupVisits } = visits;
      
      return groupVisits.map((visit) => {
        if (visit.status === 'НЯ') {
          return ({
            title: 'Не было по неуважительной причине',
            start: visit.date,
            className: 'text-danger',
          })
        } 
        return ({
          title: 'Не было по уважительной причине',
          start: visit.date,
          className: 'text-warning',
        })
      })
    }
    return [];
  }

  const getTasks = () => {
    if (typeof tasks !== 'undefined') {
      
      return tasks.map(({ title, date, id }) =>
        ({
          title: `ДЗ: ${title}`,
          start: date,
          taskId: id,
        })
      )
    }
    return [];
  }

  const events = [...getEvents(), ...getTasks()];

  const onEventClick = (event) => {
    event.jsEvent.preventDefault();
    // eslint-disable-next-line no-underscore-dangle
    const currentEventProps = event.event._def.extendedProps;
    if (currentEventProps.taskId) {
      Router.pushRoute(PARENT_HOMEWORK.name, { id: currentEventProps.taskId, childId: child?.id  });
    }
  }

  return (
    <>
      <FullCalendar
        plugins={[ dayGridPlugin ]}
        events={events}
        eventClick={onEventClick}
        initialView="dayGridMonth"
        locale="ru"
        buttonText={{
          today: "Сегодня",
        }}
        datesSet={(dateInfo) => {
          setCurrentDate(moment(dateInfo.view.getCurrentData().currentDate).format('YYYY-MM-DD'))
        }}
      />
    </>
  );
};

VisitCalendar.displayName = 'VisitCalendar';

export default VisitCalendar;