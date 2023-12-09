import { useApiRequest } from "../api";
import { apiUrl } from "../utils";

export const usePrimaryDiagnosticsSpecialistAvailableTimes = ({ specialistId }) => {
  const {
    fetchData: fetchDataAvailableTimes,
    isLoading: isLoadingAvailableTimesIsLoading,
    data: dataAvailableTimes,
  } = useApiRequest({
    method: "get",
    url: `${apiUrl}/primaryDiagnostics/specialistAvailableTimes/${specialistId}`,
  });

  return { fetchDataAvailableTimes, isLoadingAvailableTimesIsLoading, dataAvailableTimes };
};

export const usePrimaryDiagnostics = () => {
  const {
    fetchData: fetchDataPrimaryDiagnostics,
    isLoading: isLoadingPrimaryDiagnostics,
    data: dataPrimaryDiagnostics,
  } = useApiRequest({
    method: "get",
    url: `${apiUrl}/primaryDiagnostics/`,
  });

  return { fetchDataPrimaryDiagnostics, isLoadingPrimaryDiagnostics, dataPrimaryDiagnostics };
};
