import React, { useState } from 'react';
import { useCreateVisit } from 'hooks/state/groups';
import styled from 'styled-components';
import { Tooltip, OverlayTrigger } from 'react-bootstrap';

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

export const Cell = ({ childId, status, groupId, date, isHoliday = false, isExist = true }) => {
  const [prop, setProp] = useState(status);
  const { createVisit } = useCreateVisit({ onSubmit: () => {}});

  const setStatus = () => {
    if (isHoliday || !isExist) {
      // TODO add alert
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
    <>
      {isHoliday || !isExist ? (
        <OverlayTrigger
          key="top"
          placement="top"
          delay={{ show: 250, hide: 400 }}
          overlay = {
            <Tooltip id="tooltip-top">
              {isHoliday ? 'Выходной' : 'Нет обучения'}
            </Tooltip>
          }
        >
          <StyledCell className="disabled-date" disabled onClick={setStatus} />
        </OverlayTrigger>
      ) : (
        <StyledCell onClick={setStatus}>{prop}</StyledCell>
      )}
    </>
  )
}