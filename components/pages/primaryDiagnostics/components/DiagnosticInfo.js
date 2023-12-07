import React, {useState } from "react";
import { DiagnosticBlock, MyBtn, MyBtnActive, MyHref } from "../styled";
import CustomCalendar from "./pageComponents/CustomCalendar";
import ModalDiagnosticInfo from "./pageComponents/ModalDiagnosticInfo";
import UserInfoForm from "./pageComponents/UserInfoForm";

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
        <MyHref onClick={() => setShowPatientInfo(true)}><u>Читать подробнее</u></MyHref>
        <ModalDiagnosticInfo title={"Информация о диагностике"}
                             size="lg"
                             handleClose={() => closeModalForm(setShowPatientInfo)}
                             show={showPatientInfo}>
          {{
            child1: <UserInfoForm diagnosticInfo={diagnosticInfo} closeFunction={() => closeModalForm(setShowPatientInfo)} />,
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
