import React from 'react';
import { Link } from 'routes';
import Header from 'components/shared/moleculs/Header';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import AsideColumn from '../../shared/moleculs/AsideColumn/AsideColumn';
import { timesheetsData } from './TimesheetData';
import { MainWrapper } from '../../shared/atoms/MainWrapper/styled';

const TimesheetsPage = () => {

    const timesheetList = timesheetsData.map((timesheet) => {
        const { id } = timesheet;
        return (
        <Link 
            href={{
                pathname: `/timesheet/${id}`,
            }}
        >
            <div className="timesheets-list-item">{timesheet.date.getFullYear()}г. {timesheet.date.toLocaleString('ru-RU', { month: 'long'})}</div>
        </Link>
    )});


    return (
        <>
            <Header />
            <MainWrapper>
                <AsideColumn />
                <MainContent>
                    {timesheetList}
                </MainContent>
            </MainWrapper>
        </>
    )
}

export default TimesheetsPage;