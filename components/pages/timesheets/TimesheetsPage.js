import React from 'react';
import { Link } from 'routes';
import withAuthSecurity from 'hocs/withAuthSecurity';
import AsideColumn from 'components/shared/moleculs/AsideColumn/AsideColumn';
import Header from 'components/shared/moleculs/Header';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import { timesheetsData } from './TimesheetData';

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

export default withAuthSecurity(TimesheetsPage);