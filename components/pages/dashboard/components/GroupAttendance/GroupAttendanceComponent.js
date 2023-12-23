import React, { useEffect } from "react";
import moment from "moment";
import { Col, Container, Row } from "react-bootstrap";
import Loader from "../../../../shared/atoms/Loader";
import { Title } from "../../../kids/dashboards/styled";
import { PieChartWrapper } from "./styled";
import { GroupAttendancePieChart } from "../Charts/GroupAttendancePieChart";
import { GroupAttendanceFilterPanel } from "./GroupAttendanceFilterPanel";
import { useGroupAttendance } from "../../../../../hooks/state/groupAttendance";

export const GroupAttendanceComponent = ({ groups }) => {
  const { groupAttendanceData, fetchGroupAttendanceData, isGroupAttendanceLoading, groupAttendanceUrl } =
    useGroupAttendance();
  useEffect(() => {
    fetchGroupAttendanceData({ date: moment().format("YYYY-MM-DD") });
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
