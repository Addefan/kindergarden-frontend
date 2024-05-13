import moment from "moment";
import { MyBtnDay, MyBtnDayActive } from "@/components/primary_diagnostics/styled.js";
import { capitalize } from "@/services/strings.js";

const SelectDay = ({ availableDates, activeDate, changeActiveDate }) => (
  <div className="d-flex mb-3 justify-content-center align-items-center">
    {availableDates.map((availableDate, index) => {
      const fullDate = moment(availableDate?.date);
      return activeDate === availableDate.date ? (
        <MyBtnDayActive key={index} onClick={() => changeActiveDate(availableDate.date)}>
          {capitalize(fullDate.format("dd DD"))}
        </MyBtnDayActive>
      ) : (
        <MyBtnDay key={index} onClick={() => changeActiveDate(availableDate.date)} variant="primary">
          {capitalize(fullDate.format("dd DD"))}
        </MyBtnDay>
      );
    })}
  </div>
);
export default SelectDay;
