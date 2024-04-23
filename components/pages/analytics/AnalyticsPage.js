import React, { useEffect } from "react";
import Loader from "components/shared/atoms/Loader";
import Header from "components/shared/moleculs/Header";
import { DateObject } from "react-multi-date-picker";
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import {
  useCertificationsStat,
  useConsultationsDiagnosticsAnalytics,
  useTableData,
} from "../../../hooks/state/analytics";
import AnalyticsPieChart from "./components/Charts/AnalyticsPieChart";
import SpecialistsInfoTable from "./components/Table";
import { ChartsWrapper } from "./styled";
import { ReportTable } from "./components/Table/ReportTable";
import { ReportFilterPanel } from "./components/FilterPanel/ReportFilterPanel";
import { useReport } from "../../../hooks/state/report";
import { Title } from "../kids/dashboards/styled";
import { useChildrenCount } from "../../../hooks/state/childrenCount";
import ConsultationsDiagnosticsCountBarChart from "./components/Charts/ConsultationsDiagnosticsCountBarChart";
import ConsultationsDiagnosticsDiagnosesBarChart from "./components/Charts/ConsultationsDiagnosticsDiagnosesBarChart";

const AnalyticsPage = () => {
  const { data, isLoading } = useCertificationsStat();
  const { data: info, isLoading: loading, changeTableData } = useTableData();
  const {
    consultationsDiagnosticsReportData,
    fetchConsultationsDiagnosticsReportData,
    prepareDataForPieChart,
    isConsultationsDiagnosticsReportLoading,
  } = useConsultationsDiagnosticsAnalytics();
  const { reportData, fetchReportData, isReportLoading } = useReport();
  const { childrenCountData, fetchChildrenCountData, isChildrenCountLoading } = useChildrenCount();

  useEffect(() => {
    fetchConsultationsDiagnosticsReportData();
  }, []);

  useEffect(() => {
    fetchReportData({
      start_date: new DateObject().format("YYYY-MM-DD"),
      end_date: new DateObject().format("YYYY-MM-DD"),
    });
  }, []);

  useEffect(() => {
    fetchChildrenCountData();
  }, []);

  return (
    <>
      <Header />
      {isLoading || loading ? (
        <Loader />
      ) : (
        <ChartsWrapper>
          <h2 className="fw-bold">Отчет по дням</h2>
          <Title>
            Количество детей в детском саду: {isChildrenCountLoading ? <Loader /> : childrenCountData.children_count}
          </Title>
          <ReportFilterPanel fetchReportData={fetchReportData} />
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
          <SpecialistsInfoTable tableData={info} handleChange={changeTableData} />
        </ChartsWrapper>
      )}
    </>
  );
};

export default withRoutesRules(withAuthSecurity(AnalyticsPage));
