import React, { useState } from "react";
import DatePicker, { DateObject } from "react-multi-date-picker";
import Form from "react-bootstrap/Form";
import moment from "moment";
import InputGroup from "react-bootstrap/InputGroup";
import { ReportFilterFormButton, ReportFormButton } from "./styled";
import { useExport } from "../../../../../hooks/state/export";
import { apiUrl } from "../../../../../hooks/utils";

export const ReportFilterPanel = ({ fetchReportData }) => {
  const { fetchExportedData: fetchExportedReportData, downloadBlob } = useExport({
    exportUrl: `${apiUrl}/report/download`,
  });

  const [dateRange, setDateRange] = useState([new DateObject(), new DateObject()]);
  const handleReportButtonClick = () => {
    const [startDate, endDate] = dateRange.map((item) => item.format("YYYY-MM-DD"));

    fetchReportData({ start_date: startDate, end_date: endDate });
  };

  const handleExportReportButtonClick = async () => {
    const [startDate, endDate] = dateRange.map((item) => item.format("YYYY-MM-DD"));
    const responseData = await fetchExportedReportData({ start_date: startDate, end_date: endDate });
    downloadBlob({ data: responseData, fileName: `report_${startDate}_${endDate}.xlsx` });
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
    <Form className="w-25 mt-4 mb-5">
      <InputGroup className="d-flex flex-row">
        <InputGroup.Text>Дата</InputGroup.Text>
        <DatePicker
          containerClassName="w-75"
          inputClass="form-control w-100"
          value={dateRange}
          onChange={handleDateRangeChange}
          onClose={handleDateRangeClose}
          months={moment.months().map((weekday) => weekday[0].toUpperCase() + weekday.slice(1))}
          weekDays={moment.weekdaysShort().map((weekday) => weekday[0].toUpperCase() + weekday.slice(1))}
          range
          format="YYYY-MM-DD"
          dateSeparator=" - "
        />
      </InputGroup>
      <Form.Group className="gap-3 d-flex flex-row mt-3">
        <ReportFilterFormButton onClick={handleReportButtonClick}>Применить</ReportFilterFormButton>
        <ReportFormButton variant="success" onClick={handleExportReportButtonClick}>
          Экспортировать
        </ReportFormButton>
      </Form.Group>
    </Form>
  );
};
