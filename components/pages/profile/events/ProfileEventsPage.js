import React, { useState } from "react";
/* eslint-disable */
import "react-big-calendar/lib/css/react-big-calendar.css";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "moment/locale/ru";
import Header from "../../../shared/moleculs/Header";
import { useEvents } from "../../../../hooks/state/events";
import Loader from "../../../shared/atoms/Loader";
import ProfileCreateEventModal from "./ProfileCreateEventModal";
import ProfileEditEventModal from "./ProfileEditEventModal";
import withRoutesRules from "../../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../../hocs/withAuthSecurity";

const ProfileEventsPage = () => {
  moment.locale("ru"); // TODO вынести куда-нибудь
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
      {!isEventsLoading ? (
        <Calendar
          className="p-4"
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
      ) : (
        <Loader />
      )}
      <ProfileCreateEventModal
        show={showCreateEvent}
        setShow={setShowCreateEvent}
        event={creatingEvent}
        updateEvents={updateEvents}
      />
      <ProfileEditEventModal
        show={showEditEvent}
        setShow={setShowEditEvent}
        event={editingEvent}
        updateEvents={updateEvents}
      />
    </>
  );
};

export default withRoutesRules(withAuthSecurity(ProfileEventsPage));
