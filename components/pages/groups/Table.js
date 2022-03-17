import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { Link } from 'routes';
import { KID } from 'config/routes';
import { useGroupVisits } from 'hooks/state/groups';
import { Cell } from './Cell';

const Table = ({ data, selectedMonth, searchChild }) => {
    const date = new Date(selectedMonth);
    const daysCount = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(); // TODO: get from month 

    const { child_set } = data;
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
                    {Array.from({ length: daysCount }, (_, index) => <th>{index + 1}</th> )}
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
                                <a target="_blank" rel="noreferrer">{child.first_name} {child.last_name}</a>
                            </Link>
                        </td>
                        {Array.from({ length: daysCount }, (_, day) => {
                            const newDate = new Date(date.getFullYear(), date.getMonth(), day + 1);
                            const cellDate = moment(newDate).format('YYYY-MM-DD');
                            const cellStatus = getStatus(cellDate, child.id);
                            const isHoliday = checkIsHolidayDate(cellDate);

                            return (
                                <Cell childId={child.id} groupId={data.id} date={cellDate} status={cellStatus} disabled={isHoliday} /> 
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
                    {Array.from({ length: daysCount }, () => <td className="mark-cell">&nbsp;</td> )}
                    <td/>
                    <td/>
                </tr>
            </tfoot>
        </table>
    )

};

export default Table;