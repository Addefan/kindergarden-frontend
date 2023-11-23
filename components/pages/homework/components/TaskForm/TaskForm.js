import React from 'react';
import * as Yup from 'yup';
import _ from 'lodash';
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
  taskfile_set: task?.taskfile_set || []
});


const TaskForm = ({ submit, task }) => {

  const onRemoveClick = (e, setFieldValue, values, file ) => {
    e.preventDefault();
    setFieldValue("taskfile_set", _.without(values.taskfile_set, file));
  };

  const getFileName = (file) => file.split('/').at(-1)

  return (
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
          setFieldValue,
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
          {values?.taskfile_set && (
            <>
              <UploadTitle>
                Загруженные файлы
              </UploadTitle>
              <ul>
                {values?.taskfile_set.map((file) => (
                  <li>
                    {getFileName(file.file)} 
                    <button onClick={e => onRemoveClick(e, setFieldValue, values, file)} type="submit" className="btn btn-outline-danger btn-sm">
                      удалить
                    </button>
                  </li>
                )) }
              </ul>
            </>
          )}


          <UploadTitle>
            Загрузить файлы
          </UploadTitle>
          <Form.Control
            multiple
            name='files'
            type="file"
            onChange={(event) => setFieldValue("files", event.target.files)}
            onBlur={handleBlur}
          />
          <StyledButton variant="primary" type="submit">
            Сохранить
          </StyledButton>
        </Form>
      )}
    </Formik>
  )
}

export default TaskForm;