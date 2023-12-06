import React, { useEffect } from "react";
import { DiagnosticBlock } from "../styled";

const DiagnosticInfo = ({ diagnosticInfo, availableTimes }) => {
  return (
    <DiagnosticBlock className="d-flex justify-content-between">
      <div className="d-flex flex-column justify-content-center">
        <h4>{diagnosticInfo.full_name} {diagnosticInfo.phone_number}</h4>
        <span>Читать подробнее</span>
      </div>
      <div className="d-flex flex-column">
        {/*<SelectDay available_times={availableTimes} activeDate={activeDate}*/}
        {/*           changeActiveDate={changeActiveDate} spcecialistId={specialist.id} leftRange={leftRange} changeRange={changeRange}/>*/}
        {/*<SelectTime available_times={availableTimes} activeDate={activeDate}*/}
        {/*            specialistId={specialist.id}/>*/}
      </div>
    </DiagnosticBlock>
  );
};
export default DiagnosticInfo;
