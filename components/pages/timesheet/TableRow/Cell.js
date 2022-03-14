import React, { useState } from 'react';
import { useCreateVisit } from '../../../../hooks/state/timesheet';
import { StyledCell } from '../styled';

const Cell = ({ child, course, date, statusCell, disabled }) => {

    const [prop, setProp] = useState(typeof statusCell[date] !== 'undefined' ? statusCell[date] : '');
    const { createVisit } = useCreateVisit({ onSubmit: () => {}});

    const setStatus = () => {
        if (disabled) {
            // TODO add alert
            console.log('Holiday');
            return;
        }
        let res = '';
        switch(prop) {
            case '': {
                res = 'НУ';
                break;
            }
            case 'НУ': {
                res = 'НЯ';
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
            <StyledCell className="cell" onClick={() => setStatus()} disabled={disabled}>
                {disabled ? '' : prop}
            </StyledCell>
        </>
    )
}

export default Cell;