import React, { useContext, useState } from "react";
import { DiagnosticBlock, MyBtnActive, MyHref } from "@/components/primary_diagnostics/styled.js";
import CustomCalendar from "@/components/primary_diagnostics/CustomCalendar.jsx";
import UserInfoForm from "@/components/primary_diagnostics/UserInfoForm.jsx";
import { EMPLOYEE } from "@/router/rules/rolesMap.js";
import InfoModal from "@/components/shared/info_modal/InfoModal.jsx";
import AuthContext from "@/contexts/AuthContext.jsx";

const DiagnosticInfo = ({ diagnosticInfo, availableTimes, specialistId, fetchFunctions,
                          availableTimesSetter,
                          primaryDiagnosticsSetter }) => {
  const { role } = useContext(AuthContext);
  const [showCustomCalendar, setShowCustomCalendar] = useState(false);
  const [showPatientInfo, setShowPatientInfo] = useState(false);
  const closeModalForm = (setCloseFunction) => {
    setCloseFunction(false);
  };
  return (
    <DiagnosticBlock className="d-flex justify-content-between">
      <div className="d-flex flex-column justify-content-center">
        <h4>{diagnosticInfo.full_name}</h4>
        <MyHref onClick={() => setShowPatientInfo(true)}>
          <u>Подробнее о заявке</u>
        </MyHref>
        <InfoModal
          title="Информация о диагностике"
          size="lg"
          handleClose={() => closeModalForm(setShowPatientInfo)}
          show={showPatientInfo}
        >
          {{
            child1: (
              <UserInfoForm diagnosticInfo={diagnosticInfo} closeFunction={() => closeModalForm(setShowPatientInfo)} />
            ),
          }}
        </InfoModal>
      </div>
      {role === EMPLOYEE && (
        <>
          <MyBtnActive onClick={() => setShowCustomCalendar(true)}>Записать на диагностику</MyBtnActive>
          <InfoModal
            title="Выбор даты и времени"
            handleClose={() => closeModalForm(setShowCustomCalendar)}
            show={showCustomCalendar}
          >
            {{
              child1: (
                <CustomCalendar
                  availableTimes={availableTimes}
                  diagnosticInfo={diagnosticInfo}
                  specialistId={specialistId}
                  closeFunction={() => closeModalForm(setShowCustomCalendar)}
                  fetchFunctions={fetchFunctions}
                  availableTimesSetter={availableTimesSetter}
                  primaryDiagnosticsSetter={primaryDiagnosticsSetter}
                />
              ),
            }}
          </InfoModal>
        </>
      )}
    </DiagnosticBlock>
  );
};
export default DiagnosticInfo;
