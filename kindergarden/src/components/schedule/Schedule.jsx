import { useContext, useEffect, useState } from "react";
import moment from "moment";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
// TODO refactor
// import { Router } from "routes";
import {
// SHOW_LESSON
EDIT_LESSON,
 } from "@/router/index.jsx";
import { EditButton, CalendarStyle } from "@/components/schedule/styled.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import SpecialistsLessonsCheckButton from "@/components/schedule/SpecialistsLessonsCheckButton.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getAllLessonsApi } from "@/api/state/lessons.js";
import AuthContext from "@/contexts/AuthContext.jsx";
import { createSearchParams, useNavigate } from "react-router-dom";

const Schedule = () => {
  const navigate = useNavigate();
  const [showLessons, setShowLessons] = useState([]);
  const [allLessons, setAllLessons] = useState([]);
  const { role } = useContext(AuthContext);
  const [currentDate, setCurrentDate] = useState(moment().format("YYYY-MM-DD"));
  const [fetchAllLessons, allLessonsIsLoading] = useLoaderAndErrors(getAllLessonsApi);

  useEffect(() => {
    (async () => {
      const data = await fetchAllLessons();
      setAllLessons(data);
    })()
  }, []);
  useEffect(() => {
    setShowLessons(allLessons);
  }, [allLessons]);

  const getEvents = () => {
    if (typeof showLessons !== "undefined") {
      return showLessons.map((lesson) => ({
        id: lesson.id,
        title: `${lesson.title} (${
          lesson.is_individual ? `${lesson.child.first_name} ${lesson.child.last_name}` : lesson.group.name
        })`,
        start: `${lesson.start_date}T${lesson.start_time}`,
        end: `${lesson.start_date}T${lesson.finish_time}`,
        backgroundColor: lesson.is_individual ? "#115590" : "#965EBC",
      }));
    }
    return [];
  };

  const events = [...getEvents()];

  const onEventClick = (event) => {
    // if (event.event.id) {
    //   Router.pushRoute(SHOW_LESSON.name, { id: event.event.id });
    // }
  };

  const onNewLessonClick = () => {
    navigate({
      pathname: EDIT_LESSON.path,
      search: `?${createSearchParams({id: 0})}`
    });
  };

  return (
    allLessonsIsLoading ? (
          <Loader />
        ) : (
          <div className="container-fluid">
            {role !== "parent" && (
              <div className="d-flex flex-row align-items-center mb-3">
                <EditButton type="submit" onClick={() => onNewLessonClick()}>
                  Добавить занятие
                </EditButton>
                {role === "specialist" && (
                  <SpecialistsLessonsCheckButton allLessons={allLessons} setShowLessons={setShowLessons} />
                )}
              </div>
            )}
            <CalendarStyle>
              <FullCalendar
                initialDate={currentDate}
                plugins={[timeGridPlugin]}
                eventClick={onEventClick}
                events={events}
                initialView="timeGridWeek"
                locale="ru"
                firstDay={1}
                buttonText={{
                  today: "Сегодня",
                }}
                datesSet={(dateInfo) => {
                  setCurrentDate(moment(dateInfo.view.getCurrentData().currentDate).format("YYYY-MM-DD"));
                }}
                slotMinTime="09:00:00"
                slotMaxTime="18:00:00"
                slotDuration="00:05:00"
                views={{
                  timeGridWeek: {
                    dayHeaderFormat: { weekday: "long", day: "numeric", month: "long" },
                  },
                }}
                allDaySlot={false}
                height={550}
                eventTimeFormat={{
                  hour: "2-digit",
                  minute: "2-digit",
                }}
                displayEventEnd
              />
            </CalendarStyle>
          </div>
        )
  );
};

export default Schedule;
