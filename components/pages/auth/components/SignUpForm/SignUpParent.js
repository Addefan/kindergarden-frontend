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
    .min(1, "Имя должно содержать не менее 1 символа")
    .max(100, "Имя не должно быть больше 100 символов")
    .required("Это обязательное поле"),
  password: Yup.string()
    .required("Это обязательное поле"),
  email: Yup.string()
    .required("Это обязательное поле")
    .email('Введите корректный адресс')
});

const SignUpParent = () => {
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
            <h3>Регистрация</h3>
            <h5>Данные ребенка</h5>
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
                value={values.registrationАddress}
                className={touched.registrationАddress && errors.registrationАddress ? 'error' : null}
              />
              {touched.registrationАddress && errors.registrationАddress ? (
                <div className='error-message'>{errors.registrationАddress}</div>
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
                value={values.actualАddress}
                className={touched.actualАddress && errors.actualАddress ? 'error' : null}
              />
              {touched.actualАddress && errors.actualАddress ? (
                <div className='error-message'>{errors.actualАddress}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Свидетельство о регистрации ребенка по месту жительства</Form.Label>
              <Form.Control
                type='file'
                name='actualАddress'
                placeholder='Введите адресс'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.actualАddress}
                className={touched.actualАddress && errors.actualАddress ? 'error' : null}
              />
              {touched.actualАddress && errors.actualАddress ? (
                <div className='error-message'>{errors.actualАddress}</div>
              ): null}
            </Form.Group>
            <br />
            <h5>Данные матери</h5>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Имя</Form.Label>
              <Form.Control
                type='text'
                name='nameMother'
                placeholder='Введите имя'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.nameM}
                className={touched.nameM && errors.nameM ? 'error' : null}
              />
              {touched.nameM && errors.nameM ? (
                <div className='error-message'>{errors.nameM}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Фамилия</Form.Label>
              <Form.Control
                type='text'
                name='lastNameM'
                placeholder='Введите фамилию'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.lastNameM}
                className={touched.lastNameM && errors.lastNameM ? 'error' : null}
              />
              {touched.lastNameM && errors.lastNameM ? (
                <div className='error-message'>{errors.lastNameM}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Отчество (при наличии) </Form.Label>
              <Form.Control
                type='text'
                name='patronymicM'
                placeholder='Введите отчество'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.patronymicM}
                className={touched.patronymicM && errors.patronymicM ? 'error' : null}
              />
              {touched.patronymicM && errors.patronymicM ? (
                <div className='error-message'>{errors.patronymicM}</div>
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
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Место работы, должность</Form.Label>
              <Form.Control
                type='text'
                name='workM'
                placeholder='Введите место работы'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.workM}
                className={touched.workM && errors.workM ? 'error' : null}
              />
              {touched.workM && errors.workM ? (
                <div className='error-message'>{errors.workM}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Контактный телефон</Form.Label>
              <Form.Control
                type='phone'
                name='phoneM'
                placeholder='Введите телефон'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.phoneM}
                className={touched.phoneM && errors.phoneM ? 'error' : null}
              />
              {touched.phoneM && errors.phoneM ? (
                <div className='error-message'>{errors.phoneM}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Документ, удостоверяющий личность</Form.Label>
              <Form.Control
                type='file'
                name='docM'
                placeholder='Введите место работы'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.docM}
                className={touched.docM && errors.docM ? 'error' : null}
              />
              {touched.docM && errors.docM ? (
                <div className='error-message'>{errors.docM}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Документ, подтверждающий установление опеки (при наличии)</Form.Label>
              <Form.Control
                type='file'
                name='docM'
                placeholder='Введите место работы'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.docM}
                className={touched.docM && errors.docM ? 'error' : null}
              />
              {touched.docM && errors.docM ? (
                <div className='error-message'>{errors.docM}</div>
              ): null}
            </Form.Group>
            <br />
            <h5>Данные отца</h5>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Имя</Form.Label>
              <Form.Control
                type='text'
                name='nameMother'
                placeholder='Введите имя'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.nameM}
                className={touched.nameM && errors.nameM ? 'error' : null}
              />
              {touched.nameM && errors.nameM ? (
                <div className='error-message'>{errors.nameM}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Фамилия</Form.Label>
              <Form.Control
                type='text'
                name='lastNameM'
                placeholder='Введите фамилию'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.lastNameM}
                className={touched.lastNameM && errors.lastNameM ? 'error' : null}
              />
              {touched.lastNameM && errors.lastNameM ? (
                <div className='error-message'>{errors.lastNameM}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Отчество (при наличии) </Form.Label>
              <Form.Control
                type='text'
                name='patronymicM'
                placeholder='Введите отчество'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.patronymicM}
                className={touched.patronymicM && errors.patronymicM ? 'error' : null}
              />
              {touched.patronymicM && errors.patronymicM ? (
                <div className='error-message'>{errors.patronymicM}</div>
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
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Место работы, должность</Form.Label>
              <Form.Control
                type='text'
                name='workM'
                placeholder='Введите место работы'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.workM}
                className={touched.workM && errors.workM ? 'error' : null}
              />
              {touched.workM && errors.workM ? (
                <div className='error-message'>{errors.workM}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Контактный телефон</Form.Label>
              <Form.Control
                type='phone'
                name='phoneM'
                placeholder='Введите телефон'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.phoneM}
                className={touched.phoneM && errors.phoneM ? 'error' : null}
              />
              {touched.phoneM && errors.phoneM ? (
                <div className='error-message'>{errors.phoneM}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Документ, удостоверяющий личность</Form.Label>
              <Form.Control
                type='file'
                name='docM'
                placeholder='Введите место работы'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.docM}
                className={touched.docM && errors.docM ? 'error' : null}
              />
              {touched.docM && errors.docM ? (
                <div className='error-message'>{errors.docM}</div>
              ): null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Документ, подтверждающий установление опеки (при наличии)</Form.Label>
              <Form.Control
                type='file'
                name='docM'
                placeholder='Введите место работы'
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.docM}
                className={touched.docM && errors.docM ? 'error' : null}
              />
              {touched.docM && errors.docM ? (
                <div className='error-message'>{errors.docM}</div>
              ): null}
            </Form.Group>
            <br />
            <h5> Имею/не имею потребность моему ребенку в: </h5>
            <Form.Check className="mb-3" controlId="formBasicPassword">
                <Form.Label>обучении по адаптированной образовательной программе дошкольного образования</Form.Label>
                <Form.Label>
                    <Form.Check.Input type="radio" name="picked" value="Yes" />
                    Да
                </Form.Label>
                <Form.Label>
                    <Form.Check.Input type="radio" name="picked" value="No" />
                    Нет
                </Form.Label>
            </Form.Check>
            <Form.Check className="mb-3" controlId="formBasicPassword">
                <Form.Label>создании специальных условий для организации обучения и воспитания ребенка-инвалида в соответствии с индивидуальной программой реабилитации инвалида</Form.Label>
                <Form.Label>
                    <Form.Check.Input type="radio" name="picked" value="Yes" />
                    Да
                </Form.Label>
                <Form.Label>
                    <Form.Check.Input type="radio" name="picked" value="No" />
                    Нет
                </Form.Label>
            </Form.Check>
            <br />
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Документ психолого-медико-педагогической комиссии</Form.Label>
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
              <Form.Label>Справка об инвалидности</Form.Label>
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
              <Form.Label>Желаемая дата приема на обучение</Form.Label>
              <Form.Control
                type='date'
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