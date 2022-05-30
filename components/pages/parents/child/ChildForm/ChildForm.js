import React, { useState } from "react";
import * as Yup from "yup";
import { Form } from "react-bootstrap";
import { Formik } from "formik";
import { StyledButton } from "components/pages/homework/components/TaskForm/styled";
import Loader from 'components/shared/atoms/Loader';
import { useUpdateChild } from "hooks/action/child";
import useNotifier from 'hooks/notifier';

const validationSchema = Yup.object().shape({
  "first_name": Yup.string()
    .required("Это обязательное поле"),
  "last_name":  Yup.string()
    .required("Это обязательное поле"),
  "address_official":  Yup.string()
    .required("Это обязательное поле"),
  "birthdate":  Yup.string()
    .required("Это обязательное поле"),
});

const initialValue = (child) => ({
  "first_name": child.first_name,
  "last_name":  child.last_name,
  "patronymic":  child.patronymic,
  "birthdate":  child.birthdate,
  "address_official":  child.address_official,
  "address_real":  child.address_real,
});


const fieldsMap = {
  "first_name": "Имя",
  "birthdate": "День рождения",
  "last_name": "Фамилия",
  "patronymic": "Отчество",
  "address_official": "Адрес места регистрации",
  "address_real": "Адрес фактического места пребывания:",
};

const uselessFields = ["first_name", "last_name", "patronymic", "address_official", "address_real"];

const ChildForm = ({ child }) => {
  const [updateChild] = useUpdateChild({ id: child.id });
  const { setSuccessUpdated } = useNotifier();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (values) => {
    setIsSubmitting(true);
    await updateChild(values).then(
      setTimeout(async () => {
        setIsSubmitting(false);
        setSuccessUpdated("Данные успешно именены.")
      }, 500)
    )
  }

  return (
    <Formik
      validationSchema={validationSchema}
      onSubmit={onSubmit}
      initialValues={initialValue(child)}
    >
      {({values,
          errors ,
          touched,
          handleChange,
          handleBlur,
          handleSubmit }) => (
        <Form onSubmit={handleSubmit}>
          {isSubmitting && <Loader />}
          {Object.keys(child).map(item => (uselessFields.includes(item)) && (
            <Form.Group className="mb-3">
              <Form.Label>{fieldsMap[item]}</Form.Label>
              <Form.Control
                type="text"
                name={item}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values[item]}
                className={touched[item] && errors[item] ? 'error' : null}
              />
              {touched[item] && errors[item] ? (
                <div className='error-message'>{errors[item]}</div>
              ): null}
            </Form.Group>
          ))}
          <Form.Group className="mb-3">
            <Form.Label>День Рождения</Form.Label>
            <Form.Control
              type="date"
              name="birthdate"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.birthdate}
              className={touched.birthdate && errors.birthdate ? 'error' : null}
            />
            {touched.birthdate && errors.birthdate ? (
              <div className='error-message'>{errors.birthdate}</div>
            ): null}
          </Form.Group>
          <StyledButton variant="primary" type="submit">
            Сохранить
          </StyledButton>
        </Form>
      )}
    </Formik>
  )
}

export default ChildForm;
