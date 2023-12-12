import React, { useContext, useMemo } from "react";
import { GroupsContext } from "../../../contexts/GroupsContext";
import { checkDateYearAndMonthEqual } from "../../../utils/date";

const CountCell = ({ childId, visitStatus, selectedMonth }) => {
  const { visits } = useContext(GroupsContext);
  const count = useMemo(() => {
    const personalVisits = visits?.find((visit) => visit.childId === childId);
    const res = personalVisits?.visits?.filter(
      (visit) => checkDateYearAndMonthEqual(visit.date, selectedMonth) && visit.status === visitStatus
    );
    return typeof res !== "undefined" ? res.length : 0;
  }, [visits]);

  return <td>{count}</td>;
};

export default CountCell;
