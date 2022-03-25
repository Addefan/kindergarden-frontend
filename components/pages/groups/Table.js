import React, { useEffect, useState, useMemo } from 'react';
import moment from 'moment';
import { Link } from 'routes';
import { KID } from 'config/routes';
import { useGroupVisits } from 'hooks/state/groups';
import { Cell } from './Cell';

const Table = ({ data, selectedMonth, searchChild }) => {
  const date = useMemo(() => new Date(selectedMonth), [selectedMonth]);
  const daysCount = useMemo(() => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(), [date]);

  const { child_set, created_at, graduated_at } = data;
  const [filterChildren, setFilterChildren] = useState(child_set);

  useEffect(() => {
    if (searchChild !== '') {
      const findChild = child_set.find((child) => `${child.first_name} ${child.last_name}`.includes(searchChild))
      if (findChild) setFilterChildren([findChild]);
    } else {
      setFilterChildren(child_set);
    }
  }, [searchChild, child_set]);

  const { data: visits, isLoading } = useGroupVisits(data.id, date.getFullYear(), date.getMonth() + 1);
  const { groupVisits, holidays } = visits;

  if (isLoading || typeof groupVisits === 'undefined' || typeof holidays === 'undefined') return null;

  const checkIsHolidayDate = (d) => {
    const res = holidays.find((holiday) => holiday.date === d);
    return typeof res !== 'undefined';
  }

  const getStatus = (d, childId) => {
    const res = groupVisits.find((visit) => visit.date === d && visit.child === childId);
    return typeof res !== 'undefined' ? res.status : '';
  }

  return (
    <table className="table table-light table-bordered">
      <thead>
        <tr>
          <th>№</th>
          <th>Фамилия, имя ребенка</th>
          {Array.from({ length: daysCount }, (_, index) => {
            const newDate = new Date(date.getFullYear(), date.getMonth(), index + 1);
            const cellDate = moment(newDate).format('YYYY-MM-DD');
            const isExist = cellDate < graduated_at && cellDate > created_at;
            const isHoliday = checkIsHolidayDate(cellDate);
            return (
              <th className={isHoliday || !isExist ? "disabled-date" : ''}>{index + 1}</th> 
            );
          })}
          <th style={{ writingMode: 'vertical-rl' }}>Пропуск</th>
          <th style={{ writingMode: 'vertical-rl' }}>Посещение</th>
        </tr>
      </thead>

      <tbody>
        {filterChildren.map((child, index) => (
          <tr>
            <td>{index + 1}</td>
            <td className="table-name">
              <Link route={KID.name} passHref params={{ id: child.id }} target='_blank'>
                <a rel="noreferrer" style={{ color: 'rgb(17, 85, 144)' }}>{child.first_name} {child.last_name}</a>
              </Link>
            </td>
            {Array.from({ length: daysCount }, (_, day) => {
              const newDate = new Date(date.getFullYear(), date.getMonth(), day + 1);
              const cellDate = moment(newDate).format('YYYY-MM-DD');
              const cellStatus = getStatus(cellDate, child.id);
              const isHoliday = checkIsHolidayDate(cellDate);
              const isExist = cellDate < graduated_at && cellDate > created_at;

              return (
                <Cell childId={child.id} groupId={data.id} date={cellDate} status={cellStatus} isExist={isExist} isHoliday={isHoliday} /> 
              )
            })}
            <td>27</td>
            <td>4</td>
          </tr>
        ))}
        </tbody>
      <tfoot>
        <tr>
          <td />
          <td className="table-name">
          Сумма
          </td>
          {Array.from({ length: daysCount }, (_, index) => {
             const newDate = new Date(date.getFullYear(), date.getMonth(), index + 1);
             const cellDate = moment(newDate).format('YYYY-MM-DD');
             const isExist = cellDate < graduated_at && cellDate > created_at;
             const isHoliday = checkIsHolidayDate(cellDate);
            return (
              <td className={`mark-cell ${!isExist || isHoliday ? 'disabled-date' : ''}`}>&nbsp;</td> 
            )
          })}
          <td/>
          <td/>
        </tr>
      </tfoot>
    </table>
  )
};

export default Table;