import { useContext, useEffect } from "react";
import * as Yup from "yup";

import { Button, Form } from "react-bootstrap";
import { Formik } from "formik";
import { FormWrapper } from "@/components/login/styled.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import { apiUrl, backendOAuthUrl } from "@/services/consts.js";
import { NotifierContext } from "@/contexts/NotifierContext.jsx";
import AuthContext from "@/contexts/AuthContext.jsx";
import { useSearchParams } from "react-router-dom";

const validationSchema = Yup.object().shape({
  password: Yup.string().required("Это обязательное поле"),
  email: Yup.string().required("Это обязательное поле").email("Введите корректный адрес"),
});

const SignInForm = () => {
  const [searchParams] = useSearchParams();
  const { login, isLoginLoading } = useContext(AuthContext);

  const { setSuccess } = useContext(NotifierContext);

  useEffect(() => {
    if (searchParams.get("auth")) {
      setSuccess(
        "На Вашу почту отправлено письмо со ссылкой для подтверждения. Перейдите по ней для продолжения работы"
      );
    }

    if (searchParams.get("confirm")) {
      setSuccess("Ваша почта успешно подтверждена!");
    }
  }, [searchParams]);

  return (
    <FormWrapper $isSubmitting={isLoginLoading} className="roles">
      <Formik
        validationSchema={validationSchema}
        onSubmit={async (values) => {
          await login(values);
        }}
        initialValues={{}}
      >
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
          <Form onSubmit={handleSubmit}>
            <h3>Войдите в систему</h3>

            {isLoginLoading && <Loader />}

            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Электронная почта</Form.Label>
              <Form.Control
                type="text"
                name="email"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.email}
                placeholder="Введите почту"
                className={touched.email && errors.email ? "error" : null}
              />
              {touched.email && errors.email ? <div className="error-message">{errors.email}</div> : null}
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Пароль</Form.Label>
              <Form.Control
                type="password"
                name="password"
                placeholder="Введите пароль"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.password}
                className={touched.password && errors.password ? "error" : null}
              />
              {touched.password && errors.password ? <div className="error-message">{errors.password}</div> : null}
            </Form.Group>
            <Button variant="primary" type="submit" style={{ marginRight: 55 }}>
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
  );
};

export default SignInForm;
