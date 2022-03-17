/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useState } from 'react';
import moment from 'moment';
import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';
import { useGroups } from 'hooks/state/groups';

import Loader from 'components/shared/atoms/Loader';
import Header from 'components/shared/moleculs/Header';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import Table from './Table';

import { dateRange } from './utils';

const dateOptions = { month: 'long', year: 'numeric' };

const GroupsPage = () => {

    const { data: groups, isLoading } = useGroups();
    const [selectedGroup, setSelectedGroup] = useState(null);

    const currentDate = new Date();
    const currentDateStr = moment(currentDate).format('YYYY-MM-DD');

    let range = [currentDateStr];
    const [selectedMonth, setSelectedMonth] = useState(currentDateStr);

    if (selectedGroup) {
        const { created_at, graduated_at } = selectedGroup;
    
        range = dateRange(created_at, graduated_at);
    }

    const [searchChild, setSearchChild] = useState('');

    const handleChangeGroup = (event) => {
        const newGroup = groups.find((group) => group.id === +event.target.value);
        setSelectedGroup(newGroup);
    }

    const handleChangeMonth = (event) => {
        setSelectedMonth(event.target.value);
    }

    const handleChangeSearch = (event) => {
        setSearchChild(event.target.value);
    }

    if (isLoading || typeof groups === 'undefined') return <Loader />;

    return (
        <>
            <Header />
            <MainWrapper>
                <MainContent>
                <div className="container-fluid">
                    <div className="btn-toolbar mb-3 mt-2">
                        <div className="input-group me-2" role="group" aria-label="First group">
                            <label className="input-group-text btn-group-header" htmlFor="group">Группы</label>
                            <select className="form-select" id="group" onChange={handleChangeGroup}>
                                <option value="">Не выбрано</option>
                                {groups.map((group) => (
                                    <option value={group.id}>{group.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="input-group me-2 input-group-search">
                            <b className="input-group-text">
                                <i className="bi bi-search" />
                            </b>
                            <input onChange={handleChangeSearch} type="text" className="form-control" placeholder="Поиск по детям" style={{ minWidth: '400px' }} />
                        </div>
                        <div className="input-group">
                            <label className="input-group-text" htmlFor="month">
                                <i className="bi bi-calendar" />
                            </label>
                            <select name="" id="month" className="form-control float-right" onChange={handleChangeMonth}>
                                {range.map((date) => {
                                    const dateStr = new Date(date).toLocaleDateString('ru', dateOptions);
                                    return (
                                        <option value={date} selected={currentDateStr.substring(0, 7) === date.substring(0, 7)}>{dateStr[0].toUpperCase()}{dateStr.slice(1)}</option>
                                    )
                                })}
                            </select>
                        </div>
                    </div>
                    {selectedGroup && selectedMonth && (
                        <Table data={selectedGroup} selectedMonth={selectedMonth} searchChild={searchChild} /> 
                    )}
            
                    <p><b>Пояснение:</b> для установки отметки о посещении (+) нажмите на клетку один раз, для установки отметок НП или БП нажмите два раза несколько раз.</p>
                    <p>
                        <b>Специалисты, работающие в группе:</b> Иванова Наталья Григорьевна, Никифорова Евгения Павловна
                    </p>
                </div>

                </MainContent>
            </MainWrapper>
        </>
    )
}

export default withRoutesRules(withAuthSecurity(GroupsPage));