/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useEffect, useState } from "react";
import { Router } from "routes";
import { GROUPS } from "config/routes";
import withAuthSecurity from "hocs/withAuthSecurity";
import withRoutesRules from "hocs/withRoutesRules";
import { useGroups } from "hooks/state/groups";
import NotifierProvider from "contexts/NotifierContext";
import Notifier from "components/shared/atoms/Notifier/Notifier";

import Loader from "components/shared/atoms/Loader";
import Header from "components/shared/moleculs/Header";
import ChildrenSearch from "components/shared/atoms/ChildrenSearch";
import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";
import { Calendar, PrinterFill } from "@styled-icons/bootstrap";
import Table from "./Table";
import { SelectContainer, PrintArea } from "./styled";
import { checkDateYearAndMonthEqual, dateToMonthAndYearString, getMonthsByRange } from "../../../utils/date";
import GroupsContextProvider from "../../../contexts/GroupsContext";

const GroupsPage = ({ query }) => {
  const { group: defaultGroup } = query;

  const { data: groups, isLoading } = useGroups();
  // const { children: childrenData, isLoading: isChildrenLoading} = useChildren();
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
    if (!isLoading && groups.length > 0 && +defaultGroup) {
      const newGroup = groups.find((group) => group.id === +defaultGroup);
      const { created_at, graduated_at } = newGroup;
      range = getMonthsByRange(created_at, graduated_at).reverse();

      setSelectedMonth(getDefaultMonth());
      setSelectedGroup(newGroup);
    }
  }, [defaultGroup, groups, isLoading]);

  if (selectedGroup) {
    const { created_at, graduated_at, specialists } = selectedGroup;

    range = getMonthsByRange(created_at, graduated_at).reverse();

    specStr = specialists
      .map((spec) => {
        const { first_name, last_name, patronymic } = spec.user;
        return patronymic ? `${last_name} ${first_name} ${patronymic}` : `${first_name} ${last_name}`;
      })
      .join(", ");
  }

  const [searchChild, setSearchChild] = useState("");

  const handleChangeGroup = (event) => {
    if (event.target.value) {
      const id = +event.target.value;
      if (id === 0) {
        Router.pushRoute(GROUPS.name, { group: id });
        setSelectedGroup(null);
      } else {
        const newGroup = groups.find((group) => group.id === id);

        Router.pushRoute(GROUPS.name, { group: id });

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
      Router.pushRoute(GROUPS.name);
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
  //
  // useEffect(() => {
  //   setSelectedGroup(groups.find((group) => group.id === +defaultGroup));
  // }, [defaultGroup, groups])

  if (isLoading || typeof groups === "undefined") return <Loader />;

  return (
    <GroupsContextProvider>
      <NotifierProvider>
        <Header />
        <MainWrapper>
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
        </MainWrapper>
        <Notifier />
      </NotifierProvider>
    </GroupsContextProvider>
  );
};

export default withRoutesRules(withAuthSecurity(GroupsPage));
