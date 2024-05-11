import { useEffect, useState } from "react";
import moment from "moment";
import { Col, Container, Row } from "react-bootstrap";
import Loader from "@/components/UI/loader/Loader.jsx";
import { PieChartWrapper, Title } from "@/components/dashboard/GroupAttendance/styled.js";
import { GroupAttendancePieChart } from "@/components/dashboard/DashboardCharts/GroupAttendancePieChart.jsx";
import { GroupAttendanceFilterPanel } from "@/components/dashboard/GroupAttendance/GroupAttendanceFilterPanel.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getAttendanceApi } from "@/api/state/attendence.js";
import { apiUrl } from "@/services/consts.js";

export const GroupAttendanceComponent = ({ groups }) => {
  const groupAttendanceUrl = `${apiUrl}/attendance`
  const [groupAttendanceData, setGroupAttendanceData] = useState([]);
  const [fetchGroupAttendanceData, isGroupAttendanceLoading ] = useLoaderAndErrors(getAttendanceApi);
  useEffect(() => {

    (async () => {
      const data = await fetchGroupAttendanceData({ date: moment().format("YYYY-MM-DD") });
      setGroupAttendanceData(data);
    })();
  }, []);
  return (
    <Container className="mx-0">
      <Row>
        <Col className="ps-0">
          {isGroupAttendanceLoading ? (
            <Loader />
          ) : (
            <>
              <Title className="mt-0">Посещаемость</Title>
              {groupAttendanceData.total === 0 ? (
                <h3 className="text-center pt-2">Нет данных</h3>
              ) : (
                <PieChartWrapper>
                  <GroupAttendancePieChart groupAttendanceData={groupAttendanceData} />
                </PieChartWrapper>
              )}
            </>
          )}
        </Col>
        <Col className="pt-2">
          <GroupAttendanceFilterPanel
            fetchGroupAttendanceData={fetchGroupAttendanceData}
            groupAttendanceUrl={groupAttendanceUrl}
            groups={groups}
          />
        </Col>
      </Row>
    </Container>
  );
};
