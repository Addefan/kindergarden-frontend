import React, {useState} from 'react';

import { Link } from 'routes';
import { LOGIN } from 'config/routes';

// import { useSignUp } from 'hooks/action/auth';
import { Form, Button } from 'react-bootstrap';
import * as Yup from 'yup';
import { Formik } from 'formik';
import { AuthLink, FormWrapper } from './styled';
import Loader from "../../../../shared/atoms/Loader";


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
    .email('Введите корректный адрес'),
});


const SignUpParent = ({ goBack }) => {
  const [loading, setLoading] = useState(false);

  // const { signUp } = useSignUp({ onSubmit: () => Router.push({
  //   pathname: LOGIN.pattern,
  //   query: { auth: true }}),
  // });
  
  return (
    <FormWrapper isSubmitting={loading}>
      <Formik
        validationSchema={validationSchema}
        onSubmit={async () => {
          setLoading(true);
          setTimeout(async () => {
              setLoading(false);
          }, 700);
          // signUp(values)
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
              <br/>
              <h3>Регистрация</h3>

              {loading && <Loader />}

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