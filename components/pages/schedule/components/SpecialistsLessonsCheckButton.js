import React, {useState} from "react";
import {useLessons} from "hooks/state/lessons";
import {Form} from "react-bootstrap";
import {Loader} from "react-bootstrap-typeahead";
import {CheckBox} from "../styled";

const SpecialistsLessonsCheckButton = ({allLessons, setShowLessons}) => {
    const {lessons: specialistsLessons, isLoading: specialistsLessonsIsLoading} = useLessons()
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
        specialistsLessonsIsLoading ?
                <div className="ms-3"><Loader/> </div>:
                <Form>
                    <CheckBox className="ms-3">
                        <Form.Check type="checkbox"
                                    label="Показать мои уроки"
                                    checked={flagSpecialistLessons}
                                    onChange={changeLessons}/>
                    </CheckBox>
                </Form>

    )

}

export default SpecialistsLessonsCheckButton;