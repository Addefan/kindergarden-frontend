import { useEffect, useState } from "react";
import Loader from "@/components/UI/loader/Loader.jsx";
import { DateObject } from "react-multi-date-picker";
import AnalyticsPieChart from "@/components/analytics/charts/AnalyticsPieChart.jsx";
import SpecialistsInfoTable from "@/components/analytics/table/SpecialistsInfoTable.jsx";
import { ChartsWrapper } from "@/components/analytics/styled.js";
import { ReportTable } from "@/components/analytics/table/ReportTable.jsx";
import { ReportFilterPanel } from "@/components/analytics/filter_panel/ReportFilterPanel.jsx";
import { Title } from "@/components/analytics/styled.js";
import ConsultationsDiagnosticsCountBarChart from "@/components/analytics/charts/ConsultationsDiagnosticsCountBarChart.jsx";
import ConsultationsDiagnosticsDiagnosesBarChart from "@/components/analytics/charts/ConsultationsDiagnosticsDiagnosesBarChart.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import {
  getCertificationsStatApi,
  getConsultationsDiagnosticsAnalyticsApi,
  getTableDataApi,
} from "@/api/state/analytics.js";
import { getReportApi } from "@/api/state/report.js";
import { getChildrenCountApi } from "@/api/state/childrenCount.js";
import { prepareDataForPieChart } from "@/services/consultations.js";
import { changeTableDataApi } from "@/api/action/analytics.js";

const Analytics = () => {
  const [data, setData] = useState([]);
  const [consultationsDiagnosticsReportData, setConsultationsDiagnosticsReportData] = useState([]);
  const [reportData, setReportData] = useState({});
  const [childrenCountData, setChildrenCountData] = useState({});
  const [info, setInfo] = useState([]);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [changedData, setChangedData] = useState({});

  const [fetchCertificationStat, isLoading] = useLoaderAndErrors(getCertificationsStatApi);
  const [fetchTableData, isTableDataLoading] = useLoaderAndErrors(getTableDataApi);
  const [
    fetchConsultationsDiagnosticsReportData,
    isConsultationsDiagnosticsReportLoading,
  ] = useLoaderAndErrors(getConsultationsDiagnosticsAnalyticsApi);
  const [fetchReportData, isReportLoading] = useLoaderAndErrors(getReportApi);
  const [fetchChildrenCountData, isChildrenCountLoading] = useLoaderAndErrors(getChildrenCountApi);
  const [changeTableData] = useLoaderAndErrors(changeTableDataApi);

  useEffect(() => {
    (
      async () => {
        setIsPageLoading(true);
        try {
          const data = await Promise.all(
            [fetchConsultationsDiagnosticsReportData(),
              fetchCertificationStat(),
              fetchReportData({
                start_date: new DateObject().format("YYYY-MM-DD"),
                end_date: new DateObject().format("YYYY-MM-DD"),
              }),
              fetchChildrenCountData(),
              fetchTableData(),
            ]
          );

          setConsultationsDiagnosticsReportData(data[0]);
          setData(data[1]);
          setReportData(data[2]);
          setChildrenCountData(data[3]);
          setInfo(data[4]);
        } finally {
          setIsPageLoading(false);
        }
      }
    )()
  }, []);

  useEffect(() => {
    (async () => {
      const data = await getTableDataApi();
      setInfo(data);
    })()
  }, [changedData]);

  return (
    <>
      {isPageLoading || isLoading || isTableDataLoading ? (
        <Loader />
      ) : (
        <ChartsWrapper>
          <h2 className="fw-bold">Отчет по дням</h2>
          <Title>
            Количество детей в детском саду: {isChildrenCountLoading ? <Loader /> : childrenCountData.children_count}
          </Title>
          <ReportFilterPanel dataSetter={setReportData} fetchReportData={fetchReportData} />
          {isReportLoading ? <Loader /> : <ReportTable reportData={reportData} />}
          {isConsultationsDiagnosticsReportLoading ? (
            <Loader />
          ) : (
            <div className="d-flex flex-row">
              <ConsultationsDiagnosticsCountBarChart
                title="Пройденные консультации и первичные диагностики"
                data={consultationsDiagnosticsReportData}
              />
              <ConsultationsDiagnosticsDiagnosesBarChart title="Результаты" data={consultationsDiagnosticsReportData} />
            </div>
          )}

          <div className="d-flex flex-row">
            <AnalyticsPieChart title="Категориальный уровень педагогов" data={data} />

            {isConsultationsDiagnosticsReportLoading ? (
              <Loader />
            ) : (
              <div className="d-flex flex-row">
                <AnalyticsPieChart
                  title="Возраста детей с диагнозом РАС"
                  data={prepareDataForPieChart(consultationsDiagnosticsReportData?.ages.aut_spec_dis)}
                />
                <AnalyticsPieChart
                  title="Возраста детей с другим диагнозом"
                  data={prepareDataForPieChart(consultationsDiagnosticsReportData?.ages.other)}
                />
              </div>
            )}
          </div>
          <SpecialistsInfoTable changedData={changedData} changedDataSetter={setChangedData} tableDataSetter={setInfo} tableData={info} handleChange={changeTableData} />
        </ChartsWrapper>
      )}
    </>
  );
};

export default Analytics;
