import React, { useState } from "react";
import { DiagnosticBlock, MyBtn, MyBtnActive, MyHref } from "../styled";
import CustomCalendar from "./pageComponents/CustomCalendar";
import ModalDiagnosticInfo from "./pageComponents/ModalDiagnosticInfo";
import UserInfoForm from "./pageComponents/UserInfoForm";
import { EMPLOYEE } from "../../../../roles/rolesMap";

const DiagnosticInfo = ({ diagnosticInfo, availableTimes, specialistId, fetchFunctions}) => {
  const role = localStorage.getItem("role");
  const [showCustomCalendar, setShowCustomCalendar] = useState(false);
  const [showPatientInfo, setShowPatientInfo] = useState(false);
  const closeModalForm = (setCloseFunction) => {
    setCloseFunction(false);
  };
  return (
    <DiagnosticBlock className="d-flex justify-content-between">
      <div className="d-flex flex-column justify-content-center">
        <h4>{diagnosticInfo.full_name}</h4>
        <MyHref onClick={() => setShowPatientInfo(true)}><u>Подробнее о заявке</u></MyHref>
        <ModalDiagnosticInfo title={"Информация о диагностике"}
                             size="lg"
                             handleClose={() => closeModalForm(setShowPatientInfo)}
                             show={showPatientInfo}>
          {{
            child1: <UserInfoForm diagnosticInfo={diagnosticInfo}
                                  closeFunction={() => closeModalForm(setShowPatientInfo)} />,
          }}
        </ModalDiagnosticInfo>
      </div>
      {role === EMPLOYEE && (
        <>
          <MyBtnActive onClick={() => setShowCustomCalendar(true)}>Записать на диагностику</MyBtnActive>
          <ModalDiagnosticInfo title={"Выбор даты и времени"}
                               handleClose={() => closeModalForm(setShowCustomCalendar)}
                               show={showCustomCalendar}>
            {{
              child1: <CustomCalendar availableTimes={availableTimes} diagnosticInfo={diagnosticInfo} specialistId={specialistId}
                                      closeFunction={() => closeModalForm(setShowCustomCalendar)} fetchFunctions={fetchFunctions} />,
            }}
          </ModalDiagnosticInfo>
        </>)
      }
    </DiagnosticBlock>
  );
};
export default DiagnosticInfo;
