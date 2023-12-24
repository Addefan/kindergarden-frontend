import React, { useEffect } from "react";
import Loader from "components/shared/atoms/Loader";
import Header from "components/shared/moleculs/Header";
import { DateObject } from "react-multi-date-picker";
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import { useCertificationsStat, useTableData } from "../../../hooks/state/analytics";
import CertificationsPieChart from "./components/Charts/CertificationsPieChart";
import SpecialistsInfoTable from "./components/Table";
import { ChartsWrapper } from "./styled";
import { ReportTable } from "./components/Table/ReportTable";
import { ReportFilterPanel } from "./components/ReportFilterPanel";
import { useReport } from "../../../hooks/state/report";

const AnalyticsPage = () => {
  const { data, isLoading } = useCertificationsStat();
  const { data: info, isLoading: loading, changeTableData } = useTableData();
  const { reportData, fetchReportData, isReportLoading } = useReport();

  useEffect(() => {
    fetchReportData({
      start_date: new DateObject().format("YYYY-MM-DD"),
      end_date: new DateObject().format("YYYY-MM-DD"),
    });
  }, []);

  return (
    <>
      <Header />
      {isLoading || loading ? (
        <Loader />
      ) : (
        <ChartsWrapper>
          <ReportFilterPanel fetchReportData={fetchReportData} />
          {isReportLoading ? <Loader /> : <ReportTable reportData={reportData} />}
          <CertificationsPieChart employeesPedagogicalCertification={data} />
          <SpecialistsInfoTable tableData={info} handleChange={changeTableData} />
        </ChartsWrapper>
      )}
    </>
  );
};

export default withRoutesRules(withAuthSecurity(AnalyticsPage));
