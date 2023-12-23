import React, { useState } from "react";
/* eslint-disable */
import "react-big-calendar/lib/css/react-big-calendar.css";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import Header from "../../shared/moleculs/Header";
import { useEvents } from "../../../hooks/state/events";
import Loader from "../../shared/atoms/Loader";
import EventCreateModal from "./EventCreateModal";
import EventEditModal from "./EventEditModal";
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";

const EventsPage = () => {
  const localizer = momentLocalizer(moment);
  const { events, isEventsLoading } = useEvents();

  const updateEvents = (newEvent) => {
    const existingEventIndex = events.findIndex((event) => event.id === newEvent.id);

    if (existingEventIndex === -1) {
      events.push(newEvent);
    } else {
      events[existingEventIndex] = newEvent;
    }
  };

  const [creatingEvent, setCreatingEvent] = useState({});
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const onSelectSlot = (slotInfo) => {
    setCreatingEvent({
      started_at: new Date(slotInfo.start),
      ended_at: new Date(slotInfo.end),
    });
    setShowCreateEvent(true);
  };

  const [editingEvent, setEditingEvent] = useState({});
  const [showEditEvent, setShowEditEvent] = useState(false);
  const onSelectEvent = (event) => {
    setEditingEvent(event);
    setShowEditEvent(true);
  };

  return (
    <>
      <Header />
      <div className="p-4">
        <h1 className="text-center">Мероприятия</h1>
        {isEventsLoading ? (
          <Loader />
        ) : (
          <Calendar
            className="px-4 pb-4"
            localizer={localizer}
            events={events}
            views={["month", "week", "day"]}
            onSelectEvent={onSelectEvent}
            onSelectSlot={onSelectSlot}
            selectable
            startAccessor="started_at"
            endAccessor="ended_at"
            style={{ height: 600 }}
            messages={{
              today: "Сегодня",
              previous: "Назад",
              next: "Вперёд",
              day: "День",
              week: "Неделя",
              month: "Месяц",
            }}
          />
        )}
      </div>
      <EventCreateModal
        show={showCreateEvent}
        setShow={setShowCreateEvent}
        event={creatingEvent}
        updateEvents={updateEvents}
      />
      <EventEditModal
        show={showEditEvent}
        setShow={setShowEditEvent}
        event={editingEvent}
        updateEvents={updateEvents}
      />
    </>
  );
};

export default withRoutesRules(withAuthSecurity(EventsPage));
