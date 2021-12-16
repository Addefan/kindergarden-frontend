import React from 'react';
import Cell from './Cell';

const TableRow = ({ row }) => {

    const { number, name, email } = row;

    const cells = (start, end) => {
        const arr = [];
        for (start; start <= end; start.setDate(start.getDate() + 1)) {
            arr.push(
                <>
                    <Cell key={start} />
                </>
            );
        }
        return arr;
    }


    return (
        <tr>
            <td>{number}</td>
            <td className="table-name">{name}</td>
            <td className="days">
                <div>
                    <table>
                        <tr>
                            {cells(new Date('12.01.2021'), new Date('12.31.2021'))}
                        </tr>
                    </table>
                </div>
            </td>
            <td>{email}</td>
            <td>0</td>
        </tr>
    )
}

export default TableRow;