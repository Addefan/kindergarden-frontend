import { useEffect, useMemo, useState } from "react";
import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const useFilterConsultationsDiagnostics = (events, filterType) =>
  useMemo(() => {
    if (filterType !== "all") {
      return [...events].filter((element) => element.type === filterType);
    }
    return events;
  }, [filterType, events]);

export const useConsultationDiagnosticInfo = ({ calendarEventId, calendarEventType, setIsLoading }) => {
  const url =
    calendarEventType === "consultation"
      ? `${apiUrl}/consultations/${calendarEventId}`
      : `${apiUrl}/primaryDiagnostics/${calendarEventId}`;
  const [data, setData] = useState([]);
  const [isError, setIsError] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);
      if (!calendarEventId) {
        setIsError(true);
        return;
      }

      try {
        const result = await api.get(url);
        setData(result?.data);
      } catch (error) {
        setIsError(true);
      }

      setIsLoading(false);
    };

    fetchData();
  }, [calendarEventId, url]);

  return { data, isError };
};

export const useConsultationDiagnosticEdit = ({ calendarEventId, calendarEventType, onSubmit, setIsLoading }) => {
  const url =
    calendarEventType === "consultation"
      ? `${apiUrl}/consultations/${calendarEventId}/`
      : `${apiUrl}/primaryDiagnostics/${calendarEventId}/`;
  const [errors, setErrors] = useState({});

  const refactorDataToSend = (dataToSend) => {
    // refactoring time to correct form
    const [year, month, day] = dataToSend.event_date.split("-");
    const valuesForSend = Object.fromEntries(
      Object.entries(dataToSend)
        .filter(([key]) => key !== "event_date")
        .map(([key, val]) => {
          if (!(key === "start_time" || key === "end_time")) {
            return [key, val];
          }
          const [hours, minutes] = val.split(":");
          const combinedDateTime = new Date(year, month - 1, day, hours, minutes);
          return [key, combinedDateTime];
        })
    );
    const ans = {
      ...valuesForSend,
      diagnosis: valuesForSend.diagnosis_aut_spec_dis ? "aut_spec_dis" : valuesForSend.diagnosis_other ? "other" : null,
    };
    return ans;
  };

  const updateEvent = async (dataToSend) => {
    setErrors({});
    setIsLoading(true);

    const response = await api.put(url, refactorDataToSend(dataToSend));
    if (![200, 201, 204].includes(response.status)) {
      setErrors({ non_field_errors: ["Произошла незвестная ошибка"] });
      const data = response.data;
      setErrors(data);
    } else {
      onSubmit();
    }

    setIsLoading(false);
  };

  return [updateEvent, errors];
};
