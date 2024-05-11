import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const changeTableDataApi = async (tableData, specialistID) => {
  const changedSpecialist = tableData
    .filter((specialist) => specialist.id === specialistID)
    .map((specialist) => ({ ...specialist, is_in_fam_sup_center: !specialist.is_in_fam_sup_center }));
  await api.put(`${apiUrl}/specialists/${specialistID}/`, changedSpecialist.pop());

  return changedSpecialist.map((specialist) =>
    specialist.id === specialistID ? { ...changedSpecialist.pop() } : { ...specialist }
  );
};
