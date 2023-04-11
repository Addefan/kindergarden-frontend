import React, { useState } from 'react';
import { useCreateVisit } from 'hooks/state/groups';
import styled from 'styled-components';
import { Tooltip, OverlayTrigger } from 'react-bootstrap';
import moment from "moment/moment";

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

export const Cell = ({ data, date, isNow = false, isHoliday = false, isExist = true }) => {

  const setStatus = () => {

  }


    return (
        <>
          {isHoliday || !isExist ? (
              <OverlayTrigger
                  key="top"
                  placement="top"
                  delay={{show: 250, hide: 400}}
                  overlay={
                    <Tooltip id="tooltip-top">
                      {isHoliday ? 'Выходной' : 'Нет обучения'}
                    </Tooltip>
                  }
              >
                <StyledCell disabled onClick={setStatus}/>
              </OverlayTrigger>
          ) : (
              // { isNow ? (
              // <StyledCell onClick={setStatus}>{data.course.title}</StyledCell>
              // ):(
                  <StyledCell onClick={setStatus}>{isNow}</StyledCell>
                  // )}
          )}
        </>
    )
}