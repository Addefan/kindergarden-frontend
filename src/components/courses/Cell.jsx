import { useState } from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { StyledCell } from "@/components/courses/styled.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { createCourseVisit } from "@/api/action/courses.js";

const Cell = ({ childId, status, date, courseEvent, isHoliday = false, isExist = true }) => {
  const [prop, setProp] = useState(status);
  const [createVisit] = useLoaderAndErrors(createCourseVisit);

  const setStatus = () => {
    if (isHoliday || !isExist) {
      // TODO add alert
      return;
    }
    let newStatus = "";
    switch (prop) {
      case "": {
        newStatus = "Н";
        break;
      }
      default: {
        newStatus = "";
      }
    }
    setProp(newStatus);
    createVisit(date, newStatus, childId, courseEvent);
  };

  return isHoliday || !isExist ?
    <OverlayTrigger
      key="top"
      placement="top"
      delay={{ show: 250, hide: 400 }}
      overlay={<Tooltip id="tooltip-top">{isHoliday ? "Выходной" : "Нет обучения"}</Tooltip>}
    >
      <StyledCell disabled onClick={setStatus} />
    </OverlayTrigger> :
    <StyledCell onClick={setStatus}>{prop}</StyledCell>;
};

export default Cell;
