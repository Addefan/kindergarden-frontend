import * as Yup from "yup";
import {Formik} from "formik";
import {Form} from "react-bootstrap";
import React from "react";
import { useCreateOOD } from "hooks/action/lessons";

const validationSchema = Yup.object().shape({
  purpose: Yup.string()
    .required("Это обязательное поле"),
  title: Yup.string()
    .required("Это обязательное поле"),
  theme: Yup.string()
    .required("Это обязательное поле"),
  literature: Yup.string()
    .required("Это обязательное поле"),
});

const initialValue = () => ({
  purpose: '',
  title: '',
  theme: '',
  literature: '',
});

const OODForm = ({ lessonId }) => {
    const [createEducationalArea] = useCreateOOD({ lessonId });

    return (
        <>
          <b style={{ marginTop: "1rem", display: "block" }} className="mt-8">Добавить образовательную область</b>
          <Formik
            validationSchema={validationSchema}
            onSubmit={createEducationalArea}
            initialValues={initialValue()}
          >
            {({values,
                errors ,
                touched,
                handleChange,
                handleBlur,
                handleSubmit }) => (
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Цель организованной образовательной деятельности (ООД)</Form.Label>
                  <Form.Control
                    type='text'
                    name='purpose'
                    placeholder='Введите цель ООД...'
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.purpose}
                    className={touched.purpose && errors.purpose ? 'error' : null}
                  />
                  {touched.purpose && errors.purpose ? (
                    <div className='error-message' style={{ color: "red"}}>{errors.purpose}</div>
                  ): null}
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Название организованной образовательной деятельности (ООД)</Form.Label>
                  <Form.Control
                    type='text'
                    name='title'
                    placeholder='Введите название ООД...'
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.title}
                    className={touched.title && errors.title ? 'error' : null}
                  />
                  {touched.title && errors.title ? (
                    <div className='error-message' style={{ color: "red"}}>{errors.title}</div>
                  ): null}
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Тема организованной образовательной деятельности (ООД)</Form.Label>
                  <Form.Control
                    type='text'
                    name='theme'
                    placeholder='Введите тему ООД...'
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.theme}
                    className={touched.theme && errors.theme ? 'error' : null}
                  />
                  {touched.theme && errors.theme ? (
                    <div className='error-message' style={{ color: "red"}}>{errors.theme}</div>
                  ): null}
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Используемая литература (автор, название, № ООД, страница)</Form.Label>
                  <Form.Control
                    as="textarea"
                    name='literature'
                    placeholder='Введите используемую литературу...'
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.literature}
                    className={touched.literature && errors.literature ? 'error' : null}
                  />
                  {touched.literature && errors.literature ? (
                    <div className='error-message' style={{ color: "red"}}>{errors.literature}</div>
                  ): null}
                </Form.Group>
                {/* eslint-disable-next-line react/button-has-type */}
                <button className="btn btn-primary">Добавить</button>
              </Form>
            )}
          </Formik>
        </>
    )
}

export default OODForm;