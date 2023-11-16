import React, {useState} from "react";

import {useSpecialistLessons} from "hooks/state/lessons";
import {Form} from "react-bootstrap";
import {useSpecialist} from "../../../../hooks/state/employee";
import {Loader} from "react-bootstrap-typeahead";
import {CheckBox} from "../styled";

const SpecialistsLessonsCheckButton = ({allLessons, setShowLessons}) => {
    const {specialist, specialistLoading} = useSpecialist();
    const {lessons: specLessons, isLoading: specLessonsLoading} = useSpecialistLessons({specialistId: specialist.id})
    const [flagSpecialistLessons, setFlagSpecialistLessons] = useState(false);
    const changeLessons = () => {
        if (flagSpecialistLessons) {
            setShowLessons(allLessons)
        } else {
            setShowLessons(specLessons)

        }
        setFlagSpecialistLessons(!flagSpecialistLessons)
    }
    return (
        <>
            { (specLessonsLoading ||  specialistLoading) ?
                <div className="ms-3"><Loader/> </div>:
                <Form>
                    <CheckBox className="ms-3">
                        <Form.Check type="checkbox" id={`default-checkbox`}
                                    label="Показать мои уроки"
                                    checked={flagSpecialistLessons}
                                    onChange={changeLessons}/>
                    </CheckBox>
                </Form>

            }
        </>
    )

}

export default SpecialistsLessonsCheckButton;