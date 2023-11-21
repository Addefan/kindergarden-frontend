import React, {useState} from "react";
import {Form} from "react-bootstrap";
import {Loader} from "react-bootstrap-typeahead";
import {CheckBox} from "../styled";
import {useSpecialist} from "../../../../hooks/state/employee";
import {useSpecialistsConsultationsDiagnostics} from "../../../../hooks/state/consultations";

const SpecialistConsultationsCheckButton = ({allConsultationsDiagnostics, setShowConsultationsDiagnostics}) => {
    const {specialist, specialistIsLoading} = useSpecialist()
    const {specialistsConsultationsDiagnostics, setSpecialistsConsultationsDiagnostics} = useSpecialistsConsultationsDiagnostics({specialistId: specialist?.id})
    const [flagSpecialistLessons, setFlagSpecialistLessons] = useState(false);
    const changeLessons = () => {
        if (flagSpecialistLessons) {
            setShowConsultationsDiagnostics(allConsultationsDiagnostics)
        } else {
            setShowConsultationsDiagnostics(specialistsConsultationsDiagnostics)
        }
        setFlagSpecialistLessons(!flagSpecialistLessons)
    }
    return (
        (setSpecialistsConsultationsDiagnostics || specialistIsLoading) ?
            <div className="ms-3"><Loader/> </div>:
            <Form>
                <CheckBox className="ms-3">
                    <Form.Check type="checkbox"
                                label="Показать мои мероприятия"
                                checked={flagSpecialistLessons}
                                onChange={changeLessons}/>
                </CheckBox>
            </Form>

    )

}

export default SpecialistConsultationsCheckButton;