import React, { useState, useMemo } from 'react';
import moment from 'moment';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import { useGroupVisits } from 'hooks/state/groups';
import { useTasks } from 'hooks/state/homework';
import Loader from "components/shared/atoms/Loader";

import '@fullcalendar/common/main.css'
import '@fullcalendar/daygrid/main.css'

const VisitCalendar = ({ child, group }) => {

  const [currentDate, setCurrentDate] = useState(moment(new Date()).format('YYYY-MM-DD'));

  const formatDate = useMemo(() => moment(currentDate, 'YYYY-MM-DD').toDate(), [currentDate]);

  const { data: visits, isLoading } = useGroupVisits(child.id, formatDate.getFullYear(), formatDate.getMonth() + 1);
  const { tasks, isLoading: tasksLoading } = useTasks({ group: group.id, year: formatDate.getFullYear(), month: formatDate.getMonth() + 1 });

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
      
      return tasks.map((task) => 
        ({
          title: `ДЗ: ${task.title}`,
          start: task.date,
        })
      )
    }
    return [];
  }

  const events = [...getEvents(), ...getTasks()];

  if (isLoading || tasksLoading) return <Loader />
  
  return (
    <FullCalendar
      plugins={[ dayGridPlugin ]}
      events={events}
      initialView="dayGridMonth"
      datesSet={(dateInfo) => {
        setCurrentDate(moment(dateInfo.view.getCurrentData().currentDate).format('YYYY-MM-DD')) 
    }}
    />
  );
};

VisitCalendar.displayName = 'VisitCalendar';

export default VisitCalendar;