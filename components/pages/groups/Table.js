import React, {useMemo,} from 'react';
import moment from 'moment';
import { Link } from 'routes';
import { KID, SHOW_HOMEWORK } from 'config/routes';
import { useGroupVisits, useGroupAbsence } from 'hooks/state/groups';
import Loader from 'components/shared/atoms/Loader';
import { Cell } from './Cell';
import { LinkTh } from "./styled";
import {ReasonsForSkipping} from "./ReasonsForSkipping";
import {checkDateYearAndMonthEqual} from "../../../utils/date";

const Table = ({ data, selectedMonth, searchChild, defaultGroup }) => {
  const date = useMemo(() => new Date(selectedMonth), [selectedMonth]);
  const daysCount = useMemo(() => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(), [date]);
  const {data: groupAbsence} = useGroupAbsence();

  const { created_at, graduated_at } = data;
  // const [filterChildren, setFilterChildren] = useState(child_set);
  // useEffect(() => {
  //   if (searchChild !== '') {
  //     const findChild = child_set.find((child) => `${child.first_name} ${child.last_name}`.toLowerCase().indexOf(searchChild.toLowerCase()) !== -1);
  //     if (findChild) setFilterChildren([findChild]);
  //   } else {
  //     setFilterChildren(child_set);
  //   }
  // }, [searchChild, child_set]);

  const { data: visits, isLoading } = useGroupVisits(searchChild, data.id, date.getFullYear(), date.getMonth() + 1);
  const { groupVisits, holidays } = visits;
  if (isLoading || typeof groupVisits === 'undefined' || typeof holidays === 'undefined') return <Loader />;

  const checkIsHolidayDate = (d) => {
    const res = holidays.find((holiday) => holiday.date === d);
    return typeof res !== 'undefined';
  }

  const getStatus = (d, childId) => {
    const personalVisits = groupVisits.find((visit) => visit.id === childId);
    const res = personalVisits.group_visits.find((visit) => visit.date === d);
    return typeof res !== 'undefined' ? res.status : '';
  }

  const getAbsence = (childId) => {
    const childAbsence = groupAbsence.find((absence) => absence.child === childId && absence.date === moment(selectedMonth).format('YYYY-MM-DD'));
    return typeof childAbsence !== 'undefined' ? childAbsence.reasons : [];
  }

  const getDate = (day) => {
    const newDay = new Date(date);
    newDay.setDate(day);
    return newDay.toISOString().split('T')[0];
  }

  const getMissingCount = (childId) => {
    const personalVisits = groupVisits.find((visit) => visit.id === childId);
    const res = personalVisits.group_visits.filter((visit) => checkDateYearAndMonthEqual(visit.date, selectedMonth) && visit.status === 'Н');
    return typeof res !== 'undefined' ? res.length : 0;
  }

  const getVisitsCount = (childId) => {
    const personalVisits = groupVisits.find((visit) => visit.id === childId);
    const res = personalVisits.group_visits.filter((visit) => checkDateYearAndMonthEqual(visit.date, selectedMonth) && visit.status === 'П');
    return typeof res !== 'undefined' ? res.length : 0;
  }

  return (
    <table className="table table-light table-bordered">
      {groupVisits.length > 0 && (
          <>
            <thead>
            <tr>
              <th>№</th>
              <th>Фамилия, имя ребенка</th>
              {Array.from({length: daysCount}, (_, index) =>
                  <Link route={SHOW_HOMEWORK.name} params={{group: defaultGroup, date: getDate(index + 1)}}>
                    <LinkTh>
                      {index + 1}
                    </LinkTh>
                  </Link>
              )}
              <th style={{ writingMode: 'vertical-rl' }}>Пропуск</th>
              <th style={{ writingMode: 'vertical-rl' }}>Посещение</th>
              <th>Причина пропуска</th>
            </tr>
            </thead>

            <tbody>
            {visits.groupVisits.map((child, index) => (

                <tr>
                  <td>{index + 1}</td>
                  <td className="table-name">
                    <Link route={KID.name} passHref params={{id: child.id}} target='_blank'>
                      <a style={{color: 'rgb(17, 85, 144)'}}>{child.first_name} {child.last_name}</a>
                    </Link>
                  </td>
                  {Array.from({length: daysCount}, (_, day) => {
                    const newDate = new Date(date.getFullYear(), date.getMonth(), day + 1);
                    const cellDate = moment(newDate).format('YYYY-MM-DD');
                    const cellStatus = getStatus(cellDate, child.id);
                    const isHoliday = checkIsHolidayDate(cellDate);
                    const isExist = cellDate < graduated_at && cellDate > created_at;

                    return (
                        <Cell childId={child.id} groupId={data.id} date={cellDate} status={cellStatus} isExist={isExist}
                              isHoliday={isHoliday}/>
                    )
                  })}
                  <td id={`${child.id}missing`}>{getMissingCount(child.id)}</td>
                  <td id={`${child.id}visiting`}>{getVisitsCount(child.id)}</td>
                  <td>
                    <ReasonsForSkipping childId={child.id} selectedMonth={selectedMonth} absenceData={getAbsence(child.id)}/>
                  </td>
                </tr>
            ))}
            </tbody>
          </>
          )}
      {/*
      <tfoot>
        <tr>
          <td />
          <td className="table-name">
          Сумма
          </td>
          {Array.from({ length: daysCount }, () => <td className="mark-cell">&nbsp;</td> )}
          <td/>
          <td/>
        </tr>
      </tfoot>
      */}
    </table>
  )
};

export default Table;
