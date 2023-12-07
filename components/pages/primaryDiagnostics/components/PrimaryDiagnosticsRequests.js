import React, { useEffect } from "react";
import Loader from "../../../shared/atoms/Loader";
import { useApiRequest } from "../../../../hooks/api";
import { apiUrl } from "../../../../hooks/utils";
import DiagnosticInfo from "./DiagnosticInfo";

const PrimaryDiagnosticsRequests = ({ specialistId }) => {
  const {
    fetchData: fetchDataAvailableTimes,
    isLoading: isLoadingAvailableTimesIsLoading,
    data: dataAvailableTimes,
  } = useApiRequest({
    method: "get",
    url: `${apiUrl}/primaryDiagnostics/specialistAvailableTimes/${specialistId}`,
  });
  const {
    fetchData: fetchDataPrimaryDiagnostics,
    isLoading: isLoadingPrimaryDiagnostics,
    data: dataPrimaryDiagnostics,
  } = useApiRequest({
    method: "get",
    url: `${apiUrl}/primaryDiagnostics/`,
  });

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
              <DiagnosticInfo diagnosticInfo={diagnostic}
                              availableTimes={dataAvailableTimes?.available_times} specialistId={specialistId}
                              fetchFunctions={[fetchDataAvailableTimes, fetchDataPrimaryDiagnostics]}>
              </DiagnosticInfo>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default PrimaryDiagnosticsRequests;
