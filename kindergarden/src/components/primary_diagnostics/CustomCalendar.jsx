import { useState } from "react";
import SelectDay from "@/components/primary_diagnostics/SelectDay.jsx";
import SelectTime from "@/components/primary_diagnostics/SelectTime.jsx";
import { MyBtnActive, MyBtnModalClose } from "@/components/primary_diagnostics/styled.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { updatePrimaryDiagnosticsTimeSelectApi } from "@/api/action/primaryDiagnostics.js";

const CustomCalendar = ({ availableTimes, diagnosticInfo, closeFunction, specialistId, fetchFunctions,
                          availableTimesSetter,
                          primaryDiagnosticsSetter }) => {
  const [activeDate, setActiveDate] = useState(availableTimes[0]?.date);
  const [sendData, setSendData] = useState(diagnosticInfo);
  const [ updateDataSetTime, isLoadingSetTime ] = useLoaderAndErrors(updatePrimaryDiagnosticsTimeSelectApi);

  const changeActiveDate = (currentActiveDate) => {
    setActiveDate(currentActiveDate);
  };
  const submitCalendar = async () => {
    try {
      await updateDataSetTime({diagnosticId: diagnosticInfo.id, data: sendData});
      availableTimesSetter(await fetchFunctions[0]({ specialistId }));
      primaryDiagnosticsSetter(await fetchFunctions[1]());
    } catch (error) {
      console.error(error);
    } finally {
      closeFunction();
    }
  };
  return isLoadingSetTime ? (
    <Loader />
  ) : (
    <div className="d-flex flex-column">
      <SelectDay availableDates={availableTimes} activeDate={activeDate} changeActiveDate={changeActiveDate} />
      <SelectTime
        availableDates={availableTimes}
        activeDate={activeDate}
        sendData={sendData}
        setSendData={setSendData}
        specialistId={specialistId}
      />
      <div className="d-flex flex-row justify-content-between">
        <MyBtnModalClose onClick={closeFunction}>Закрыть</MyBtnModalClose>
        <MyBtnActive onClick={submitCalendar}>Записать</MyBtnActive>
      </div>
    </div>
  );
};
export default CustomCalendar;
