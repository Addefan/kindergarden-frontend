import React, { useContext, useEffect, useMemo } from "react";
import { useCreateVisit, useDeleteVisit, useUpdateVisit } from "hooks/action/groups";
import { Tooltip, OverlayTrigger } from "react-bootstrap";
import { StyledCell } from "./styled";
import { GroupsContext } from "../../../contexts/GroupsContext";
import { visitStatuses } from "../../../utils/enums";
import { apiUrl } from "../../../hooks/utils";

export const Cell = ({ childId, visit: currentVisit, date, isHoliday = false, isExist = true }) => {
  const { visits, setVisits } = useContext(GroupsContext);
  const status = useMemo(
    () =>
      visits?.find((visit) => visit.childId === childId)?.visits?.find((visit) => visit.id === currentVisit.id)
        ?.status || "",
    [visits]
  );

  const { createVisit, isVisitCreating, newVisit } = useCreateVisit();
  const { updateVisit, isVisitUpdating, updatedVisit } = useUpdateVisit();
  const { deleteVisit, isVisitDeleting } = useDeleteVisit();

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
        await createVisit({ date, status: newStatus, child: childId });
        break;
      }
      case visitStatuses.VISITING: {
        newStatus = visitStatuses.ILLNESS;
        await updateVisit({ date, status: newStatus, child: childId }, `${apiUrl}/groupVisits/${currentVisit.id}/`);
        break;
      }
      case visitStatuses.ILLNESS: {
        newStatus = visitStatuses.SKIPPING;
        await updateVisit({ date, status: newStatus, child: childId }, `${apiUrl}/groupVisits/${currentVisit.id}/`);
        break;
      }
      default: {
        newStatus = visitStatuses.EMPTY;
        await deleteVisit({}, `${apiUrl}/groupVisits/${currentVisit.id}/`);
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
