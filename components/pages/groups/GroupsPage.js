/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useState } from 'react';
import moment from 'moment';
import { Router } from 'routes';
import { GROUPS } from 'config/routes';
import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';
import { useGroups } from 'hooks/state/groups';
import NotifierProvider from 'contexts/NotifierContext';
import Notifier from 'components/shared/atoms/Notifier/Notifier';

import Loader from 'components/shared/atoms/Loader';
import Header from 'components/shared/moleculs/Header';
import ChildrenSearch from 'components/shared/atoms/ChildrenSearch';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { Calendar, PrinterFill } from '@styled-icons/bootstrap';
import { dateRange } from 'config/utils';
import Table from './Table';
import {SelectContainer, PrintArea} from "./styled";

const dateOptions = { month: 'long', year: 'numeric' };

const GroupsPage = ({ query }) => {
  const { group: defaultGroup } = query;

  const { data: groups, isLoading } = useGroups();
  // const { children: childrenData, isLoading: isChildrenLoading} = useChildren();
  const [selectedGroup, setSelectedGroup] = useState(null);

  const currentDate = new Date();
  const currentDateStr = moment(currentDate).format('YYYY-MM-DD');

  let range = [currentDateStr];
  let specStr = '';
  const [selectedMonth, setSelectedMonth] = useState(currentDateStr);

  if (selectedGroup) {
    const { created_at, graduated_at, specialists } = selectedGroup;

    range = dateRange(created_at, graduated_at);

    specStr = specialists.map((spec) => {
      const { first_name, last_name, patronymic } = spec.user;
      return patronymic ? `${last_name  } ${first_name  } ${patronymic}` : `${first_name} ${last_name}`;
    }).join(', ');
  }

  const [searchChild, setSearchChild] = useState('');

  const handleChangeGroup = (event) => {
    if (event.target.value){
      const id = +event.target.value
      if (id === 0){
        Router.pushRoute(GROUPS.name, {group: id});
        setSelectedGroup(null);
      }
      else {
        const newGroup = groups.find((group) => group.id === id);

        Router.pushRoute(GROUPS.name, {group: id});

        const {created_at, graduated_at} = newGroup;
        range = dateRange(created_at, graduated_at);
        const selectedStr = selectedMonth.slice(0, 8) + created_at.slice(8, 10);

        if (!range.includes(selectedStr)) {
          setSelectedMonth(created_at);
        } else if (range.includes(currentDateStr)) {
          setSelectedMonth(currentDateStr);
        }
        setSelectedGroup(newGroup);
      }
    } else {
      setSelectedGroup(null);
    }
  }

  const handleChangeMonth = (event) => {
    setSelectedMonth(event.target.value);
  }

  const handleChangeSearch = (event) => {
     if (event.target.value){
      Router.pushRoute(GROUPS.name);
      setSelectedGroup(selectedGroup)
       setSearchChild(event.target.value);
    } else {
      setSearchChild(null);
    }
  }

  const handlePrint = () => {
    const element = document.getElementById("hiddenScroll");
    element.style.overflowX = "visible";
    window.print();
    element.style.overflowX = "auto";
  }
  //
  // useEffect(() => {
  //   setSelectedGroup(groups.find((group) => group.id === +defaultGroup));
  // }, [defaultGroup, groups])

  if (isLoading || typeof groups === 'undefined') return <Loader />;

  return (
    <NotifierProvider>
      <Header />
      <MainWrapper>
        <div className="container-fluid">

          <SelectContainer className="btn-toolbar mb-3 mt-2">
            <div className="input-group me-2 mb-2" role="group" aria-label="First group">
              <label className="input-group-text btn-group-header" htmlFor="group">Группы</label>
              <select className="form-select" id="group" defaultValue={defaultGroup} onChange={handleChangeGroup}>
                <option value={0}>Не выбрано</option>
                {groups.map((group) => (
                  <option value={group.id}>{group.name}</option>
                ))}
              </select>
            </div>
            <ChildrenSearch handleChangeSearch={handleChangeSearch} />
            <div className="input-group me-2 mb-2">
              <label className="input-group-text" htmlFor="month">
                <Calendar width={16} height={16} />
              </label>
              <select name="" id="month" className="form-control float-right" onChange={handleChangeMonth} defaultValue={currentDateStr.substring(0, 7)}>
                <option value={currentDateStr.substring(0, 7)} >{currentDate.toLocaleDateString('ru', dateOptions)[0].toUpperCase()}{currentDate.toLocaleDateString('ru', dateOptions).slice(1)}</option>
                {range.map((date) => {
                  const dateStr = new Date(date).toLocaleDateString('ru', dateOptions);
                    return (
                      <option value={date} selected={selectedMonth.substring(0, 7) === date.substring(0, 7)}>{dateStr[0].toUpperCase()}{dateStr.slice(1)}</option>
                    )
                })}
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
                 <div style={{ overflowX: "auto", }} id='hiddenScroll'>
                   <Table defaultGroup={defaultGroup} data={selectedGroup} selectedMonth={selectedMonth} searchChild={searchChild} />

                {specStr && (
                  <p>
                    <b>Специалисты, работающие в группе:</b> {specStr}
                  </p>
                )}
                 </div>

               </PrintArea>
            </>
          ) : (
              searchChild && (
                  groups.map((group) =>
                    <Table defaultGroup={group.id} data={group} selectedMonth={selectedMonth} searchChild={searchChild} />
                  ))
          )}
        </div>
      </MainWrapper>
      <Notifier />
    </NotifierProvider>
  )
}

export default withRoutesRules(withAuthSecurity(GroupsPage));
