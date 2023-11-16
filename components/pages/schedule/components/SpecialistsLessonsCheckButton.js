import React, {useState} from "react";
import {useSpecialistsLessons} from "hooks/state/lessons";
import {Form} from "react-bootstrap";
import {Loader} from "react-bootstrap-typeahead";
import {useSpecialist} from "../../../../hooks/state/employee";
import {CheckBox} from "../styled";

const SpecialistsLessonsCheckButton = ({allLessons, setShowLessons}) => {
    const {specialist, specialistIsLoading} = useSpecialist();
    const {lessons: specialistsLessons, isLoading: specialistsLessonsIsLoading} = useSpecialistsLessons({specialistId: specialist.id})
    const [flagSpecialistLessons, setFlagSpecialistLessons] = useState(false);
    const changeLessons = () => {
        if (flagSpecialistLessons) {
            setShowLessons(allLessons)
        } else {
            setShowLessons(specialistsLessons)

        }
        setFlagSpecialistLessons(!flagSpecialistLessons)
    }
    return (
        <>
            { (specialistsLessonsIsLoading ||  specialistIsLoading) ?
                <div className="ms-3"><Loader/> </div>:
                <Form>
                    <CheckBox className="ms-3">
                        <Form.Check type="checkbox"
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