import React, { useEffect } from "react";
import Loader from "../../../shared/atoms/Loader";
import DiagnosticInfo from "./DiagnosticInfo";
import {
  usePrimaryDiagnostics,
  usePrimaryDiagnosticsSpecialistAvailableTimes,
} from "../../../../hooks/state/primaryDiagnostics";
import { Link } from "../../../../routes";
import { CONSULTATIONS } from "../../../../config/routes";
import { MyBtnActive } from "../styled";

const PrimaryDiagnosticsRequests = ({ specialistId }) => {
  const { fetchDataAvailableTimes, isLoadingAvailableTimesIsLoading, dataAvailableTimes } =
    usePrimaryDiagnosticsSpecialistAvailableTimes({ specialistId });
  const { fetchDataPrimaryDiagnostics, isLoadingPrimaryDiagnostics, dataPrimaryDiagnostics } = usePrimaryDiagnostics();

  useEffect(() => {
    if (specialistId) {
      fetchDataAvailableTimes();
    }
    fetchDataPrimaryDiagnostics();
  }, []);
  return (
    <div>
      {isLoadingAvailableTimesIsLoading || isLoadingPrimaryDiagnostics ? (
        <Loader />
      ) : (
        <div>
          <Link passHref route={CONSULTATIONS.name}>
            <MyBtnActive type="button">Календарь консультаций и диагностик</MyBtnActive>
          </Link>
          {dataPrimaryDiagnostics.map((diagnostic) => (
            <div>
              <DiagnosticInfo
                diagnosticInfo={diagnostic}
                availableTimes={dataAvailableTimes?.available_times}
                specialistId={specialistId}
                fetchFunctions={[fetchDataAvailableTimes, fetchDataPrimaryDiagnostics]}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default PrimaryDiagnosticsRequests;
