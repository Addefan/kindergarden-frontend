import React, { useEffect, useState } from "react";
import { DiagnosticBlock, MyBtn, MyBtnActive } from "../styled";
import SelectDay from "./pageComponents/SelectDay";
import { Button } from "react-bootstrap";
import SelectTime from "./pageComponents/SelectTime";
import CustomCalendar from "./pageComponents/CustomCalendar";
import ModalDiagnosticInfo from "./pageComponents/ModalDiagnosticInfo";
import UserInfo from "./pageComponents/UserInfo";

const DiagnosticInfo = ({ diagnosticInfo, availableTimes }) => {
  const [showCustomCalendar, setShowCustomCalendar] = useState(false);
  const [showPatientInfo, setShowPatientInfo] = useState(false);

  const closeModalForm = (setCloseFunction) => {
    setCloseFunction(false)
  }
  return (
    <DiagnosticBlock className="d-flex justify-content-between">
      <div className="d-flex flex-column justify-content-center">
        <h4>{diagnosticInfo.full_name}</h4>
        <span onClick={() => setShowPatientInfo(true)}>Читать подробнее</span>
        <ModalDiagnosticInfo title={"Информация о диагностике"}
                             size="lg"
                             handleClose={() => closeModalForm(setShowPatientInfo)}
                             show={showPatientInfo}>
          {{
            child1: <UserInfo diagnosticInfo={diagnosticInfo} closeFunction={() => closeModalForm(setShowPatientInfo)} />,
          }}
        </ModalDiagnosticInfo>
      </div>
      <MyBtnActive onClick={() => setShowCustomCalendar(true)}>Календарь</MyBtnActive>
      <ModalDiagnosticInfo title={"Запись пациента"}
               handleClose={() => closeModalForm(setShowCustomCalendar)}
               show={showCustomCalendar}>
        {{
          child1: <CustomCalendar availableTimes={availableTimes} closeFunction={() => closeModalForm(setShowCustomCalendar)} />,
        }}
      </ModalDiagnosticInfo>
    </DiagnosticBlock>
  );
};
export default DiagnosticInfo;
