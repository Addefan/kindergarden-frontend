import React, { useState } from "react";
import { MyBtn, MyBtnActive, MyBtnTime, MyBtnTimeActive } from "../../styled";

const SelectTime = ({ availableDates, activeDate, specialistId }) => {
  const [currentTime, setCurrentTime] = useState({});
  const clickedButton = (e) => {
    console.log(e);
    setCurrentTime(
      {
          start: JSON.parse(e.target.value).start,
          end: JSON.parse(e.target.value).end }
    )
  };
  return (
    <div className="d-flex mb-3 flex-wrap justify-content-center">
      {availableDates.map((availableDate, index) => {
        return availableDate?.date === activeDate ? (
          <>
            {availableDate.timeslots.map((time, index) => (
              currentTime?.start === time.start ?
                <MyBtnTimeActive key={index}
                    value={JSON.stringify(time)}
                    onClick={(e) => clickedButton(e)}
                >
                  {new Date(time.start).toLocaleString("default", {
                    hour: "numeric",
                    minute: "numeric",
                  })}
                </MyBtnTimeActive> :
                <MyBtnTime key={index}
                       value={JSON.stringify(time)}
                       onClick={(e) => clickedButton(e)}
                >
                  {new Date(time.start).toLocaleString("default", {
                    hour: "numeric",
                    minute: "numeric",
                  })}
                </MyBtnTime>
            ))}
          </>
        ) : null
      })}
    </div>
  );
};
export default SelectTime;
