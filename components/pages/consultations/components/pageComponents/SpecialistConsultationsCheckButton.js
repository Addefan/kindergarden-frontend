import React, {useState} from "react";
import {Form} from "react-bootstrap";
import {Loader} from "react-bootstrap-typeahead";
import {CheckBox} from "../../styled";
import {useSpecialist} from "../../../../../hooks/state/employee";
import {useSpecialistsConsultationsDiagnostics} from "../../../../../hooks/state/consultations";

const SpecialistConsultationsCheckButton = ({allConsultationsDiagnostics, setShowConsultationsDiagnostics}) => {
    const {specialist, specialistIsLoading} = useSpecialist()
    const {data: specialistsConsultationsDiagnostics, isLoading: setSpecialistsConsultationsDiagnostics} = useSpecialistsConsultationsDiagnostics({specialistId: specialist?.id})
    const [flagSpecialistLessons, setFlagSpecialistLessons] = useState(false);
    const changeShowSpecialistDiagnostic = () => {
        if (flagSpecialistLessons) {
            setShowConsultationsDiagnostics(allConsultationsDiagnostics)
        } else {
            setShowConsultationsDiagnostics(specialistsConsultationsDiagnostics)
        }
        setFlagSpecialistLessons(!flagSpecialistLessons)
    }
    return (
        (setSpecialistsConsultationsDiagnostics || specialistIsLoading) ?
            <div><Loader/> </div>:
            <Form>
                <CheckBox>
                    <Form.Check type="checkbox"
                                label="Показать мои мероприятия"
                                checked={flagSpecialistLessons}
                                onChange={changeShowSpecialistDiagnostic}/>
                </CheckBox>
            </Form>

    )

}

export default SpecialistConsultationsCheckButton;