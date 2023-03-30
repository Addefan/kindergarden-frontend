import React, {useState} from "react";

import moment from 'moment';
import { Router } from 'routes';
import { LESSON_HISTORY } from 'config/routes';

import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from "hocs/withRoutesRules";

import { useGroups } from 'hooks/state/groups';
import NotifierProvider from 'contexts/NotifierContext';
import Notifier from 'components/shared/atoms/Notifier/Notifier';

import Loader from 'components/shared/atoms/Loader';
import Header from 'components/shared/moleculs/Header';
import ChildrenSearch from 'components/shared/atoms/ChildrenSearch';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import {Calendar, PrinterFill} from "@styled-icons/bootstrap";
import {dateRange} from "config/utils";
import Table from "./Table";

const dateOptions = { month: 'long', year: 'numeric' };


const LessonHistory = ({ query }) => {
      const currentDate = new Date();
      const currentDateStr = moment(currentDate).format('YYYY-MM-DD');
  const [selectedMonth, setSelectedMonth] = useState(currentDateStr);
    let range = [currentDateStr];

    range = dateRange('2021-01-01', '2023-06-23');
  const handleChangeMonth = (event) => {
    setSelectedMonth(event.target.value);
  }
  return (
    <NotifierProvider>
      <Header />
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
    </NotifierProvider>
  )
    }
export default withRoutesRules(withAuthSecurity(LessonHistory));