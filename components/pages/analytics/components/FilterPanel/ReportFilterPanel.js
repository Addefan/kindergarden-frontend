import React, { useState } from "react";
import DatePicker, { DateObject } from "react-multi-date-picker";
import Form from "react-bootstrap/Form";
import { ReportFilterFormButton, ReportFormButton } from "./styled";
import { useExportReport } from "../../../../../hooks/state/exportReport";

export const ReportFilterPanel = ({ fetchReportData }) => {
  const { fetchExportedReportData, downloadBlob } = useExportReport();
  const [dateRange, setDateRange] = useState([new DateObject(), new DateObject()]);
  const handleReportButtonClick = () => {
    const [startDate, endDate] = dateRange.map((item) => item.format("YYYY-MM-DD"));

    fetchReportData({ start_date: startDate, end_date: endDate });
  };
  const handleExportReportButtonClick = () => {
    const [startDate, endDate] = dateRange.map((item) => item.format("YYYY-MM-DD"));
    fetchExportedReportData({ start_date: startDate, end_date: endDate }).then((responseData) => {
      downloadBlob({ data: responseData, fileName: `report_${startDate}_${endDate}.xlsx` });
    });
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
    <Form className="d-flex flex-column justify-content-center gap-2 w-25 mt-4 mb-5">
      <DatePicker
        value={dateRange}
        onChange={handleDateRangeChange}
        onClose={handleDateRangeClose}
        range
        dateSeparator=" - "
      />
      <ReportFilterFormButton onClick={handleReportButtonClick}>Применить</ReportFilterFormButton>
      <ReportFormButton variant="success" onClick={handleExportReportButtonClick}>
        Экспортировать
      </ReportFormButton>
    </Form>
  );
};
