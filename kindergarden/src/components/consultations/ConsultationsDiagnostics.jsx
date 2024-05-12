import { useContext, useEffect, useState } from "react";
import moment from "moment/moment";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import Loader from "@/components/UI/loader/Loader.jsx";
import { CalendarStyle, EditButton } from "@/components/consultations/styled.js";
import EventsFilter from "@/components/consultations/EventsFilter.jsx";
import EditEventModal from "@/components/consultations/EditEventModal.jsx";
import theme from "@/assets/theme.js";
import { PARENT, EMPLOYEE } from "@/router/rules/rolesMap.js";
// TODO: refactor
// import { PRIMARY_DIAGNOSTICS } from "../../../config/routes";
import InfoModal from "@/components/shared/info_modal/InfoModal.jsx";
import AuthContext from "@/contexts/AuthContext.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { useFilterConsultationsDiagnostics } from "@/hooks/consultations.js";
import { Link } from "react-router-dom";
import { getAllConsultationsDiagnosticsApi } from "@/api/state/consultations.js";
import SpecialistConsultationsCheckButton from "@/components/consultations/SpecialistConsultationsCheckButton.jsx";

const ConsultationsDiagnostics = () => {
  const { role } = useContext(AuthContext);

  const [data, setData] = useState([]);
  const [currentDate, setCurrentDate] = useState(moment().format("YYYY-MM-DD"));
  const [fetchAllConsultationsDiagnostics, allConsultationsDiagnosticsIsLoading] = useLoaderAndErrors(getAllConsultationsDiagnosticsApi);
  const [consultationsDiagnosticsToShow, setConsultationsDiagnosticsToShow] = useState([]);
  const [filter, setFilter] = useState("all");
  const [showModalForm, setShowModalForm] = useState(false);
  const [calendarEventToShow, setCalendarEventToShow] = useState({});
  const sortedEvents = useFilterConsultationsDiagnostics(consultationsDiagnosticsToShow, filter);

  useEffect(() => {
    (
      async () => {
        const data = await fetchAllConsultationsDiagnostics();
        setData(data);
      }
    )();
  }, []);

  useEffect(() => {
    setConsultationsDiagnosticsToShow(data);
  }, [data]);

  const getEvents = () =>
    sortedEvents?.map((element) => ({
      id: element.id,
      title: `${element.full_name}`,
      start: `${element.start_time}`,
      end: `${element.end_time}`,
      type: `${element.type}`,
      backgroundColor: element.type === "consultation" ? theme.colors.darkBlue : theme.colors.color1,
    })) ?? [];

  const events = [...getEvents()];

  const onEventClick = (calendarEvent) => {
    setShowModalForm(true);
    setCalendarEventToShow(calendarEvent.event);
  };
  const closeModalForm = (setCloseFunction) => {
    setCloseFunction(false);
    setCalendarEventToShow({});
  };

  return (
    <>
      {allConsultationsDiagnosticsIsLoading ? (
        <Loader />
      ) : (
        <div className="container-fluid">
          {role !== PARENT && (
            <div className="d-flex flex-column">
              <div className="d-flex flex-row align-items-center mb-3">
                // TODO: edit link
                <Link to={"http://localhost"}>
                  <EditButton type="button">Заявки на диагностику</EditButton>
                </Link>
                <EventsFilter filter={filter} setFilter={setFilter} />
              </div>
              {role === EMPLOYEE && (
                <SpecialistConsultationsCheckButton
                  allConsultationsDiagnostics={data}
                  setShowConsultationsDiagnostics={setConsultationsDiagnosticsToShow}
                />
              )}
            </div>
          )}
          <InfoModal
            title="Информация о мероприятии"
            handleClose={() => closeModalForm(setShowModalForm)}
            size="lg"
            show={showModalForm}
          >
            <EditEventModal
              calendarEvent={calendarEventToShow}
              closeModalForm={() => closeModalForm(setShowModalForm)}
            />
          </InfoModal>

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
              slotMinTime="07:00:00"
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
      )}
    </>
  )
};

export default ConsultationsDiagnostics
