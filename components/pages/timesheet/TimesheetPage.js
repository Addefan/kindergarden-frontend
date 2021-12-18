import React from 'react';
import { Table } from 'react-bootstrap';
import withAuthSecurity from 'hocs/withAuthSecurity';

import Header from 'components/shared/moleculs/Header';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import AsideColumn from 'components/shared/moleculs/AsideColumn/AsideColumn';
import { MainContent } from '../kid/components/LeftUserInfo/styled';

import TableHeader from './TableHeader';
import TableRow from './TableRow';

import { getData } from '../timesheets/TimesheetData';

const TimesheetPage = () => {

    const testData = [
        {
            number: 1,
            name: 'Иван',
            surname: 'Петров',
            email: '0',
        },
        {
            number: 2,
            name: 'Катя',
            surname: 'Маркова',
            email: '0',
        },
        {
            number: 3,
            name: 'Гена',
            surname: 'Букин',
            email: '0',
        },
    ];

    const rows = testData.map((row) => <TableRow row={row} />);

    const data = getData(1);

    const { date } = data;

    return (
        <>
          <Header />
            <MainWrapper id="main">
                <AsideColumn />
                <MainContent>
                    <Table bordered variant="light">
                        <TableHeader date={date} />
                        <tbody>
                            {rows}
                        </tbody>
                    </Table>
                </MainContent>
            </MainWrapper>
            
        </>
    )
}

export default withAuthSecurity(TimesheetPage);