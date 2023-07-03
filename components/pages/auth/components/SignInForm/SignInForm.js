import React, {useEffect, useState} from 'react';

// import { Link } from 'routes';
import { useRouter } from 'next/router'
// import { SIGN_UP } from 'config/routes';
import * as Yup from 'yup';

import { Button, Form } from 'react-bootstrap';
import { Formik } from 'formik';
import { useSignIn } from 'hooks/action/auth';
import useNotifier from 'hooks/notifier';
import Loader from "components/shared/atoms/Loader";
import { FormWrapper } from '../SignUpForm/styled';

const apiUrl = process.env.API_URL;
const backendOAuthUrl = process.env.BACKEND_OAUTH_URL;

const validationSchema = Yup.object().shape({
  password: Yup.string()
    .required("Это обязательное поле"),
  email: Yup.string()
    .required("Это обязательное поле")
    .email('Введите корректный адрес')
});

const SignInForm = () => {
  const [loading, setLoading] = useState(false);
  const { signIn } = useSignIn();

  const router = useRouter();
  const { setSuccess } = useNotifier();

  useEffect(() => {
    if (router && router.query && router.query.auth) {
      setSuccess('На Вашу почту отправлено письмо со ссылкой для подтверждения. Перейдите по ней для продолжения работы');
    }

    if (router && router.query && router.query.confirm) {
      setSuccess('Ваша почта успешно подтверждена!');
    }
  }, [router, setSuccess]);

  return (
    <FormWrapper isSubmitting={loading} className="roles">
      <Formik
        validationSchema={validationSchema}
        onSubmit={async (values) => {
          setLoading(true);
          setTimeout(async () => {
              setLoading(false);
          }, 700);
          await signIn(values);
        }}
        initialValues={{}}
      >
        {({values,
             errors ,
             touched,
             handleChange,
             handleBlur,
             handleSubmit }) => (
        <Form onSubmit={handleSubmit}>
          <h3>Войдите в систему</h3>

          {loading && <Loader />}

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
          <Button variant="primary" type="submit" style={{marginRight: 55}}>
            Войти
          </Button>

          <a href={`${apiUrl}/${backendOAuthUrl}`}>
              <Button variant="primary" className="mt-3">
                Войти через сайт КФУ
              </Button>
          </a>
        </Form>
        )}
      </Formik>
    </FormWrapper>
  )
}

export default SignInForm;