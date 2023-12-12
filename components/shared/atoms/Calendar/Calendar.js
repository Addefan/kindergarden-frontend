import React from "react";
import DatePicker from "react-datepicker";
import ru from "date-fns/locale/ru";
import { DatePickerWrapper } from "./styled";
import "react-datepicker/dist/react-datepicker.css";

const Calendar = () => {
  const selectedDate = null;

  return (
    <DatePickerWrapper>
      <DatePicker
        selected={selectedDate}
        placeholderText="Выберите дату"
        open
        dateFormat="yyyy-MM-dd"
        maxDate={new Date()}
        showYearDropdown
        showMonthDropdown
        dropdownMode="select"
        selectsRange
        monthsShown={1}
        locale={ru}
        inline
      />
    </DatePickerWrapper>
  );
};

export default Calendar;
