import React from 'react';
import moment from 'moment';
import Loader from 'components/shared/atoms/Loader';
import Cell from './Cell';

import { useIndividualVisits } from '../../../../hooks/state/timesheet';


const getCellsStatus = (individualVisits) => (
    individualVisits.reduce((result, visit) => {
        const key = visit.date;
        result[key] = visit.status;
        return result;
    }, {})
)

const TableRow = ({ row, counter, year, month }) => {

    const urlParams = new URLSearchParams(window.location.search);
    const groupId = urlParams.get('id');
    const { id, first_name, last_name } = row;
    const { data, isLoading } = useIndividualVisits(groupId, id, year, month);

    const { individualVisits } = data;

    if (isLoading || typeof individualVisits === 'undefined') return <Loader />

    const cellsStatus = getCellsStatus(individualVisits);

    const cells = (start, end) => {
        const arr = [];
        for (start; start <= end; start.setDate(start.getDate() + 1)) {
            const cellDate = moment(start).format('YYYY-MM-DD');
            arr.push(
                <>
                    <Cell 
                        key={start} 
                        child={id} 
                        course={groupId} 
                        date={cellDate} 
                        statusCell={cellsStatus} 
                    />
                </>
            );
        }
        return arr;
    }

    return (
        <tr>
            <td>{counter}</td>
            <td className="table-name">{first_name} {last_name}</td>
            <td className="days">
                <div>
                    <table>
                        <tr>
                            {cells(new Date(year, month, 1), new Date(year, month, 31))}
                        </tr>
                    </table>
                </div>
            </td>
            <td>0</td>
            <td>0</td>
        </tr>
    )
}

export default TableRow;