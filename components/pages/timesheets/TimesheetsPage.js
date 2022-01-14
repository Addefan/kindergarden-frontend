import React from 'react';
import { Form } from 'react-bootstrap';
import DatePicker from 'react-datepicker';
import withAuthSecurity from 'hocs/withAuthSecurity';
import { useGroupVisits } from 'hooks/state/timesheet';

import Loader from 'components/shared/atoms/Loader';
import AsideColumn from 'components/shared/moleculs/AsideColumn/AsideColumn';
import Header from 'components/shared/moleculs/Header';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import { SelectsWrapper, ConfirmButton } from '../timesheet/styled';

const TimesheetsPage = () => {
    const { data, isLoading } = useGroupVisits();
    
    const { groups } = data;

    if (isLoading || Object.keys(data).length === 0) return <Loader />

    return (
        <>
            <Header />
            <MainWrapper>
                <AsideColumn />
                <MainContent>
                    <SelectsWrapper>
                        <Form onSubmit={() => console.log('submit')}>
                            <Form.Select aria-label="groups" style={{ margin: '24px 0' }}>
                                <option>Выберите группу</option>
                                {groups.map((group) => (
                                    <option key={group.id} value={group.id}>{group.name}</option>   
                                ))}
                            </Form.Select>  
                            <DatePicker
                                dateFormat="MMMM yyyy"
                                showMonthYearPicker
                                selected={new Date()}
                                onChange={() => console.log('Hello')}
                            />
                            <ConfirmButton variant="primary" type="submit"> Показать </ConfirmButton>
                        </Form>
                    </SelectsWrapper>
                </MainContent>
            </MainWrapper>
        </>
    )
}

export default withAuthSecurity(TimesheetsPage);