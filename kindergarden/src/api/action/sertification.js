import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const addEditCertificationApi = async ({ certificationData, values, setValues, specialistId, edit = false }) => {
  const urlCertification = `${apiUrl}/pedagogical_certifications/`;
  let response; // Declare response variable outside the conditional blocks
  if (!edit) {
    response = await api.put(`${urlCertification}${certificationData.id}/`, {
      ...certificationData,
      specialist: specialistId,
    });
  } else {
    response = await api.post(urlCertification, { ...certificationData, specialist: specialistId });
  }
  const certificationValues = values.pedagogical_certifications.filter((value) => value.id !== certificationData.id);
  setValues({
    ...values,
    pedagogical_certifications: [...certificationValues, { ...response.data, isEditing: false }],
  });
  return response.data;
};

export const deleteCertificationApi = async ({ certificationData, values, setValues }) => {
  const urlCertification = `${apiUrl}/pedagogical_certifications/`;
  const response = await api.delete(`${urlCertification}${certificationData.id}/`);
  const certificationValues = values.pedagogical_certifications.filter((value) => value.id !== certificationData.id);
  setValues({ ...values, pedagogical_certifications: [...certificationValues] });
  return response.data;
};
