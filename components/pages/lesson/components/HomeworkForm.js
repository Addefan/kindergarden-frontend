import * as Yup from "yup";
import {Formik} from "formik";
import React from "react";
import {Form} from "react-bootstrap";
import {StyledButton} from "../../homework/components/TaskForm/styled";

const validationSchema = Yup.object().shape({
  title: Yup.string()
    .required("Это обязательное поле"),
  description: Yup.string()
    .required("Это обязательное поле"),
});


const HomeworkForm = ({ submit, lessonId, homework }) => {

    const initialValue = !homework ? {
      title: "",
      description: "",
      lesson: lessonId,
    } : {
      title: homework.title,
      description: homework.description,
      lesson: lessonId,
    }

    return (
        <Formik
          validationSchema={validationSchema}
          onSubmit={submit}
          initialValues={initialValue}
        >
            {({values,
              errors ,
              touched,
              handleChange,
              handleBlur,
              handleSubmit }) => (
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label> Заголовок </Form.Label>
                <Form.Control
                  type='text'
                  name='title'
                  defaultValue={initialValue.title}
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
                <Form.Label>Содержание</Form.Label>
                <Form.Control
                  as="textarea"
                  name='description'
                  defaultValue={initialValue.description}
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

              <StyledButton variant="primary" type="submit">
                Сохранить
              </StyledButton>
            </Form>
          )}
        </Formik>
        )

}

export default HomeworkForm;