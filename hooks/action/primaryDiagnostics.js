import { useApiRequest } from "../api";
import { apiUrl } from "../utils";

export const usePrimaryDiagnosticsTimeSelect = ({ diagnosticInfo }) => {
  const { fetchData: fetchDataSetTime, isLoading: isLoadingSetTime } = useApiRequest({
    method: "put",
    url: `${apiUrl}/primaryDiagnostics/${diagnosticInfo.id}/`,
  });

  return { fetchDataSetTime, isLoadingSetTime };
};
