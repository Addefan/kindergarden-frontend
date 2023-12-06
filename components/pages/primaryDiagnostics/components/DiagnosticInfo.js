import React, { useEffect, useState } from "react";
import { DiagnosticBlock } from "../styled";
import SelectDay from "./pageComponents/SelectDay";

const DiagnosticInfo = ({ diagnosticInfo, availableTimes }) => {
  const [activeDate, setActiveDate] = useState(availableTimes[0]?.date);
  const changeActiveDate = (activeDate) => {
    setActiveDate(activeDate);
  };
  return (
    <DiagnosticBlock className="d-flex justify-content-between">
      <div className="d-flex flex-column justify-content-center">
        <h4>{diagnosticInfo.full_name} {diagnosticInfo.phone_number}</h4>
        <span>Читать подробнее</span>
      </div>
      <div className="d-flex flex-column">
        <SelectDay availableDates={availableTimes} activeDate={activeDate}
                   changeActiveDate={changeActiveDate} />
        {/*<SelectTime available_times={availableTimes} activeDate={activeDate}*/}
        {/*            specialistId={specialist.id}/>*/}
      </div>
    </DiagnosticBlock>
  );
};
export default DiagnosticInfo;
