import { useEffect, useState } from "react";
import { checkDateYearAndMonthEqual, dateToMonthAndYearString, getMonthsByRange } from "@/services/date.js";
import { PrintArea, SelectContainer } from "@/components/groups/styled.js";
import ChildrenSearch from "@/components/shared/children_search/ChildrenSearch.jsx";
import { Calendar, PrinterFill } from "@styled-icons/bootstrap";
// import Table from "../../../../components/pages/groups/Table.js";
import { useSearchParams } from "react-router-dom";
import { getGroupsApi } from "@/api/state/groups.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getFullName } from "@/services/getFullName.js";
import Loader from "@/components/UI/loader/Loader.jsx";

const Groups = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultGroup = searchParams.get("group");
  const [groups, setGroups] = useState([]);
  const [getGroups, isGroupsLoading] = useLoaderAndErrors(getGroupsApi);

  useEffect(() => {
    (async () => {
      const data = await getGroups();
      setGroups(data);
    })();
  }, []);

  const [selectedGroup, setSelectedGroup] = useState(null);

  const currentDate = new Date();
  let range = [];
  const getDefaultMonth = () => {
    const isCurrentDateInRange = !!range.filter((date) => checkDateYearAndMonthEqual(date, currentDate)).length;
    return isCurrentDateInRange ? currentDate : range[0] ?? currentDate;
  };

  let specStr = "";
  const [selectedMonth, setSelectedMonth] = useState(getDefaultMonth);

  useEffect(() => {
    if (!isGroupsLoading && groups.length > 0 && +defaultGroup) {
      const newGroup = groups.find((group) => group.id === +defaultGroup);
      const { created_at, graduated_at } = newGroup;
      range = getMonthsByRange(created_at, graduated_at).reverse();

      setSelectedMonth(getDefaultMonth());
      setSelectedGroup(newGroup);
    }
  }, [defaultGroup, groups, isGroupsLoading]);

  if (selectedGroup) {
    const { created_at, graduated_at, specialists } = selectedGroup;

    range = getMonthsByRange(created_at, graduated_at).reverse();

    specStr = specialists
      .map((spec) => getFullName(spec.user))
      .join(", ");
  }

  const [searchChild, setSearchChild] = useState("");

  const handleChangeGroup = (event) => {
    if (event.target.value) {
      const id = +event.target.value;
      if (id === 0) {
        setSearchParams({ group: id });
        setSelectedGroup(null);
      } else {
        const newGroup = groups.find((group) => group.id === id);

        setSearchParams({ group: id });

        const { created_at, graduated_at } = newGroup;
        range = getMonthsByRange(created_at, graduated_at).reverse();

        setSelectedMonth(getDefaultMonth());
        setSelectedGroup(newGroup);
      }
    } else {
      setSelectedGroup(null);
    }
  };

  const handleChangeMonth = (event) => {
    setSelectedMonth(new Date(event.target.value));
  };

  const handleChangeSearch = (event) => {
    if (event.target.value) {
      // Router.pushRoute(GROUPS.name); ??????????????????????????
      setSelectedGroup(selectedGroup);
      setSearchChild(event.target.value);
    } else {
      setSearchChild(null);
    }
  };

  const handlePrint = () => {
    // TODO переместить в CSS (@media print)
    const element = document.getElementById("hiddenScroll");
    element.style.overflowX = "visible";
    window.print();
    element.style.overflowX = "auto";
  };

  return isGroupsLoading ?
    <Loader /> :
    <div className="container-fluid">
      <SelectContainer className="btn-toolbar mb-3 mt-2">
        <div className="input-group me-2 mb-2" role="group" aria-label="First group">
          <label className="input-group-text btn-group-header" htmlFor="group">
            Группы
          </label>
          <select className="form-select" id="group" defaultValue={defaultGroup} onChange={handleChangeGroup}>
            <option value={0}>Не выбрано</option>
            {groups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.name}
              </option>
            ))}
          </select>
        </div>
        <ChildrenSearch handleChangeSearch={handleChangeSearch} />
        <div className="input-group me-2 mb-2">
          <label className="input-group-text" htmlFor="month">
            <Calendar width={16} height={16} />
          </label>
          <select
            id="month"
            className="form-control float-right"
            onChange={handleChangeMonth}
            defaultValue={currentDate}
          >
            {!range.length && <option value={currentDate}>{dateToMonthAndYearString(currentDate)}</option>}
            {range.map((date) => (
              <option
                key={date.getTime()}
                value={date}
                selected={checkDateYearAndMonthEqual(date, selectedMonth)}
              >
                {dateToMonthAndYearString(date)}
              </option>
            ))}
          </select>
        </div>
        <div className="input-group mb-2">
          <button
            id="print-button"
            type="button"
            className="btn btn-outline-secondary btn-print"
            onClick={handlePrint}
            disabled={!selectedGroup}
          >
            <PrinterFill className="me-2 noScroll" width={16} height={16} />
            Печать
          </button>
        </div>
      </SelectContainer>

      {selectedGroup ? (
        <>
          <PrintArea>
            <div style={{ overflowX: "auto" }} id="hiddenScroll">
              <Table
                defaultGroup={defaultGroup}
                data={selectedGroup}
                selectedMonth={selectedMonth}
                searchChild={searchChild}
              />

              {specStr && (
                <p>
                  <b>Специалисты, работающие в группе:</b> {specStr}
                </p>
              )}
            </div>
          </PrintArea>
        </>
      ) : (
        searchChild &&
        groups.map((group) => (
          <Table
            key={group.id}
            defaultGroup={group.id}
            data={group}
            selectedMonth={selectedMonth}
            searchChild={searchChild}
          />
        ))
      )}
    </div>
};

export default Groups;