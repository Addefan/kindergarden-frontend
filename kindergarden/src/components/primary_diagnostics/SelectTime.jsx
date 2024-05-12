import moment from "moment";
import { MyBtnTime, MyBtnTimeActive } from "@/components/primary_diagnostics/styled.js";

const SelectTime = ({ availableDates, activeDate, sendData, setSendData, specialistId }) => {
  const clickedButton = (e) => {
    setSendData((prevSendData) => ({
      ...prevSendData,
      start_time: JSON.parse(e.target.value).start,
      end_time: JSON.parse(e.target.value).end,
      specialist: specialistId,
    }));
  };
  return (
    <div className="d-flex mb-3 flex-wrap justify-content-center">
      {availableDates.map((availableDate) =>
        availableDate?.date === activeDate ? (
          <>
            {availableDate.timeslots.map((time, index) =>
              sendData?.start_time === time.start ? (
                <MyBtnTimeActive key={index} value={JSON.stringify(time)} onClick={(e) => clickedButton(e)}>
                  {moment(time.start).format("HH:mm")}
                </MyBtnTimeActive>
              ) : (
                <MyBtnTime key={index} value={JSON.stringify(time)} onClick={(e) => clickedButton(e)}>
                  {moment(time.start).format("HH:mm")}
                </MyBtnTime>
              )
            )}
          </>
        ) : null
      )}
    </div>
  );
};
export default SelectTime;
