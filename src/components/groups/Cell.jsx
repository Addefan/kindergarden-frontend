import { useContext, useEffect, useMemo, useState } from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { StyledCell } from "@/components/groups/styled.js";
import { GroupsContext } from "@/contexts/GroupsContext.jsx";
import { visitStatuses } from "@/utils/enums.js";
import { createVisitApi, deleteVisitApi, updateVisitApi } from "@/api/action/groups.js";
import { useLoaderAndErrors } from "@/hooks/api.js";

const Cell = ({ childId, visit: currentVisit, date, isHoliday = false, isExist = true }) => {
  const { visits, setVisits } = useContext(GroupsContext);
  const status = useMemo(
    () =>
      visits?.find((visit) => visit.childId === childId)?.visits?.find((visit) => visit.id === currentVisit.id)
        ?.status || "",
    [visits]
  );

  const [newVisit, setNewVisit] = useState([]);
  const [createVisit, isVisitCreating] = useLoaderAndErrors(createVisitApi);

  const [updatedVisit, setUpdatedVisit] = useState([]);
  const [updateVisit, isVisitUpdating] = useLoaderAndErrors(updateVisitApi);

  const [deleteVisit, isVisitDeleting] = useLoaderAndErrors(deleteVisitApi);

  const isLoading = isVisitCreating || isVisitUpdating || isVisitDeleting;

  useEffect(() => {
    if (Array.isArray(newVisit)) {
      return;
    }

    setVisits((prev) =>
      prev.map((visit) => {
        if (visit.childId !== childId) {
          return visit;
        }
        return { ...visit, visits: [...visit.visits, newVisit] };
      })
    );
  }, [newVisit]);

  useEffect(() => {
    if (Array.isArray(updatedVisit)) {
      return;
    }

    setVisits((prev) =>
      prev.map((visit) => {
        if (visit.childId !== childId) {
          return visit;
        }
        return {
          ...visit,
          visits: visit.visits.map((nestedVisit) => {
            if (nestedVisit.id === currentVisit.id) {
              return updatedVisit;
            }
            return nestedVisit;
          }),
        };
      })
    );
  }, [updatedVisit]);

  const changeStatus = async () => {
    if (isHoliday || !isExist) {
      // TODO add alert
      return;
    }

    if (isLoading) {
      return;
    }

    let newStatus;
    switch (status) {
      case visitStatuses.EMPTY: {
        newStatus = visitStatuses.VISITING;
        const response = await createVisit({ date, status: newStatus, child: childId });
        setNewVisit(response);
        break;
      }
      case visitStatuses.VISITING: {
        newStatus = visitStatuses.ILLNESS;
        const response = await updateVisit(currentVisit.id, { date, status: newStatus, child: childId });
        setUpdatedVisit(response);
        break;
      }
      case visitStatuses.ILLNESS: {
        newStatus = visitStatuses.SKIPPING;
        const response = await updateVisit(currentVisit.id, { date, status: newStatus, child: childId });
        setUpdatedVisit(response);
        break;
      }
      default: {
        newStatus = visitStatuses.EMPTY;
        await deleteVisit(currentVisit.id);
        setVisits((prev) =>
          prev?.map((visit) => {
            if (visit.childId !== childId) {
              return visit;
            }
            return { ...visit, visits: visit.visits.filter((nestedVisit) => nestedVisit.id !== currentVisit.id) };
          })
        );
      }
    }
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
          <StyledCell disabled />
        </OverlayTrigger>
      ) : (
        <StyledCell disabled={isLoading} onClick={changeStatus}>
          {status}
        </StyledCell>
      )}
    </>
  );
};

export default Cell;
