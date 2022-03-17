import React, { useState } from 'react';
import { useCreateVisit } from 'hooks/state/groups';
import styled from 'styled-components';

const StyledCell = styled.td`
    cursor: pointer;

    ${({ disabled }) => disabled && `
        background-color: gray !important;
        cursor: default;
    `}

    :hover { 
        background-color: #94e8ff;
    }
`;

export const Cell = ({ childId, status, groupId, date, disabled = false }) => {
    const [prop, setProp] = useState(status);
    const { createVisit } = useCreateVisit({ onSubmit: () => {}});

    const setStatus = () => {
        if (disabled) {
            // TODO add alert
            console.log('Holiday');
            return;
        }
        let newStatus = '';
        switch(prop) {
            case '': {
                newStatus = 'НУ';
                break;
            }
            case 'НУ': {
                newStatus = 'НЯ';
                break;
            }
            default: {
                newStatus = '';
            }
        }
        setProp(newStatus);
        createVisit(date, newStatus, childId, groupId);
    }

    return (
        <StyledCell disabled={disabled} onClick={setStatus}>{disabled ? '' : prop}</StyledCell>
    )
}