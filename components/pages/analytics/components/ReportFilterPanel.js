import React, { useState } from "react";
import DatePicker, { DateObject } from "react-multi-date-picker";
import Form from "react-bootstrap/Form";
import { ReportFormButton } from "./styled";

export const ReportFilterPanel = ({ fetchReportData }) => {
  const [dateRange, setDateRange] = useState([new DateObject(), new DateObject()]);
  const handleReportButtonClick = () => {
    const [startDate, endDate] = dateRange.map((item) => item.format("YYYY-MM-DD"));

    fetchReportData({ start_date: startDate, end_date: endDate, page: 1 });
  };

  const handleDateRangeChange = (selectedRange) => {
    setDateRange(selectedRange);
  };

  const handleDateRangeClose = () => {
    if (dateRange.length === 1) {
      dateRange.push(...dateRange);
    }
    setDateRange(dateRange);
  };

  return (
    <Form className="d-flex flex-column justify-content-center gap-2 w-25 mb-4">
      <DatePicker
        value={dateRange}
        onChange={handleDateRangeChange}
        onClose={handleDateRangeClose}
        range
        dateSeparator=" - "
      />
      <ReportFormButton onClick={handleReportButtonClick}>Применить</ReportFormButton>
    </Form>
  );
};
