import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { apiUrl } from "../utils";
import AuthContext from "../../contexts/auth-context";
import { useApiRequest } from "../api";

const modifyDataConsultationsDiagnosticsAnalytics = (data) => {
  Object.entries(data.ages).forEach(([, info]) => {
    Object.entries(info).forEach(([age]) => {
      if (age % 10 === 1 && age % 100 !== 11) {
        info[`${age  } год`] = info[age];
      } else if ([2, 3, 4].includes(age % 10) && ![12, 13, 14].includes(age % 100)) {
        info[`${age  } года`] = info[age];
      } else {
        info[`${age  } лет`] = info[age];
      }
      delete info[age];
    });
  });
  return data;
};
const prepareDataForPieChart = (data) => {
  const labels = [];
  const values = [];
  Object.entries(data).forEach(([key, value]) => {
    labels.push(key);
    values.push(value);
  });
  return { labels, values };
};

export const useConsultationsDiagnosticsAnalytics = () => {
  const consultationsDiagnosticsReportUrl = `${apiUrl}/consultationsPrimaryDiagnosticAnalytics`;
  const {
    data: consultationsDiagnosticsReportData,
    fetchData: fetchConsultationsDiagnosticsReportData,
    isLoading: isConsultationsDiagnosticsReportLoading,
  } = useApiRequest({
    method: "get",
    url: consultationsDiagnosticsReportUrl,
    modifyData: modifyDataConsultationsDiagnosticsAnalytics,
  });

  return {
    consultationsDiagnosticsReportData,
    fetchConsultationsDiagnosticsReportData,
    prepareDataForPieChart,
    isConsultationsDiagnosticsReportLoading,
  };
};

export const useCertificationsStat = () => {
  const url = `${apiUrl}/pedagogical_certifications/stats`;
  const categories = {
    "High category": "Высшая категория",
    "First category": "Первая категория",
    "Fitness for the job": "СЗД",
  };
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [, setIsError] = useState(false);
  const { getToken } = useContext(AuthContext);

  useEffect(() => {
    const dataForPie = (stats) => {
      const labels = [];
      const values = [];
      stats.forEach((element) => {
        labels.push(categories[element.category]);
        values.push(element.quantity);
      });
      return { labels, values };
    };
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);
      try {
        const response = await axios({
          method: "get",
          url,
          headers: {
            "Content-Type": "application/json",
            accept: "application/json",
            Authorization: `Token ${getToken()}`,
          },
        });
        setData(dataForPie(response.data));
      } catch (e) {
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [url]);

  return { data, isLoading };
};

export const useTableData = () => {
  const url = `${apiUrl}/specialists/`;
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [, setIsError] = useState(false);
  const [changedData, setChangedData] = useState({});
  const { getToken } = useContext(AuthContext);

  useEffect(() => {
    setIsLoading(true);
    // TODO методы должны назваться глаголами, а не существительными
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
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);
      try {
        const response = await axios({
          method: "get",
          url,
          headers: {
            "Content-Type": "application/json",
            accept: "application/json",
            Authorization: `Token ${getToken()}`,
          },
        });
        setData(dataForTable(response.data));
      } catch (e) {
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [url, changedData]);

  const changeTableData = async (tableData, specialistID) => {
    setIsLoading(true);
    const changedSpecialist = tableData
      .filter((specialit) => specialit.id === specialistID)
      .map((specialist) => ({ ...specialist, is_in_fam_sup_center: !specialist.is_in_fam_sup_center }));
    fetch(`${url}${specialistID}/`, {
      method: "put",
      body: JSON.stringify(changedSpecialist.pop()),
      headers: {
        "Content-Type": "application/json",
        accept: "application/json",
        Authorization: `Token ${getToken()}`,
      },
    })
      .then(async () => {
        setChangedData(
          tableData.map((specialist) =>
            specialist.id === specialistID ? { ...changedSpecialist.pop() } : { ...specialist }
          )
        );
      })
      .catch(async (error) => {
        setIsError(error);
      });
    setIsLoading(false);
  };
  return { data, isLoading, changeTableData };
};
