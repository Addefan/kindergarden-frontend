import React from 'react';
import { Table } from 'react-bootstrap';

import Header from 'components/shared/moleculs/Header';
import { MainWrapper } from '../../shared/atoms/MainWrapper/styled';
import AsideColumn from '../../shared/moleculs/AsideColumn/AsideColumn';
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
            email: '@mdo',
        },
        {
            number: 2,
            name: 'Катя',
            surname: 'Маркова',
            email: '@fat',
        },
        {
            number: 3,
            name: 'Гена',
            surname: 'Букин',
            email: '@twitter',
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

export default TimesheetPage;