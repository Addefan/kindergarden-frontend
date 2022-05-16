import React, { useMemo, useState } from 'react';
import moment from 'moment';
import { Router } from 'routes';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import { useChildGroupVisits } from 'hooks/state/groups';
import { useEvents } from 'hooks/state/courses';
import { useTasks } from 'hooks/state/homework';
import { PARENT_HOMEWORK } from 'config/routes';
import Loader from 'components/shared/atoms/Loader';

import '@fullcalendar/common/main.css'
import '@fullcalendar/daygrid/main.css'

const VisitCalendar = ({ child, group }) => {

  const [currentDate, setCurrentDate] = useState(moment().format('YYYY-MM-DD'));

  // TODO в один объект
  const formatDate = useMemo(() => moment(currentDate, 'YYYY-MM-DD').toDate(), [currentDate]);
  const startDate = useMemo(() => moment(currentDate).startOf('month').format('YYYY-MM-DD'), [currentDate]);
  const finishDate = useMemo(() => moment(currentDate).endOf('month').format('YYYY-MM-DD'), [currentDate]);

  const { data: visits, isLoading } = useChildGroupVisits(child.id, formatDate.getFullYear(), formatDate.getMonth() + 1);
  const { tasks } = useTasks({ group: group.id, year: formatDate.getFullYear(), month: formatDate.getMonth() + 1 });
  const { data: courseEvents, isLoading: courseEventsIsLoading } = useEvents(child.id, startDate, finishDate);

  const getEvents = () => {
    let groups = [];
    const courses= [];

    if (typeof visits !== 'undefined' && Object.keys(visits).length !== 0) {
      const { groupVisits } = visits;
      
      groups =  groupVisits.map((visit) => {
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

    if (typeof courseEvents !== 'undefined') {
      courseEvents.forEach((event) => {
        if (event.courseeventtask_set.length !== 0) {
          event.courseeventtask_set.forEach((task) => 
          courses.push({
            title: `ДЗ: ${task.title}`,
            start: moment(event.start).format('YYYY-MM-DD'),
            className: 'text-hw',
          }));
        }
        courses.push({
          title: event.course.title,
          start: moment(event.start).format('YYYY-MM-DD'),
          className: 'text-event',
        })
      });
    }

    console.log(courses);

    return [...groups, ...courses];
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

  if (isLoading || courseEventsIsLoading) return <Loader /> // TODO выводить поверх календаря ?

  return (
    <>
      <FullCalendar
        initialDate={currentDate}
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