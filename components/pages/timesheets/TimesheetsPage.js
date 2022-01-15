import React from 'react';
import { Router } from 'routes';
import { Form } from 'react-bootstrap';
import DatePicker from 'react-datepicker';
import withAuthSecurity from 'hocs/withAuthSecurity';
import { useGroupVisits } from 'hooks/state/timesheet';
import { Formik } from 'formik';

import Loader from 'components/shared/atoms/Loader';
import AsideColumn from 'components/shared/moleculs/AsideColumn/AsideColumn';
import Header from 'components/shared/moleculs/Header';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import { SelectsWrapper, ConfirmButton } from '../timesheet/styled';

const TimesheetsPage = () => {
    const { data, isLoading } = useGroupVisits();
    
    const { groups } = data;

    if (isLoading || Object.keys(data).length === 0) return <Loader />;

    const handleGetTimesheet = (values) => {
        Router.push({
            pathname: '/timesheet',
            search: `?id=${1}`,
            state: { detail: values }
        });
    }

    console.log(data);
    return (
        <>
            <Header />
            <MainWrapper>
                <AsideColumn />
                <MainContent>
                    <SelectsWrapper>
                        <Formik
                         onSubmit={(values) => {
                            handleGetTimesheet(values);
                          }}
                          initialValues={{}}>
                        {({
                            values,
                            handleChange,
                            handleSubmit }) => (
                                <Form onSubmit={handleSubmit}>
                                    <Form.Select
                                        id="group"
                                        name="group"
                                        aria-label="groups" 
                                        style={{ margin: '24px 0' }}
                                        value={values.group}
                                        onChange={handleChange}
                                    >
                                        <option>Выберите группу</option>
                                        {groups.map((group) => (
                                            <option key={group.id} value={group.id}>{group.name}</option>   
                                        ))}
                                    </Form.Select>
                                    <DatePicker
                                        id="date"
                                        name="date"
                                        dateFormat="MMMM yyyy"
                                        showMonthYearPicker
                                        selected={new Date()}
                                        // defaultValue={new Date()}
                                        onChange={handleChange}
                                    />
                                    <ConfirmButton variant="primary" type="submit"> Показать </ConfirmButton>
                                </Form>
                        )}
                        </Formik>
                    </SelectsWrapper>
                </MainContent>
            </MainWrapper>
        </>
    )
}

export default withAuthSecurity(TimesheetsPage);