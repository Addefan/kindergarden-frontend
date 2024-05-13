// TODO убрать дублирование кода с курсами
import { useContext, useEffect, useMemo, useState } from "react";
import { LinkTh } from "@/components/groups/styled.js";
import moment from "moment";
import { GroupsContext } from "@/contexts/GroupsContext.jsx";
import { visitStatuses } from "@/utils/enums.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import { getGroupVisitsApi } from "@/api/state/groups.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import Cell from "@/components/groups/Cell.jsx";
import CountCell from "@/components/groups/CountCell.jsx";
import { KID, SHOW_HOMEWORK } from "@/router/index.jsx";
import { createSearchParams, generatePath, Link } from "react-router-dom";

const Table = ({ data, selectedMonth, searchChild, defaultGroup }) => {
  const { visits, setVisits } = useContext(GroupsContext);

  const date = useMemo(() => new Date(selectedMonth), [selectedMonth]);
  const daysCount = useMemo(() => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(), [date]);

  const { created_at, graduated_at } = data;

  const [apiVisits, setApiVisits] = useState({});
  const [getGroupVisits, isGroupVisitsLoading] = useLoaderAndErrors(getGroupVisitsApi);
  useEffect(() => {
    (async () => {
      const response = await getGroupVisits(searchChild, data.id, date.getFullYear(), date.getMonth() + 1);
      setApiVisits(response);
    })();
  }, [searchChild, data.id, date.getFullYear(), date.getMonth() + 1]);

  const { groupVisits, holidays } = apiVisits;
  useEffect(() => {
    if (isGroupVisitsLoading) {
      return;
    }

    setVisits(
      groupVisits?.map((visit) => ({
        childId: visit.id,
        visits: visit.group_visits,
      }))
    );
  }, [isGroupVisitsLoading]);

  const checkIsHolidayDate = (d) => {
    const res = holidays.find((holiday) => holiday.date === d);
    return typeof res !== "undefined";
  };

  const getVisit = (d, childId) => {
    const personalVisits = visits?.find((visit) => visit.childId === childId);
    const res = personalVisits?.visits?.find((visit) => visit.date === d);
    return typeof res !== "undefined" ? res : {};
  };

  const getDate = (day) => {
    const newDay = new Date(date);
    newDay.setDate(day);
    return newDay.toISOString().split("T")[0];
  };

  return isGroupVisitsLoading ?
    <Loader /> :
    <table className="table table-light table-bordered">
      {groupVisits?.length && (
        <>
          <thead>
            <tr>
              <th>№</th>
              <th>Фамилия, имя ребенка</th>
              {Array.from({ length: daysCount }, (_, index) => (
                <LinkTh key={index}>
                  <Link
                    to={{
                      pathname: SHOW_HOMEWORK.path,
                      search: `?${createSearchParams({ group: defaultGroup, date: getDate(index + 1) })}`,
                    }}
                  >
                    {index + 1}
                  </Link>
                </LinkTh>
              ))}
              <th style={{ writingMode: "vertical-rl" }}>Пропуск</th>
              <th style={{ writingMode: "vertical-rl" }}>По болезни</th>
              <th style={{ writingMode: "vertical-rl" }}>Посещение</th>
            </tr>
          </thead>

          <tbody>
            {groupVisits.map((child, index) => (
              <tr key={child.id}>
                <td>{index + 1}</td>
                <td className="table-name">
                  <Link to={generatePath(KID.path, {id: child.id})}>
                    <a style={{ color: "rgb(17, 85, 144)" }}>
                      {child.first_name} {child.last_name}
                    </a>
                  </Link>
                </td>
                {Array.from({ length: daysCount }, (_, day) => {
                  const newDate = new Date(date.getFullYear(), date.getMonth(), day + 1);
                  const cellDate = moment(newDate).format("YYYY-MM-DD");
                  const cellVisit = getVisit(cellDate, child.id);
                  const isHoliday = checkIsHolidayDate(cellDate);
                  const isExist = cellDate < graduated_at && cellDate > created_at;

                  return (
                    <Cell
                      key={day}
                      childId={child.id}
                      groupId={data.id}
                      date={cellDate}
                      visit={cellVisit}
                      isExist={isExist}
                      isHoliday={isHoliday}
                    />
                  );
                })}
                <CountCell childId={child.id} visitStatus={visitStatuses.SKIPPING} selectedMonth={selectedMonth} />
                <CountCell childId={child.id} visitStatus={visitStatuses.ILLNESS} selectedMonth={selectedMonth} />
                <CountCell childId={child.id} visitStatus={visitStatuses.VISITING} selectedMonth={selectedMonth} />
              </tr>
            ))}
          </tbody>
        </>
      )}
    </table>;
};

export default Table;
