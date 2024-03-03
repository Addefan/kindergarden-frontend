import { useApiRequest } from "../api";
import { apiUrl } from "../utils";

export const useGroupAttendance = () => {
  const groupAttendanceUrl = `${apiUrl}/attendance`;
  const {
    data: groupAttendanceData,
    fetchData: fetchGroupAttendanceData,
    isLoading: isGroupAttendanceLoading,
  } = useApiRequest({ method: "get", url: groupAttendanceUrl });

  return { groupAttendanceData, fetchGroupAttendanceData, isGroupAttendanceLoading, groupAttendanceUrl };
};
