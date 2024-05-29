import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { Loader } from "react-bootstrap-typeahead";
import { CheckBox } from "@/components/consultations/styled.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getSpecialistApi } from "@/api/state/specialist.js";
import { getSpecialistsConsultationsDiagnosticsApi } from "@/api/state/consultations.js";

const SpecialistConsultationsCheckButton = ({ allConsultationsDiagnostics, setShowConsultationsDiagnostics }) => {
  const [specialistsConsultationsDiagnostics, setSpecialistsConsultationsDiagnostics] = useState({});

  const [fetchSpecialist, specialistIsLoading] = useLoaderAndErrors(getSpecialistApi);
  const [fetchSpecialistsConsultationsDiagnostics, isSpecialistsConsultationsDiagnosticsLoading] = useLoaderAndErrors(
    getSpecialistsConsultationsDiagnosticsApi
  );

  useEffect(() => {
    (async () => {
      const specialistData = await fetchSpecialist();
      const specialistsConsultationsDiagnosticsData = await fetchSpecialistsConsultationsDiagnostics({
        specialistId: specialistData?.id,
      });

      setSpecialistsConsultationsDiagnostics(specialistsConsultationsDiagnosticsData);
    })();
  }, []);

  const [flagSpecialistLessons, setFlagSpecialistLessons] = useState(false);
  const changeShowSpecialistDiagnostic = () => {
    if (flagSpecialistLessons) {
      setShowConsultationsDiagnostics(allConsultationsDiagnostics);
    } else {
      setShowConsultationsDiagnostics(specialistsConsultationsDiagnostics);
    }
    setFlagSpecialistLessons(!flagSpecialistLessons);
  };
  return isSpecialistsConsultationsDiagnosticsLoading || specialistIsLoading ? (
    <Loader />
  ) : (
    <Form>
      <CheckBox>
        <Form.Check
          type="checkbox"
          label="Показать мои записи"
          checked={flagSpecialistLessons}
          onChange={changeShowSpecialistDiagnostic}
        />
      </CheckBox>
    </Form>
  );
};

export default SpecialistConsultationsCheckButton;
