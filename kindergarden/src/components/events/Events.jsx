import { useEffect, useState } from "react";
/* eslint-disable */
import "react-big-calendar/lib/css/react-big-calendar.css";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import Loader from "@/components/UI/loader/Loader.jsx";
import EventCreateModal from "@/components/events/EventCreateModal.jsx";
import EventEditModal from "@/components/events/EventEditModal.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getEventsApi } from "@/api/state/events.js";

const Events = () => {
  const [events, setEvents] = useState([]);

  const [fetchEvents, isEventsLoading] = useLoaderAndErrors(getEventsApi);

  const localizer = momentLocalizer(moment);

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

  useEffect(() => {
    (
      async () => {
        const eventsData = await fetchEvents();
        setEvents(eventsData);
      }
    )();
  }, []);

  return (
    <>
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

export default Events;
