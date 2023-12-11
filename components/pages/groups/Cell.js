import React, { useContext, useMemo } from "react";
// import { useCreateVisit } from "hooks/state/groups";
import { Tooltip, OverlayTrigger } from "react-bootstrap";
import { StyledCell } from "./styled";
import { GroupsContext } from "../../../contexts/GroupsContext";

export const Cell = ({ childId, visit: currentVisit, isHoliday = false, isExist = true }) => {
  const { visits } = useContext(GroupsContext);
  const status = useMemo(
    () =>
      visits?.find((visit) => visit.childId === childId)?.visits?.find((visit) => visit.id === currentVisit.id)
        ?.status || "",
    [visits]
  );

  // const { createVisit } = useCreateVisit({ onSubmit: () => {} });
  // const setStatus = () => {
  //   if (isHoliday || !isExist) {
  //     // TODO add alert
  //     return;
  //   }
  //   let newStatus;
  //   switch (prop) {
  //     case visitStatuses.EMPTY: {
  //       newStatus = visitStatuses.VISITING;
  //
  //       const element_visit = document.getElementById(`${childId}visiting`);
  //       element_visit.innerText = Number(element_visit.innerText) + 1;
  //
  //       break;
  //     }
  //     case visitStatuses.VISITING: {
  //       newStatus = visitStatuses.ILLNESS;
  //
  //       const element_misss = document.getElementById(`${childId}visiting`);
  //       element_misss.innerText = Number(element_misss.innerText) - 1;
  //
  //       const element_misss_second = document.getElementById(`${childId}illness`);
  //       element_misss_second.innerText = Number(element_misss_second.innerText) + 1;
  //
  //       break;
  //     }
  //     case visitStatuses.ILLNESS: {
  //       newStatus = visitStatuses.SKIPPING;
  //
  //       const element_misss = document.getElementById(`${childId}illness`);
  //       element_misss.innerText = Number(element_misss.innerText) - 1;
  //
  //       const element_misss_second = document.getElementById(`${childId}missing`);
  //       element_misss_second.innerText = Number(element_misss_second.innerText) + 1;
  //
  //       break;
  //     }
  //     default: {
  //       newStatus = visitStatuses.EMPTY;
  //
  //       const element_misss_second = document.getElementById(`${childId}missing`);
  //       element_misss_second.innerText = Number(element_misss_second.innerText) - 1;
  //     }
  //   }
  //   setProp(newStatus);
  //   createVisit(date, newStatus, childId, groupId);
  // };

  return (
    <>
      {isHoliday || !isExist ? (
        <OverlayTrigger
          key="top"
          placement="top"
          delay={{ show: 250, hide: 400 }}
          overlay={<Tooltip id="tooltip-top">{isHoliday ? "Выходной" : "Нет обучения"}</Tooltip>}
        >
          <StyledCell disabled />
        </OverlayTrigger>
      ) : (
        <StyledCell onClick={() => {}}>{status}</StyledCell>
      )}
    </>
  );
};
