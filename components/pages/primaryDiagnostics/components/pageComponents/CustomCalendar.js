import SelectDay from "./SelectDay";
import SelectTime from "./SelectTime";
import { MyBtnActive, MyBtnModalClose } from "../../styled";
import React, { useState } from "react";
import { useApiRequest } from "../../../../../hooks/api";
import { apiUrl } from "../../../../../hooks/utils";
import Loader from "../../../consultations/components/pageComponents/Loader";
import EditForm from "../../../consultations/components/pageComponents/EditForm";

const CustomCalendar = ({availableTimes, diagnosticInfo, closeFunction, specialistId, fetchFunctions}) => {
  const [activeDate, setActiveDate] = useState(availableTimes[0]?.date);
  const [sendData, setSendData] = useState(diagnosticInfo)
  const {
    fetchData: fetchDataSetTime,
    isLoading: isLoadingSetTime,
    data: dataDiagnosticInfo,
  } = useApiRequest({
    method: "put",
    url:  `${apiUrl}/primaryDiagnostics/${diagnosticInfo.id}/`,
    requestData: sendData,
  });
  const changeActiveDate = (activeDate) => {
    setActiveDate(activeDate);
  };
  const submitCalendar = async () => {
    try {
      await fetchDataSetTime();
      await fetchFunctions[0]();
      await fetchFunctions[1]();
    } catch (error) {
      console.error(error);
    } finally {
      closeFunction();
    }
  };
  return (
  isLoadingSetTime ? <Loader /> :
  <div className="d-flex flex-column">
      <SelectDay availableDates={availableTimes} activeDate={activeDate}
                 changeActiveDate={changeActiveDate} />
      <SelectTime availableDates={availableTimes} activeDate={activeDate} sendData={sendData} setSendData={setSendData} specialistId={specialistId} />
      <div className="d-flex flex-row justify-content-between">
        <MyBtnModalClose onClick={closeFunction}>Закрыть</MyBtnModalClose>
        <MyBtnActive onClick={submitCalendar}>Записать</MyBtnActive>
      </div>
    </div>
  );
};
export default CustomCalendar;