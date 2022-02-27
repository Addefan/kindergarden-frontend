import React from 'react';
import { Formik } from 'formik';
import { Button, Form } from 'react-bootstrap';
import * as Yup from 'yup';
import { useCreateParent } from 'hooks/action/parent';
import { Router } from 'routes';
import { PARENTS_PAGE } from 'config/routes';
import { FormWrapper, Title } from './styled';

const validationSchema = Yup.object().shape({
  first_name: Yup.string()
    .required("Это обязательное поле"),
  last_name: Yup.string()
    .required("Это обязательное поле"),
  work_company: Yup.string()
    .required("Это обязательное поле"),
  work_position: Yup.string()
    .required("Это обязательное поле"),
  phone: Yup.string()
    .required("Это обязательное поле")
    .min(12, 'Номер неверной длины')
    .max(12, 'Номер неверной длины')
  ,
  address_official: Yup.string()
    .required("Это обязательное поле"),
  address_real: Yup.string()
    .required("Это обязательное поле"),
});

const ParentForm = ({ role }) => {
  const [createParent] = useCreateParent({ onSubmit: () =>  Router.push(PARENTS_PAGE.pattern)});

  const initialValue = {
    first_name: '',
    last_name: '',
    work_company: '',
    work_position: '',
    phone: ''    ,
    address_official: '',
    address_real: '',
  }

  return(
    <>
      <Title>В системе нет данных о родителе, пожалуйста заполните форму ниже</Title>
      <FormWrapper className="roles">
        <Formik
          enableReinitialize
          validationSchema={validationSchema}
          onSubmit={(values) => {
            createParent({ ...values, role })
          }}
          initialValues={initialValue}
        >
          {({values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit }) => (
            <Form onSubmit={handleSubmit}>

              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Роль</Form.Label>
                <Form.Control
                  type='text'
                  name='role'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={role}
                  defaultValue={role}
                  disabled
                  className={touched.address_real && errors.address_real ? "error" : null}
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Имя</Form.Label>
                <Form.Control
                  type='text'
                  name='first_name'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                  placeholder="Введите имя"
                  className={touched.first_name && errors.first_name ? "error" : null}
                />
                {touched.first_name && errors.first_name ? (
                  <div className="error-message">{errors.first_name}</div>
                ): null}
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Фамилия</Form.Label>
                <Form.Control
                  type='text'
                  name='last_name'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                  placeholder="Введите фамилию"
                  className={touched.last_name && errors.last_name ? "error" : null}
                />
                {touched.last_name && errors.last_name ? (
                  <div className="error-message">{errors.last_name}</div>
                ): null}
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Отчество</Form.Label>
                <Form.Control
                  type='text'
                  name='patronymic'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                  placeholder="Введите отчество (при наличии)"
                  className={touched.patronymic && errors.patronymic ? "error" : null}
                />
                {touched.patronymic && errors.patronymic ? (
                  <div className="error-message">{errors.patronymic}</div>
                ): null}
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Место работы</Form.Label>
                <Form.Control
                  type='text'
                  name='work_company'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                  placeholder="Введите место работы"
                  className={touched.work_company && errors.work_company ? "error" : null}
                />
                {touched.work_company && errors.work_company ? (
                  <div className="error-message">{errors.work_company}</div>
                ): null}
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Должность</Form.Label>
                <Form.Control
                  type='text'
                  name='work_position'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                  placeholder="Введите должность"
                  className={touched.work_position && errors.work_position ? "error" : null}
                />
                {touched.work_position && errors.work_position ? (
                  <div className="error-message">{errors.work_position}</div>
                ): null}
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Номер телефона</Form.Label>
                <Form.Control
                  type='text'
                  name='phone'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                  defaultValue='+7'
                  placeholder="Введите номер телефона"
                  className={touched.phone && errors.phone ? "error" : null}
                />
                {touched.phone && errors.phone ? (
                  <div className="error-message">{errors.phone}</div>
                ): null}
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Адрес места регистрации</Form.Label>
                <Form.Control
                  type='text'
                  name='address_official'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                  placeholder="Введите адрес"
                  className={touched.address_official && errors.address_official ? "error" : null}
                />
                {touched.address_official && errors.address_official ? (
                  <div className="error-message">{errors.address_official}</div>
                ): null}
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Адрес фактического места пребывания</Form.Label>
                <Form.Control
                  type='text'
                  name='address_real'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                  placeholder="Введите адрес"
                  className={touched.address_real && errors.address_real ? "error" : null}
                />
                {touched.address_real && errors.address_real ? (
                  <div className="error-message">{errors.address_real}</div>
                ): null}
              </Form.Group>
              <Button variant="primary" type="submit">
                Сохранить
              </Button>
            </Form>
          )}
        </Formik>
      </FormWrapper>
    </>
  )
}

export default ParentForm;