import {apiUrl} from "../utils";
import {useContext, useState} from "react";
import AuthContext from "../../contexts/auth-context";

export const useConsultationDiagnosticEdit = ({calendarEventId, calendarEventType, onSubmit, setIsLoading}) => {
    const url = calendarEventType === 'consultation' ? `${apiUrl}/consultations/${calendarEventId}/` : `${apiUrl}/primaryDiagnostics/${calendarEventId}/`;
    const [errors, setErrors] = useState({});
    const {getToken} = useContext(AuthContext);

    const refactorDataToSend = (dataToSend) => {
        // refactoring time to correct form
        const [year, month, day] = dataToSend.event_date.split('-');
        const valuesForSend = Object.fromEntries(Object.entries(dataToSend).filter(([key, val]) => key !== 'event_date').map(([key, val]) => {
            if (key === 'start_time' || key === 'end_time') {
                const [hours, minutes] = val.split(':');
                const combinedDateTime = new Date(year, month - 1, day, hours, minutes);
                return [key, combinedDateTime]
            } else {
                return [key, val]
            }
        }))
        const ans = {...valuesForSend, diagnosis: valuesForSend.diagnosis_aut_spec_dis ? "aut_spec_dis" : valuesForSend.diagnosis_other ? "other" : null}
        return JSON.stringify(ans);
    }

    const updateEvent = async (dataToSend) => {
        setErrors({});
        setIsLoading(true);

        const response = await fetch(
            url,
            {
                method: 'PUT',
                body: refactorDataToSend(dataToSend),
                headers:
                    {
                        'Content-Type': 'application/json',
                        'accept': 'application/json',
                        'Authorization': `Token ${getToken()}`,
                    },
            }
        )
        if (!response.ok) {
            setErrors({non_field_errors: ["Произошла незвестная ошибка"]});
            const data = await response.json();
            setErrors(data);
        } else {
            onSubmit()
        }

        setIsLoading(false);
    };

    return [updateEvent, errors];
};