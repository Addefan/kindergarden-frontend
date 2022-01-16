import React, { useState } from 'react';
// import { useCreateVisit } from '../../../../hooks/state/timesheet';
import { StyledCell } from '../styled';

const Cell = ({ date, statusCell }) => {

    const [prop, setProp] = useState(typeof statusCell[date] !== 'undefined' ? statusCell[date] : '');

    const setStatus = () => {
        switch(prop) {
            case '': {
                setProp('+');
                break;
            }
            case '+': {
                setProp('Б');
                break;
            }
            case 'Б': {
                setProp('НП');
                break;
            }
            case 'НП': {
                setProp('УП');
                break;
            }
            case 'УП':{
                setProp('');
                break;
            }
            default: {
                setProp('');
            }
        } 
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