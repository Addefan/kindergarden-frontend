import SelectDay from "./SelectDay";
import SelectTime from "./SelectTime";
import { MyBtnActive, MyBtnModalClose } from "../../styled";
import React, { useState } from "react";

const CustomCalendar = ({closeFunction, availableTimes}) => {
  const [activeDate, setActiveDate] = useState(availableTimes[0]?.date);
  const changeActiveDate = (activeDate) => {
    setActiveDate(activeDate);
  };
  return (
    <div className="d-flex flex-column">
      <SelectDay availableDates={availableTimes} activeDate={activeDate}
                 changeActiveDate={changeActiveDate} />
      <SelectTime availableDates={availableTimes} activeDate={activeDate} />
      <div className="d-flex flex-row justify-content-between">
        <MyBtnModalClose onClick={closeFunction}>Закрыть</MyBtnModalClose>
        <MyBtnActive>Записать</MyBtnActive>
      </div>
    </div>
  );
};
export default CustomCalendar;