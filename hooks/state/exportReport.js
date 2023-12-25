import { useApiRequest } from "../api";
import { apiUrl } from "../utils";

export const useExportReport = () => {
  const exportReportUrl = `${apiUrl}/report/download`;
  const {
    data: exportedReportData,
    fetchData: fetchExportedReportData,
    isLoading: isExportedReportLoading,
  } = useApiRequest({ method: "get", url: exportReportUrl, requestOptions: { responseType: "blob" } });

  const downloadBlob = ({ data, fileName }) => {
    const href = URL.createObjectURL(data);
    const link = document.createElement("a");
    link.href = href;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(href);
  };

  return { exportedReportData, fetchExportedReportData, downloadBlob, isExportedReportLoading };
};
