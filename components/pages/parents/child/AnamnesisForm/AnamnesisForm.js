import React, { useState } from "react";
import * as Yup from 'yup';
import { Form } from "react-bootstrap";
import { Formik } from "formik";
import { StyledButton } from "components/pages/homework/components/TaskForm/styled";
import Loader from 'components/shared/atoms/Loader';
import { useUpdateAnamnesis } from "hooks/action/child";
import useNotifier from 'hooks/notifier';

const validationSchema = Yup.object().shape({
  "text": Yup.string()
    .required("Это обязательное поле"),
});

const initialValue = (anamnesis) => ({
  "text": anamnesis.text,
});

const AnamnesisForm = ({ child, anamnesis }) => {
  const [updateAnamnesis] = useUpdateAnamnesis({ id: child.id });
  const { setSuccessUpdated } = useNotifier();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (values) => {
    setIsSubmitting(true);
    await updateAnamnesis(values).then(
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
      initialValues={initialValue(anamnesis)}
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
            <Form.Label>Сведения об истории болезни</Form.Label>
            <Form.Control
              as="textarea"
              type="text"
              name="text"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.text}
              className={touched.text && errors.text ? 'error' : null}
            />
            {touched.text && errors.text ? (
              <div className='error-message'>{errors.text}</div>
            ): null}
          </Form.Group>
          <StyledButton variant="primary" type="submit">
            Сохранить
          </StyledButton>
        </Form>
      )}
    </Formik>
  );
}

export default AnamnesisForm;