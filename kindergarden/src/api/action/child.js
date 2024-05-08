import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";
import FormData from "form-data";

export const updateChildApi = async ({ id, values }) => {
  const response = await api.put(`${apiUrl}/children/${id}/`, values);
  return response.data;
};

export const updateCertificateApi = async ({ id, values }) => {
  const response = await api.put(`${apiUrl}/children/${id}/birthCertificate/`, values);
  return response.data;
};

export const updateCertificateScanApi = async ({ id, values }) => {
  const fd = new FormData();
  fd.append("birth_certificate_scan", values.birth_certificate_scan);

  const response = await api.patch(`${apiUrl}/children/${id}/`, fd, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const updateAnamnesisApi = async ({ id, values }) => {
  const response = await api.put(`${apiUrl}/children/${id}/anamnesis/`, values);
  return response.data;
};

export const updateAnamnesisScanApi = async ({ id, values }) => {
  const fd = new FormData();
  fd.append("medcomission_scan", values.medcomission_scan);

  const response = await api.patch(`${apiUrl}/children/${id}/`, fd, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const updatePmpkApi = async ({ id, values }) => {
  const fd = new FormData();
  fd.append("pmpk", values.pmpk);

  const response = await api.patch(`${apiUrl}/children/${id}/`, fd, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};
