import React, { useState } from 'react';
import * as Yup from 'yup';
import { Form } from 'react-bootstrap';
import { Formik } from 'formik';
import { useUpdateParent } from 'hooks/action/parent';

import Loader from 'components/shared/atoms/Loader';
import useNotifier from 'hooks/notifier';

import { StyledButton } from 'components/pages/homework/components/TaskForm/styled';

const validationSchema = Yup.object().shape({
  "first_name": Yup.string()
    .required("Это обязательное поле"),
  "last_name":  Yup.string()
    .required("Это обязательное поле"),
  "work_company":  Yup.string()
    .required("Это обязательное поле"),
  "work_position":  Yup.string()
    .required("Это обязательное поле"),
  "address_official":  Yup.string()
    .required("Это обязательное поле"),
});

const initialValue = (parent) => ({
  "first_name": parent.first_name,
  "last_name":  parent.last_name,
  "patronymic":  parent.patronymic,
  "work_company":  parent.work_company,
  "work_position":  parent.work_position,
  "phone":  parent.phone,
  "address_official":  parent.address_official,
  "address_real":  parent.address_real,
});


const fieldsMap = {
  "first_name": "Имя",
  "last_name": "Фамилия",
  "patronymic": "Отчество",
  "work_company": "Место работы",
  "work_position": "Должность",
  "phone": "Номер телефона",
  "address_official": "Адрес места регистрации",
  "address_real": "Адрес фактического места пребывания:",
};

const uselessFields = ["user", "id", "child", "is_confirmed", "role"];

const EditParentForm = ({ parent, role }) => {
  const [updateParent] = useUpdateParent({ role });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { setSuccessUpdated } = useNotifier();

  const onSubmit = async (values) => {
    setIsSubmitting(true);
    await updateParent(values).then(
      setTimeout(async () => {
        setIsSubmitting(false);
        setSuccessUpdated("Данные успешно изменены.")
      }, 500)
    )
  }

  return(
    <Formik
      validationSchema={validationSchema}
      onSubmit={onSubmit}
      initialValues={initialValue(parent)}
    >
      {({values,
          errors ,
          touched,
          handleChange,
          handleBlur,
          handleSubmit }) => (
        <Form onSubmit={handleSubmit}>
          {isSubmitting && <Loader />}
          {Object.keys(parent).map(item => (!uselessFields.includes(item)) && (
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
          <StyledButton variant="primary" type="submit">
            Сохранить
          </StyledButton>
        </Form>
      )}
    </Formik>
  )
}

export default EditParentForm;