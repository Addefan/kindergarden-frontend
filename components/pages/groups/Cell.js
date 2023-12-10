import React, { useState } from "react";
import { useCreateVisit } from "hooks/state/groups";
import { Tooltip, OverlayTrigger } from "react-bootstrap";
import { StyledCell } from "./styled";

export const Cell = ({ childId, status, groupId, date, isHoliday = false, isExist = true }) => {
  const [prop, setProp] = useState(status);
  const { createVisit } = useCreateVisit({ onSubmit: () => {} });

  const setStatus = () => {
    if (isHoliday || !isExist) {
      // TODO add alert
      return;
    }
    let newStatus;
    switch (prop) {
      case "": {
        newStatus = "П";

        const element_visit = document.getElementById(`${childId}visiting`);
        element_visit.innerText = Number(element_visit.innerText) + 1;

        break;
      }
      case "П": {
        newStatus = "Б";

        const element_misss = document.getElementById(`${childId}visiting`);
        element_misss.innerText = Number(element_misss.innerText) - 1;

        const element_misss_second = document.getElementById(`${childId}illness`);
        element_misss_second.innerText = Number(element_misss_second.innerText) + 1;

        break;
      }
      case "Б": {
        newStatus = "Н";

        const element_misss = document.getElementById(`${childId}illness`);
        element_misss.innerText = Number(element_misss.innerText) - 1;

        const element_misss_second = document.getElementById(`${childId}missing`);
        element_misss_second.innerText = Number(element_misss_second.innerText) + 1;

        break;
      }
      default: {
        newStatus = "";

        const element_misss_second = document.getElementById(`${childId}missing`);
        element_misss_second.innerText = Number(element_misss_second.innerText) - 1;
      }
    }
    setProp(newStatus);
    createVisit(date, newStatus, childId, groupId);
  };

  return (
    <>
      {isHoliday || !isExist ? (
        <OverlayTrigger
          key="top"
          placement="top"
          delay={{ show: 250, hide: 400 }}
          overlay={<Tooltip id="tooltip-top">{isHoliday ? "Выходной" : "Нет обучения"}</Tooltip>}
        >
          <StyledCell disabled onClick={setStatus} />
        </OverlayTrigger>
      ) : (
        <StyledCell onClick={setStatus}>{prop}</StyledCell>
      )}
    </>
  );
};
