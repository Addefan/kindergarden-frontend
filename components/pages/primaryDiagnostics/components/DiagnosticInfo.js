import React, { useEffect, useState } from "react";
import { DiagnosticBlock, MyBtn, MyBtnActive } from "../styled";
import SelectDay from "./pageComponents/SelectDay";
import { Button } from "react-bootstrap";
import SelectTime from "./pageComponents/SelectTime";

const DiagnosticInfo = ({ diagnosticInfo, availableTimes }) => {
  const [activeDate, setActiveDate] = useState(availableTimes[0]?.date);
  const [showCalendar, setShowCalendar] = useState(false);
  const changeActiveDate = (activeDate) => {
    setActiveDate(activeDate);
  };
  return (
    <DiagnosticBlock className="d-flex justify-content-between">
      <div className="d-flex flex-column justify-content-center">
        <h4>{diagnosticInfo.full_name} {diagnosticInfo.phone_number}</h4>
        <span>Читать подробнее</span>
      </div>
      {showCalendar ?
        <div className="d-flex flex-column">
          <SelectDay availableDates={availableTimes} activeDate={activeDate}
                     changeActiveDate={changeActiveDate} />
          {/*<SelectTime available_times={availableTimes} activeDate={activeDate}/>;*/}
          <div className="d-flex flex-row justify-content-between">
            <MyBtnActive onClick={() => setShowCalendar(false)}>Скрыть</MyBtnActive>
            <MyBtnActive>Записать</MyBtnActive>
          </div>
        </div> :
        <MyBtnActive onClick={() => setShowCalendar(true)}>Календарь</MyBtnActive>
      }
    </DiagnosticBlock>
  )
    ;
};
export default DiagnosticInfo;
