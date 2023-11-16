import React from "react";

import {useSpecialistLessons} from "hooks/state/lessons";
import {Form} from "react-bootstrap";
import {useSpecialist} from "../../../../hooks/state/employee";
import {Loader} from "react-bootstrap-typeahead";
import {CheckBox} from "../styled";

const SpecialistsLessonsCheckButton = ({onChange, flagSpecialistLessons}) => {
    const {specialist, specialistLoading} = useSpecialist();
    const {lessons: specLessons, isLoading: specLessonsLoading} = useSpecialistLessons({specialistId: specialist.id});

    return (
        <>
            { (specLessonsLoading ||  specialistLoading) ?
                <div className="ms-3"><Loader/> </div>:
                <Form>
                    <CheckBox className="ms-3">
                        <Form.Check type="checkbox" id={`default-checkbox`}
                                    label="Показать мои уроки"
                                    checked={flagSpecialistLessons}
                                    onChange={() => onChange(specLessons)}/>
                    </CheckBox>
                </Form>

            }
        </>
    )

}

export default SpecialistsLessonsCheckButton;