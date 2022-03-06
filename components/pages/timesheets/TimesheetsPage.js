import React from 'react';
import { Router } from 'routes';
import { Form } from 'react-bootstrap';
import DatePicker from 'react-datepicker';
import withAuthSecurity from 'hocs/withAuthSecurity';
import withRoutesRules from 'hocs/withRoutesRules';
import { useGroups } from 'hooks/state/timesheet';
import { Formik, useField, useFormikContext } from 'formik';

import Loader from 'components/shared/atoms/Loader';
import AsideColumn from 'components/shared/moleculs/AsideColumn/AsideColumn';
import Header from 'components/shared/moleculs/Header';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from 'components/pages/kid/components/LeftUserInfo/styled';
import { SelectsWrapper, ConfirmButton } from '../timesheet/styled';

const DatePickerField = ({ ...props }) => {
    const { setFieldValue } = useFormikContext();
    const [field] = useField(props);
    return (
      <DatePicker
        {...field}
        {...props}
        dateFormat="MMMM yyyy"
        showMonthYearPicker
        selected={(field.value && new Date(field.value)) || null}
        placeholderText="Выберите месяц"
        onChange={(val) => {
          setFieldValue(field.name, val);
        }}
      />
    );
  };

const TimesheetsPage = () => {
    const { data, isLoading } = useGroups();
    
    const { groups } = data;

    const handleGetTimesheet = (values) => {
        const month = ("0".concat(values.date.getMonth() + 1)).slice(-2)
        Router.push({
            pathname: '/timesheet',
            search: `?id=${values.group}&year=${values.date.getFullYear()}&month=${month}`,
            state: { detail: values }
        });
    }

    return (
        <>
            <Header />
            <MainWrapper>
                <AsideColumn />
                <MainContent>
                    {isLoading || Object.keys(data).length === 0 ? (
                        <Loader />
                    ) : (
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
                                        <DatePickerField
                                            id="date"
                                            name="date"
                                            type="date"
                                        />
                                        <ConfirmButton 
                                            variant="primary" 
                                            type="submit" 
                                            className="btn btn-primary" 
                                            disabled={typeof values.group === 'undefined' || typeof values.date === 'undefined' }
                                        > 
                                            Показать 
                                        </ConfirmButton>
                                    </Form>
                            )}
                            </Formik>
                        </SelectsWrapper>
                    )}
                </MainContent>
            </MainWrapper>
        </>
    )
}

export default withRoutesRules(withAuthSecurity(TimesheetsPage));