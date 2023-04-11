import React, {useState} from "react";

import moment from 'moment';

import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from "hocs/withRoutesRules";
import NotifierProvider from 'contexts/NotifierContext';

import Header from 'components/shared/moleculs/Header';
import {Calendar, PrinterFill} from "@styled-icons/bootstrap";
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import {dateRange} from "config/utils";
import Table from "./Table";

const dateOptions = { month: 'long', year: 'numeric' };


const LessonHistory = ({ query }) => {
  const currentDate = new Date();
  const currentDateStr = moment(currentDate).format('YYYY-MM-DD');
  const [selectedMonth, setSelectedMonth] = useState(currentDateStr);
  let range = [currentDateStr];

  const handlePrint = () => {
    window.print();
  }

  const handleExport = () => {
    console.log("hehehhe")
  }

  range = dateRange('2021-01-01', '2023-06-23');
  const handleChangeMonth = (event) => {
    setSelectedMonth(event.target.value);
  }
  return (
    <NotifierProvider>
      <Header />
        <MainWrapper>
        <div className="container-fluid">
            <div className="btn-toolbar mb-3 mt-2">
                <div className="input-group">
                      <button
                         style={{ marginRight: 4, }}
                        id="print-button"
                        type="button"
                        className="btn btn-outline-secondary btn-print"
                        onClick={handlePrint}
                      >
                        <PrinterFill className="me-2" width={16} height={16} />
                        Печать
                      </button>
                </div>
                <div className="input-group">
                      <button
                        id="export-button"
                        type="button"
                        className="btn btn-outline-secondary btn-print"
                        onClick={handleExport}
                      >
                        <div width={16} height={16} />
                        Экспортировать
                      </button>
                </div>
            </div>
        <div className="input-group me-2">
              <label className="input-group-text" htmlFor="month">
                <Calendar width={16} height={16} />
              </label>
              <select name="" id="month" className="form-control float-right" onChange={handleChangeMonth}>
                {range.map((date) => {
                  const dateStr = new Date(date).toLocaleDateString('ru', dateOptions);
                    return (
                      <option value={date} selected={selectedMonth.substring(0, 7) === date.substring(0, 7)}>{dateStr[0].toUpperCase()}{dateStr.slice(1)}</option>
                    )
                })}
              </select>
            </div>
      <Table selectedMonth={selectedMonth} />
            </div>
      </MainWrapper>
    </NotifierProvider>
  )
    }
export default withRoutesRules(withAuthSecurity(LessonHistory));