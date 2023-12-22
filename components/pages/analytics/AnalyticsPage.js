import React, { useEffect } from "react";
import Loader from "components/shared/atoms/Loader";
import Header from "components/shared/moleculs/Header";
import { Col, Container, Row } from "react-bootstrap";
import moment from "moment";
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import { useCertificationsStat, useTableData } from "../../../hooks/state/analytics";
import CertificationsPieChart from "./components/Charts/CertificationsPieChart";
import SpecialistsInfoTable from "./components/Table";
import { ChartsWrapper, PieChartWrapper } from "./styled";

import { useApiRequest } from "../../../hooks/api";
import { apiUrl } from "../../../hooks/utils";
import { GroupAttendancePieChart } from "./components/Charts/GroupAttendancePieChart";
import { GroupAttendanceFilterPanel } from "./components/GroupAttendanceFilterPanel";

const AnalyticsPage = () => {
  const {
    data: groupAttendanceData,
    fetchData: fetchGroupAttendanceData,
    isLoading: isGroupAttendanceLoading,
  } = useApiRequest({ method: "get" });
  const groupAttendanceUrl = `${apiUrl}/attendance`;
  const { data, isLoading } = useCertificationsStat();
  const { data: info, isLoading: loading, changeTableData } = useTableData();
  useEffect(() => {
    fetchGroupAttendanceData({ date: moment().format("YYYY-MM-DD") }, groupAttendanceUrl);
  }, []);

  return (
    <>
      <Header />
      {isLoading || loading ? (
        <Loader />
      ) : (
        <ChartsWrapper>
          <Container className="mx-0">
            <Row>
              <Col className="ps-0">
                {isGroupAttendanceLoading ? (
                  <Loader />
                ) : groupAttendanceData.total === 0 ? (
                  <h3 className="text-center pt-2">Нет данных</h3>
                ) : (
                  <PieChartWrapper>
                    <GroupAttendancePieChart groupAttendanceData={groupAttendanceData} />
                  </PieChartWrapper>
                )}
              </Col>
              <Col className="pt-2">
                <GroupAttendanceFilterPanel
                  fetchGroupAttendanceData={fetchGroupAttendanceData}
                  groupAttendanceUrl={groupAttendanceUrl}
                />
              </Col>
            </Row>
          </Container>
          <CertificationsPieChart employeesPedagogicalCertification={data} />
          <SpecialistsInfoTable tableData={info} handleChange={changeTableData} />
        </ChartsWrapper>
      )}
    </>
  );
};

export default withRoutesRules(withAuthSecurity(AnalyticsPage));
