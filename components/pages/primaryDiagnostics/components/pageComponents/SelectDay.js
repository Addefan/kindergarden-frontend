import React from "react";
import { Button } from "react-bootstrap";
import { weekDays } from "../../mappers";
import { MyBtnDay, MyBtnDayActive } from "../../styled";

const SelectDay = ({ availableDates, activeDate, changeActiveDate }) => {
  return (
    <div className="d-flex mb-3 justify-content-center align-items-center">
      {availableDates.map((availableDate, index) => {
        {
          const fullDate = new Date(availableDate?.date);
          return (activeDate === availableDate.date ?
              <MyBtnDayActive key={index}
                               onClick={() => changeActiveDate(availableDate.date)}>
                {weekDays[fullDate.getDay()]} {fullDate.getDate()}</MyBtnDayActive> :
              <MyBtnDay key={index}
                        onClick={() => changeActiveDate(availableDate.date)} variant="primary">
                {weekDays[fullDate.getDay()]} {fullDate.getDate()}</MyBtnDay>
          );
        }
      })}
    </div>
  );
};
export default SelectDay;