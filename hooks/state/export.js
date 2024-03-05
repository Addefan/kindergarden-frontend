import { useApiRequest } from "../api";

export const useExport = ({ exportUrl }) => {
  const {
    data: exportedData,
    fetchData: fetchExportedData,
    isLoading: isExportedLoading,
  } = useApiRequest({ method: "get", url: exportUrl, requestOptions: { responseType: "blob" } });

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

  return { exportedData, fetchExportedData, downloadBlob, isExportedLoading };
};
