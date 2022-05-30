import React, { useState } from "react";
import * as Yup from "yup";
import { Form } from "react-bootstrap";
import { Formik } from "formik";
import { StyledButton } from "components/pages/homework/components/TaskForm/styled";
import Loader from 'components/shared/atoms/Loader';
import { useUpdateCertificate } from "hooks/action/child";
import useNotifier from 'hooks/notifier';

const validationSchema = Yup.object().shape({
  "series": Yup.string()
    .required("Это обязательное поле"),
  "number": Yup.string()
    .required("Это обязательное поле"),
  "received_at": Yup.string()
    .required("Это обязательное поле"),
  "emitter": Yup.string()
    .required("Это обязательное поле"),
});

const initialValue = (certificate) => ({
  "series": certificate.series,
  "number": certificate.number,
  "received_at": certificate.received_at,
  "emitter": certificate.emitter,
});

const CertificateForm = ({ child, certificate }) => {
  const [updateCertificate] = useUpdateCertificate({ id: child.id });
  const { setSuccessUpdated } = useNotifier();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (values) => {
    setIsSubmitting(true);
    await updateCertificate(values).then(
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
      initialValues={initialValue(certificate)}
    >
      {({values,
          errors ,
          touched,
          handleChange,
          handleBlur,
          handleSubmit }) => (
        <Form onSubmit={handleSubmit}>
          {isSubmitting && <Loader />}
          <Form.Group className="mb-3">
            <Form.Label>Серия</Form.Label>
            <Form.Control
              type="text"
              name="series"
              maxLength={30}
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.series}
              className={touched.certificate && errors.certificate ? 'error' : null}
            />
            {touched.certificate && errors.certificate ? (
              <div className='error-message'>{errors.certificate}</div>
            ): null}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Номер</Form.Label>
            <Form.Control
              type="text"
              name="number"
              maxLength={30}
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.number}
              className={touched.number && errors.number ? 'error' : null}
            />
            {touched.number && errors.number ? (
              <div className='error-message'>{errors.number}</div>
            ): null}
          </Form.Group>
            
          <Form.Group className="mb-3">
            <Form.Label>Дата получения</Form.Label>
            <Form.Control
              type="date"
              name="received_at"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.received_at}
              className={touched.received_at && errors.received_at ? 'error' : null}
            />
            {touched.received_at && errors.received_at ? (
              <div className='error-message'>{errors.received_at}</div>
            ): null}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Выдан</Form.Label>
            <Form.Control
              type="text"
              name="emitter"
              maxLength={30}
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.emitter}
              className={touched.emitter && errors.emitter ? 'error' : null}
            />
            {touched.emitter && errors.emitter ? (
              <div className='error-message'>{errors.emitter}</div>
            ): null}
          </Form.Group>

          <StyledButton variant="primary" type="submit">
            Сохранить
          </StyledButton>
        </Form>
      )}
    </Formik>
  );
};

export default CertificateForm;
