import React, { useEffect, useState } from "react";
import Loader from "components/shared/atoms/Loader";
import Header from "components/shared/moleculs/Header";
import { Col, Container, Row } from "react-bootstrap";
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import { useCertificationsStat, useTableData } from "../../../hooks/state/analytics";
import CertificationsPieChart from "./components/Charts/CertificationsPieChart";
import SpecialistsInfoTable from "./components/Table";
import { ChartsWrapper, PieChartWrapper, GroupAttendanceFormButton } from "./styled";
import { useGroups } from "../../../hooks/state/groups";

import { useApiRequest } from "../../../hooks/api";
import { apiUrl } from "../../../hooks/utils";
import { GroupAttendancePieChart } from "./components/Charts/GroupAttendancePieChart";
import { FormSelect } from "../../shared/moleculs/FormComponents/FormSelect";
import { DateSelect } from "../../shared/moleculs/FormComponents/DateSelect";

const AnalyticsPage = () => {
  const [date, setDate] = useState("2023-11-02");
  const handleChangeDate = (event) => {
    setDate(event.target.value);
  };
  const [selectedGroup, setSelectedGroup] = useState("");
  const {
    data: groupAttendanceData,
    fetchData: fetchGroupAttendanceData,
    isLoading: isGroupAttendanceLoading,
  } = useApiRequest({ method: "get" });
  useEffect(() => {
    fetchGroupAttendanceData({ date }, `${apiUrl}/attendance`);
  }, [selectedGroup, date]);
  const { data: groups } = useGroups();
  const handleChangeGroup = (event) => {
    if (event.target.value) {
      const id = +event.target.value;
      const newGroup = groups.find((group) => group.id === id);

      setSelectedGroup(newGroup);
    } else {
      setSelectedGroup(null);
    }
  };

  const { data, isLoading } = useCertificationsStat();
  const { data: info, isLoading: loading, changeTableData } = useTableData();
  return (
    <>
      <Header />
      {isLoading || loading || isGroupAttendanceLoading ? (
        <Loader />
      ) : (
        <ChartsWrapper>
          <Container className="m-0">
            <Row>
              <Col className="ps-0">
                <PieChartWrapper>
                  <GroupAttendancePieChart groupAttendanceData={groupAttendanceData} />
                </PieChartWrapper>
              </Col>
              <Col className="pt-2">
                <DateSelect initialValue={date} handleChangeDate={handleChangeDate} />
                <div className="input-group me-2 my-2" role="group" aria-label="First group">
                  <FormSelect defaultValue={null} labelId="group" handleChangeValue={handleChangeGroup}>
                    <>
                      <option value={null}>Все группы</option>
                      {groups.map((group) => (
                        <option key={group.id} value={group.id}>
                          {group.name}
                        </option>
                      ))}
                    </>
                  </FormSelect>
                </div>
                <GroupAttendanceFormButton>Применить</GroupAttendanceFormButton>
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
