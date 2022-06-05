import React, { useState } from "react";
import * as Yup from 'yup';
import { Form } from "react-bootstrap";
import { Formik } from "formik";
import { StyledButton, UploadTitle } from "components/pages/homework/components/TaskForm/styled";
import Loader from 'components/shared/atoms/Loader';
import { useUpdateAnamnesis, useUpdateAnamnesisScan} from "hooks/action/child";
import useNotifier from 'hooks/notifier';

const validationSchema = Yup.object().shape({
  "text": Yup.string()
    .required("Это обязательное поле"),
});

const initialValue = (anamnesis) => ({
  "text": anamnesis.text,
});

const childInitialValue = (child) => ({
  "medcomission_scan": child.medcomission_scan,
});

const getFileName = (file) => file.split('/').at(-1);

const AnamnesisForm = ({ child, anamnesis }) => {
  const [updateAnamnesis] = useUpdateAnamnesis({ id: child.id });
  const [updateScan] = useUpdateAnamnesisScan({ id: child.id });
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
    <>
    <Formik
        onSubmit={updateScan}
        initialValues={childInitialValue(child)}
      >
        {({
            setFieldValue,
            handleBlur,
            handleSubmit }) => (
              <Form onSubmit={handleSubmit}>
              {child.medcomission_scan && (
                <>
                  <UploadTitle>
                    Загруженный файл
                  </UploadTitle>
                  <ul>
                    <>
                      <a target="_blank" rel="noreferrer" href={child.medcomission_scan} className="btn btn-sm btn-outline-secondary">{getFileName(child.medcomission_scan)}</a>
                    </>
                  </ul>
                </>
              )}
  
  
              <UploadTitle>
                Загрузите скан
              </UploadTitle>
              <Form.Control
                name='medcomission_scan'
                type="file"
                onChange={(event) => setFieldValue('medcomission_scan', event.target.files[0])}
                onBlur={handleBlur}
              />
              <StyledButton style={{ marginBottom: '50px' }} variant="primary" type="submit">
                Сохранить
              </StyledButton>
            </Form> 
        )}
      </Formik>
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
    </>
  );
}

export default AnamnesisForm;