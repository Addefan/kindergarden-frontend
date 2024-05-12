import { useEffect, useState } from "react";
import Loader from "@/components/UI/loader/Loader.jsx";
import DiagnosticInfo from "@/components/primary_diagnostics/DiagnosticInfo.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getPrimaryDiagnosticsApi, getSpecialistAvailableTimesApi } from "@/api/state/primaryDiagnostics.js";

const PrimaryDiagnosticsRequests = ({ specialistId }) => {
  const [availableTimes, setAvailableTimes] = useState({});
  const [primaryDiagnostics, setPrimaryDiagnostics] = useState([]);

  const [fetchPrimaryDiagnostics, isLoadingPrimaryDiagnostics] = useLoaderAndErrors(getPrimaryDiagnosticsApi);
  const [fetchDataAvailableTimes, isLoadingAvailableTimes] = useLoaderAndErrors(getSpecialistAvailableTimesApi);

  useEffect(() => {
    (
      async () => {
        if (specialistId) {
          const timeData = await fetchDataAvailableTimes({ specialistId });
          setAvailableTimes(timeData);
        }

        const primaryDiagnosticsData = await fetchPrimaryDiagnostics();
        setPrimaryDiagnostics(primaryDiagnosticsData);
      }
    )();
  }, []);

  return (
    <div>
      {isLoadingAvailableTimes || isLoadingPrimaryDiagnostics ? (
        <Loader />
      ) : (
        <div>
          {primaryDiagnostics.map((diagnostic) => (
            <div>
              <DiagnosticInfo
                diagnosticInfo={diagnostic}
                availableTimes={availableTimes?.available_times}
                specialistId={specialistId}
                fetchFunctions={[fetchDataAvailableTimes, fetchPrimaryDiagnostics]}
                primaryDiagnosticsSetter={setPrimaryDiagnostics}
                availableTimesSetter={setAvailableTimes}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default PrimaryDiagnosticsRequests;
