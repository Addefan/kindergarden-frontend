import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { Loader } from "react-bootstrap-typeahead";
import { CheckBox } from "@/components/schedule/styled.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getLessonsApi } from "@/api/state/lessons.js";

const SpecialistsLessonsCheckButton = ({ allLessons, setShowLessons }) => {
  const [fetchLessons, specialistsLessonsIsLoading] = useLoaderAndErrors(getLessonsApi);
  const [specialistsLessons, setSpecialistsLessons] = useState([]);
  const [flagSpecialistLessons, setFlagSpecialistLessons] = useState(false);
  useEffect(() => {
    (async () => {
      const data = await fetchLessons();
      setSpecialistsLessons(data);
    })()
  }, [])
  const changeLessons = () => {
    if (flagSpecialistLessons) {
      setShowLessons(allLessons);
    } else {
      setShowLessons(specialistsLessons);
    }
    setFlagSpecialistLessons(!flagSpecialistLessons);
  };
  return specialistsLessonsIsLoading ? (
    <div className="ms-3">
      <Loader />
    </div>
  ) : (
    <Form>
      <CheckBox className="ms-3">
        <Form.Check
          type="checkbox"
          label="Показать мои занятия"
          checked={flagSpecialistLessons}
          onChange={changeLessons}
        />
      </CheckBox>
    </Form>
  );
};

export default SpecialistsLessonsCheckButton;
