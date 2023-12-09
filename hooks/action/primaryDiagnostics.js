import { useApiRequest } from "../api";
import { apiUrl } from "../utils";

export const usePrimaryDiagnosticsTimeSelect = ({ diagnosticInfo, sendData }) => {
  const { fetchData: fetchDataSetTime, isLoading: isLoadingSetTime } = useApiRequest({
    method: "put",
    url: `${apiUrl}/primaryDiagnostics/${diagnosticInfo.id}/`,
    requestData: sendData,
  });

  return { fetchDataSetTime, isLoadingSetTime };
};
