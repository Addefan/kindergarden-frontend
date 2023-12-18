import React, { useEffect } from "react";
import Loader from "../../../shared/atoms/Loader";
import DiagnosticInfo from "./DiagnosticInfo";
import {
  usePrimaryDiagnostics,
  usePrimaryDiagnosticsSpecialistAvailableTimes,
} from "../../../../hooks/state/primaryDiagnostics";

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
