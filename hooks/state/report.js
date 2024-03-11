import { useApiRequest } from "../api";
import { apiUrl } from "../utils";

export const useReport = () => {
  const reportUrl = `${apiUrl}/report`;
  const {
    data: reportData,
    fetchData: fetchReportData,
    isLoading: isReportLoading,
  } = useApiRequest({ method: "get", url: reportUrl });

  return { reportData, fetchReportData, isReportLoading };
};
