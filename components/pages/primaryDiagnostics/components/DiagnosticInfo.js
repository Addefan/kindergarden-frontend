import React, { useEffect } from "react";

const DiagnosticInfo = ({ diagnosticInfo, availableTimes }) => {
  return (
    <div>
      <div className="d-flex flex-column justify-content-center">
        <h4>{diagnosticInfo.full_name} {diagnosticInfo.phone_number}</h4>
        <span>Читать подробнее</span>
      </div>
      <div className="d-flex flex-column" style={{width: "400px"}}>
        <SelectDay available_times={availableTimes} activeDate={activeDate}
                   changeActiveDate={changeActiveDate} spcecialistId={specialist.id} leftRange={leftRange} changeRange={changeRange}/>
        <SelectTime available_times={availableTimes} activeDate={activeDate}
                    specialistId={specialist.id}/>
      </div>
    </div>
  );
};
export default DiagnosticInfo;
