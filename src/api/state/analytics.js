import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";
import { categories } from "@/utils/enums.js";
import { modifyDataConsultationsDiagnosticsAnalytics } from "@/services/consultations.js";

export const getCertificationsStatApi = async () => {
  const response = await api.get(`${apiUrl}/pedagogical_certifications/stats`);

  const dataForPie = (stats) => {
    const labels = [];
    const values = [];
    stats.forEach((element) => {
      labels.push(categories[element.category]);
      values.push(element.quantity);
    });
    return { labels, values };
  };

  return dataForPie(response.data);
};

export const getConsultationsDiagnosticsAnalyticsApi = async () => {
  const response = await api.get(`${apiUrl}/consultationsPrimaryDiagnosticAnalytics`);
  return modifyDataConsultationsDiagnosticsAnalytics(response.data);
};

export const getTableDataApi = async () => {
  const response = await api.get(`${apiUrl}/specialists/`);

  const dataForTable = (tableData) => {
    tableData = tableData.map((specialist) => {
      const modifiedSpecialist = {}; // Создаем объект для модифицированных свойств
      Object.keys(specialist).forEach((key) => {
        const value = specialist[key];
        if (Array.isArray(value) && value.length > 1) {
          modifiedSpecialist[key] = value.join(";\n");
        } else {
          modifiedSpecialist[key] = value;
        }
      });
      return modifiedSpecialist;
    });
    return tableData;
  };

  return dataForTable(response.data);
};
