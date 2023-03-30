import React, {useMemo, useState} from 'react';
import moment from 'moment';
import { Link } from 'routes';
import { KID, SHOW_HOMEWORK } from 'config/routes';
import { useGroupVisits } from 'hooks/state/groups';
import { lessonHistory } from "hooks/state/history";
import Loader from 'components/shared/atoms/Loader';
import { Cell } from './Cell';
import { LinkTh } from "./styled";

const Table = ({selectedMonth }) => {

const { lesson, isLoadings} = lessonHistory();
  console.log(lesson)
    const date = useMemo(() => new Date(selectedMonth), [selectedMonth]);
    const daysCount = useMemo(() => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(), [date]);
    const hours = [0, 1, 2, 3, 4, 5, 6,7 ,8, 9, 10, 12]

  return (
    <table className="table table-light table-bordered">
            <thead>
            <tr>
          <th>Дата</th>
          <th>Время</th>
          <th>Название</th>
          <th>ФИО</th>
        </tr>
            </thead>
          <tbody>
          {Array.from({ length: daysCount }, (_, index) => ( Array.from({length: lesson?.length}, (_, element) => {
              const newDate = new Date(date.getFullYear(), date.getMonth(), index + 1);
                   const cellDate = moment(newDate).format('YYYY-MM-DD');

                  if (moment(cellDate).isAfter(moment(lesson[element]?.course.start_date)) && moment(cellDate).isBefore(moment(lesson[element]?.course.finish_date)) &&  (moment(cellDate).format('d')===lesson[0]?.weekday)){
                      return(
                          <tr>
                              <td>{index}</td>
                              <td>с {lesson[element].start_time} по {lesson[element].end_time}</td>
                              <td>{lesson[element].course.title}</td>
                              <td>g</td>
                          </tr>
                      )}})))}
        </tbody>
    </table>
  )
};

export default Table;
