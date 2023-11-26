import React, {useState} from "react";
import {useConsultationDiagnosticInfo} from "../../../../hooks/state/consultations";
import Loader from "./pageComponents/Loader";
import EditForm from "./pageComponents/EditForm";


const EditEventModal = ({calendarEvent: calendarEvent}) => {
    const [isLoading, setIsLoading] = useState(true)
    const {data: eventInfo} = useConsultationDiagnosticInfo({calendarEventId: calendarEvent?.id, calendarEventType: calendarEvent?.extendedProps?.type, setIsLoading})
    function sendData(values) {
        console.log(values)
    }


    const initialValue = {
        full_name: eventInfo?.full_name,
        phone_number: eventInfo?.phone_number,
        email: eventInfo?.email,
        child_age: eventInfo?.child_age,
        reason: eventInfo?.reason,
        type: eventInfo?.type,
        event_date: eventInfo?.start_time ? new Date(eventInfo.start_time).toISOString().split('T')[0] : null,
        start_time: eventInfo?.start_time ? (new Date(eventInfo.start_time)).toLocaleString('default',
            {hour: 'numeric', minute: 'numeric' }) : null,
        end_time: eventInfo?.end_time ? (new Date(eventInfo.end_time)).toLocaleString('default',
            {hour: 'numeric', minute: 'numeric' }) : null,
        diagnosis_aut_spec_dis: eventInfo?.diagnosis === 'aut_spec_dis',
        diagnosis_other: eventInfo?.diagnosis === 'other',
        comment: eventInfo?.comment,
    }
    return (
        <div>
            {
                (isLoading) ? <Loader/> :
                    <EditForm initialValue={initialValue} submitFunc={sendData} isLoading={isLoading}/>
            }
        </div>
    )
}
export default EditEventModal