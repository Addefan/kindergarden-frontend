import PrimaryDiagnosticsRequests from "@/components/primary_diagnostics/PrimaryDiagnosticsRequests.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { useEffect, useState } from "react";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getSpecialistApi } from "@/api/state/specialist.js";
import { MyBtnActive } from "@/components/primary_diagnostics/styled.js";
import { Link } from "react-router-dom";
import { CONSULTATIONS } from "@/router/index.jsx";

const PrimaryDiagnostics = () => {
  const [specialist, setSpecialist] = useState({});
  const [fetchSpecialist, specialistIsLoading] = useLoaderAndErrors(getSpecialistApi);

  useEffect(() => {
    (async () => {
      const specialistData = await fetchSpecialist();
      setSpecialist(specialistData);
    })();
  }, []);

  return (
        <div className="container-fluid">
          <Link to={CONSULTATIONS.path}>
            <MyBtnActive type="button">Календарь консультаций и диагностик</MyBtnActive>
          </Link>

          {specialistIsLoading ? <Loader /> : <PrimaryDiagnosticsRequests specialistId={specialist.id} />}
        </div>
  );
};
export default PrimaryDiagnostics;
