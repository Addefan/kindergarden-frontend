import React from 'react';

import { Link, Router } from 'routes';
import { LOGIN } from 'config/routes';

import { useSignUp } from 'hooks/action/auth';
import { Form, Button } from 'react-bootstrap';
import * as Yup from 'yup';
import { Formik } from 'formik';
import { AuthLink, FormWrapper } from './styled';

const validationSchema = Yup.object().shape({
  name: Yup.string()
    .min(1, "Имя должно содержать не менее 1 символа")
    .max(100, "Имя не должно быть больше 100 символов")
    .required("Это обязательное поле"),
  lastName: Yup.string()
    .min(1, "Поле должно содержать не менее 1 символа")
    .max(100, "Поле не должно быть больше 100 символов")
    .required("Это обязательное поле"),
  password: Yup.string()
    .required("Это обязательное поле"),
  passwordConfirmation: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Пароли должны совпадать'),
  email: Yup.string()
    .required("Это обязательное поле")
    .email('Введите корректный адресс'),
  requisites: Yup.string()
    .required("Это обязательное поле"),
  registrationAddress: Yup.string()
    .required("Это обязательное поле"),
  actualAddress: Yup.string()
    .required("Это обязательное поле"),
    childRegistration: Yup.string()
      .required("Это обязательное поле"),
    nameM: Yup.string()
    .min(1, "Имя должно содержать не менее 1 символа")
    .max(100, "Имя не должно быть больше 100 символов")
    .required("Это обязательное поле"),
  lastNameM: Yup.string()
    .min(1, "Имя должно содержать не менее 1 символа")
    .max(100, "Имя не должно быть больше 100 символов")
    .required("Это обязательное поле"),
  workM: Yup.string()
    .min(1, "Имя должно содержать не менее 1 символа")
    .max(100, "Имя не должно быть больше 100 символов")
    .required("Это обязательное поле"),
  phoneM: Yup.string()
    .required("Это обязательное поле"),
  docM: Yup.string()
    .required("Это обязательное поле"),
  nameF: Yup.string()
    .min(1, "Имя должно содержать не менее 1 символа")
    .max(100, "Имя не должно быть больше 100 символов")
    .required("Это обязательное поле"),
  lastNameF: Yup.string()
    .min(1, "Имя должно содержать не менее 1 символа")
    .max(100, "Имя не должно быть больше 100 символов")
    .required("Это обязательное поле"),
  workF: Yup.string()
    .required("Это обязательное поле"),
  phoneF: Yup.string()
    .required("Это обязательное поле"),
  docF: Yup.string()
    .required("Это обязательное поле"),
  commission: Yup.string()
    .required("Это обязательное поле"),
  disability: Yup.string()
    .required("Это обязательное поле"),
  date: Yup.string()
    .required("Это обязательное поле"),
});

const SignUpParent = ({ goBack }) => {
  const { signUp } = useSignUp({ onSubmit: () => Router.push(LOGIN.pattern) });
  
  return (
    <FormWrapper>
      <Formik
        validationSchema={validationSchema}
        onSubmit={(values) => {
          signUp(values)
        }}
        initialValues={{}}
      >
        {({values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit }) => (
          <Form onSubmit={handleSubmit}>
            <div className="go-back" onClick={goBack} aria-hidden="true">Назад</div>
            <br />
            <h3>Регистрация</h3>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Фамилия</Form.Label>
              <Form.Control
                type='text'
                name='lastName'
                placeholder='Введите фамилию'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.lastName}
                className={touched.lastName && errors.lastName ? 'error' : null}
              />
              {touched.lastName && errors.lastName ? (
                <div className='error-message'>{errors.lastName}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Отчество (при наличии) </Form.Label>
              <Form.Control
                type='text'
                name='patronymic'
                placeholder='Введите отчество'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.patronymic}
                className={touched.patronymic && errors.patronymic ? 'error' : null}
              />
              {touched.patronymic && errors.patronymic ? (
                <div className='error-message'>{errors.patronymic}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Реквизиты свидетельства о рождении</Form.Label>
              <Form.Control
                type='file'
                name='requisites'
                placeholder='Введите реквизиты'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.requisites}
                className={touched.requisites && errors.requisites ? 'error' : null}
              />
              {touched.requisites && errors.requisites ? (
                <div className='error-message'>{errors.requisites}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Адресс регистрации по месту жительства</Form.Label>
              <Form.Control
                type='text'
                name='registrationАddress'
                placeholder='Введите адресс'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.registrationAddress}
                className={touched.registrationAddress && errors.registrationAddress ? 'error' : null}
              />
              {touched.registrationAddress && errors.registrationAddress ? (
                <div className='error-message'>{errors.registrationAddress}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Адресс места фактического проживания</Form.Label>
              <Form.Control
                type='text'
                name='actualАddress'
                placeholder='Введите адресс'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.actualAddress}
                className={touched.actualAddress && errors.actualAddress ? 'error' : null}
              />
              {touched.actualAddress && errors.actualAddress ? (
                <div className='error-message'>{errors.actualAddress}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Свидетельство о регистрации ребенка по месту жительства</Form.Label>
              <Form.Control
                type='file'
                name='сhildRegistration'
                placeholder='Введите адресс'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.childRegistration}
                className={touched.childRegistration && errors.childRegistration ? 'error' : null}
              />
              {touched.childRegistration && errors.childRegistration ? (
                <div className='error-message'>{errors.childRegistration}</div>
              ): null}
            </Form.Group>
            <br />
            <h5>Данные матери</h5>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Имя</Form.Label>
              <Form.Control
                type='text'
                name='name'
                placeholder='Введите имя'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.name}
                className={touched.name && errors.name ? 'error' : null}
              />
              {touched.name && errors.name ? (
                <div className='error-message'>{errors.name}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Отчество (при наличии) </Form.Label>
              <Form.Control
                type='text'
                name='patronymic'
                placeholder='Введите отчество'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.patronymic}
                className={touched.patronymic && errors.patronymic ? 'error' : null}
              />
              {touched.patronymic && errors.patronymic ? (
                <div className='error-message'>{errors.patronymic}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Электронная почта</Form.Label>
              <Form.Control
                type='text'
                name='email'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.email}
                placeholder="Введите почту"
                className={touched.email && errors.email ? "error" : null}
              />
              {touched.email && errors.email ? (
                <div className="error-message">{errors.email}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Пароль</Form.Label>
              <Form.Control
                type='password'
                name='password'
                placeholder='Введите пароль'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.password}
                className={touched.password && errors.password ? 'error' : null}
              />
              {touched.password && errors.password ? (
                <div className='error-message'>{errors.password}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPasswordConfirmation">
              <Form.Label>Подтверждение пароля</Form.Label>
              <Form.Control
                type='password'
                name='passwordConfirmation'
                placeholder='Введите пароль'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.passwordConfirmation}
                className={touched.passwordConfirmation && errors.passwordConfirmation ? 'error' : null}
              />
              {touched.passwordConfirmation && errors.passwordConfirmation ? (
                <div className='error-message'>{errors.passwordConfirmation}</div>
              ): null}
            </Form.Group>
            <p>Уже зарегистрированны?
              <Link passHref route={LOGIN.name}>
                <AuthLink>  <br /> Войдите в свой аккаунт! </AuthLink>
              </Link>
            </p>
            <Button variant="primary" type="submit">
              Зарегистрироваться
            </Button>
          </Form>
        )}
      </Formik>
  </FormWrapper>
)}

export default SignUpParent;