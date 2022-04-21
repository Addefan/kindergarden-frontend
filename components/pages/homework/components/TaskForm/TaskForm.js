import React from 'react';
import * as Yup from 'yup';
import { Formik } from 'formik';
import { Form } from 'react-bootstrap';
import { StyledButton, UploadTitle } from './styled';

const validationSchema = Yup.object().shape({
  description: Yup.string()
    .required("Это обязательное поле"),
  title: Yup.string()
    .required("Это обязательное поле")
});

const initialValue = (task) => ({
  title: task?.title || "",
  description: task?.description || "",
});


const TaskForm = ({ submit, task }) => (
    <Formik
      validationSchema={validationSchema}
      onSubmit={submit}
      initialValues={initialValue(task)}
    >
      {({values,
          errors ,
          touched,
          handleChange,
          handleBlur,
          handleSubmit }) => (
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label> Название </Form.Label>
          <Form.Control
            type='text'
            name='title'
            onChange={handleChange}
            onBlur={handleBlur}
            value={values.title}
            placeholder="Введите название"
            className={touched.title && errors.title ? "error" : null}
          />
          {touched.title && errors.title ? (
            <div className="error-message">{errors.title}</div>
          ): null}
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Описание</Form.Label>
          <Form.Control
            as="textarea"
            name='description'
            placeholder='Введите описание'
            onChange={handleChange}
            onBlur={handleBlur}
            value={values.description}
            className={touched.description && errors.description ? 'error' : null}
          />
          {touched.description && errors.description ? (
            <div className='error-message'>{errors.description}</div>
          ): null}
        </Form.Group>
        {/* <UploadTitle> */}
        {/*  Загруженные файлы */}
        {/* </UploadTitle> */}

        <UploadTitle>
          Загрузить файлы
        </UploadTitle>
        <input name="file" placeholder="Выберите файл" multiple className="form-control" type="file" id="formFile" />
        <StyledButton variant="primary" type="submit">
          Сохранить
        </StyledButton>
      </Form>
      )}
    </Formik>
  )

export default TaskForm;