import React, { useState } from 'react';
import { useCreateVisit } from '../../../../hooks/state/timesheet';
import { StyledCell } from '../styled';

const Cell = ({ child, course, date, statusCell }) => {

    const [prop, setProp] = useState(typeof statusCell[date] !== 'undefined' ? statusCell[date] : '');
    const { createVisit } = useCreateVisit({ onSubmit: () => { console.log('Heeell')}});

    const setStatus = () => {
        let res = '';
        switch(prop) {
            case '': {
                res = '+';
                break;
            }
            case '+': {
                res = 'Б';
                break;
            }
            case 'Б': {
                res = 'НП';
                break;
            }
            case 'НП': {
                res = 'УП';
                break;
            }
            case 'УП':{
                res = '';
                break;
            }
            default: {
                res = '';
            }
        }
        setProp(res);
        createVisit(date, res, child, course);
    }

    return (
        <>
            <StyledCell className="cell" onClick={() => setStatus()}>
                {prop}
            </StyledCell>
        </>
    )
}

export default Cell;