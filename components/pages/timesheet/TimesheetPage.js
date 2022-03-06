import React from 'react';
import { Table } from 'react-bootstrap';
import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';

import Header from 'components/shared/moleculs/Header';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import AsideColumn from 'components/shared/moleculs/AsideColumn/AsideColumn';
import Loader from 'components/shared/atoms/Loader';
import { MainContent } from '../kid/components/LeftUserInfo/styled';
import { useGroupByNameAndDate } from '../../../hooks/state/timesheet';

import TableHeader from './TableHeader';
import TableRow from './TableRow';


const TimesheetPage = () => {

    const urlParams = new URLSearchParams(window.location.search);
    const groupId = urlParams.get('id');
    const year = urlParams.get('year');
    const month = urlParams.get('month');
    const { data, isLoading } = useGroupByNameAndDate(groupId, year, month);

    const { children } = data;
    let counter = 0;
    let rows = [];

    if (typeof children !== 'undefined') {
        rows = children.map((child) => {
            counter += 1;
            return ( 
                <TableRow 
                    key={child.id} 
                    counter={counter} 
                    row={child}
                    year={year}
                    month={month}
                />
            );
        });
    }
    

    return (
        <>
          <Header />
            <MainWrapper id="main">
                <AsideColumn />
                <MainContent>
                    {isLoading || Object.keys(data).length === 0 ? (
                        <Loader />
                    ) : (
                        <Table bordered variant="light">
                            <TableHeader date={new Date(`${year}-${month}-01`)} />
                            <tbody>
                                {rows}
                            </tbody>
                        </Table>
                    )}
                </MainContent>
            </MainWrapper>
            
        </>
    )
}

export default withRoutesRules(withAuthSecurity(TimesheetPage));