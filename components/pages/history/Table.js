import React, {useMemo} from 'react';
import moment from 'moment';
import { Link } from 'routes';
import {GROUPS} from 'config/routes';
import { lessonHistory } from "hooks/state/history";

const Table = ({selectedMonth }) => {

const { lesson } = lessonHistory();
    const date = useMemo(() => new Date(selectedMonth), [selectedMonth]);
    const daysCount = useMemo(() => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(), [date]);

  return (
    <table className="table table-light table-bordered">
            <thead>
            <tr>
          <th>Дата</th>
          <th>Время</th>
          <th>Название</th>
          <th>ФИО или группа</th>
        </tr>
            </thead>
          <tbody>
          {Array.from({ length: daysCount }, (_, index) => ( Array.from({length: lesson?.length}, (_array, element) => {
              const newDate = new Date(date.getFullYear(), date.getMonth(), index + 1);
                   const cellDate = moment(newDate).format('YYYY-MM-DD');
// if (moment(cellDate).isAfter(moment(lesson[element]?.start_date)) && moment(cellDate).isBefore(moment(lesson[element]?.finish_date)) &&  (moment(cellDate).format('d')===lesson[0]?.weekday)){

                  if (moment(cellDate).isSame(moment(lesson[element]?.start_date))){
                      return(
                          <tr>
                              <td>{index + 1}</td>
                              <td>с {lesson[element].start_time} по {lesson[element].finish_time}</td>
                              <td>{lesson[element].title}</td>
                              { lesson[element].is_individual ? (
                                  <td>{lesson[element].child[0].first_name}</td>
                              ): (
                                  <td>
                                      <Link href={{ pathname: GROUPS.pattern, query:{ group: lesson[element].group[0].id }}}>
                                          {lesson[element].group[0].name}
                                      </Link>
                                  </td>
                              )}

                          </tr>
                      )}}
          )))}
        </tbody>
    </table>
  )
};

export default Table;
