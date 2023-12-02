import * as Yup from "yup";
import {Formik} from "formik";
import React from "react";
import {Form, Spinner} from "react-bootstrap";
import Alert from "react-bootstrap/Alert";
import {StyledButton} from "../../homework/components/TaskForm/styled";

const validationSchema = Yup.object().shape({
  title: Yup.string()
    .required("Это обязательное поле"),
  description: Yup.string()
    .required("Это обязательное поле"),
  start_date: Yup.string()
    .required("Это обязательное поле"),
});


const LessonForm = ({ submit, lesson, groups, childrenList, educationalAreas, isLessonLoading, errors: backendErrors }) => {
    const initialValue = !lesson ? {
      title: "",
      educational_area: 0,
      description: "",
      is_individual: false,
      start_date: "",
      start_time: "09:00",
      finish_time: "09:15",
      group: 0,
      child: null,
    } : {
      title: lesson.title,
      educational_area: lesson?.educational_area?.id,
      description: lesson.description,
      is_individual: lesson.is_individual,
      start_date: lesson.start_date,
      start_time: lesson.start_time,
      finish_time: lesson.finish_time,
      group: lesson?.group?.id,
      child: lesson?.child?.id,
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
              {backendErrors.non_field_errors && backendErrors.non_field_errors.map((error) => (
                <Alert variant="danger">{error}</Alert>
              ))}
              <Form.Group className="mb-3">
                <Form.Label> Название </Form.Label>
                <Form.Control
                  type='text'
                  name='title'
                  defaultValue={initialValue.title}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.title}
                  placeholder="Введите название"
                  className={touched.title && errors.title ? "error" : null}
                  isInvalid={touched.title && !!errors.title}
                />
                {touched.title && errors.title ? (
                  <Form.Control.Feedback type="invalid">{errors.title}</Form.Control.Feedback>
                ): null}
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label> Образовательная область </Form.Label>
                <Form.Select
                  name='educational_area'
                  defaultValue={initialValue.educational_area}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.educational_area}
                  className={touched.educational_area && errors.educational_area ? 'error' : null}
                >
                  {educationalAreas.map((area) => (
                    <option value={area.id}> {area.title} </option>
                  ))}
                </Form.Select>
                {touched.educational_area && errors.educational_area ? (
                  <div className="error-message">{errors.educational_area}</div>
                ): null}
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Описание</Form.Label>
                <Form.Control
                  as="textarea"
                  name='description'
                  defaultValue={initialValue.description}
                  placeholder='Введите описание'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.description}
                  className={touched.description && errors.description ? 'error' : null}
                  isInvalid={touched.description && !!errors.description}
                />
                {touched.description && errors.description ? (
                  <Form.Control.Feedback type="invalid">{errors.description}</Form.Control.Feedback>
                ): null}
              </Form.Group>
                <div className="form-check mb-2 mt-2">
                  <Form.Group style={{ display: "flex" }} className="mb-3">
                    <Form.Check
                      type="checkbox"
                      name='is_individual'
                      defaultChecked={initialValue.is_individual}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.is_individual}
                    />
                    <Form.Label>Индивидуальное занятие</Form.Label>
                  </Form.Group>
                </div>
                {values.is_individual ? (
                    <Form.Group className="mb-3" controlId="formBasicPassword">
                          <Form.Label>Выберите ребенка</Form.Label>
                          <Form.Select
                            name='child'
                            defaultValue={+initialValue.child}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={+values.child}
                            className={touched.child && errors.child ? 'error' : null}
                          >
                            <option value={0}>Не выбрано</option>
                                {childrenList.map((child) => (
                                  <option value={+child.id}>
                                      {child.first_name} {child.last_name}
                                  </option>
                                ))}
                          </Form.Select>
                          {touched.child && errors.child ? (
                            <div className='error-message'>{errors.child}</div>
                          ): null}
                        </Form.Group>
                ) : (
                   <Form.Group className="mb-3" controlId="formBasicPassword">
                      <Form.Label>Выберите группу</Form.Label>
                      <Form.Select
                        name='group'
                        defaultValue={+initialValue.group}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={+values.group}
                        className={touched.group && errors.group ? 'error' : null}
                      >
                        <option value={0}>Не выбрано</option>
                            {groups.map((group) => (
                              <option value={+group.id}>{group.name}</option>
                            ))}
                      </Form.Select>
                      {touched.group && errors.group ? (
                        <div className='error-message'>{errors.group}</div>
                      ): null}
                    </Form.Group>     
                )}
                <Form.Group className="mb-3">
                  <Form.Label>Дата занятия</Form.Label>
                  <Form.Control
                    type='date'
                    name='start_date'
                    defaultValue={initialValue.start_date}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.start_date}
                    placeholder="Введите дату занятия"
                    className={touched.start_date && errors.start_date ? "error" : null}
                    isInvalid={touched.start_date && !!errors.start_date}
                  />
                  {touched.start_date && errors.start_date ? (
                    <Form.Control.Feedback type="invalid">{errors.start_date}</Form.Control.Feedback>
                  ): null}
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicPassword">
                  <Form.Label>Время начала занятия в формате ЧЧ:ММ (например 09:00)</Form.Label>
                  <Form.Control
                      type='text'
                      name='start_time'
                      defaultValue={initialValue.start_time}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.start_time}
                      className={touched.start_time && errors.start_time ? 'error' : null}
                      placeholder="Введите время начала занятия"
                />
                  {touched.start_time && errors.start_time ? (
                    <div className='error-message'>{errors.start_time}</div>
                  ): null}
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicPassword">
                  <Form.Label>Время окончания занятия в формате ЧЧ:ММ (например 10:05)</Form.Label>
                  <Form.Control
                        type="text"
                        name='finish_time'
                        defaultValue={initialValue.finish_time}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.finish_time}
                        className={touched.finish_time && errors.finish_time ? 'error' : null}
                        placeholder="Введите время начала занятия"
                  />
                  {touched.finish_time && errors.finish_time ? (
                    <div className='error-message'>{errors.finish_time}</div>
                  ): null}
                </Form.Group>
              <StyledButton variant="primary" type="submit" disabled={isLessonLoading}>
                {isLessonLoading && <Spinner
                  as="span"
                  animation="border"
                  size="sm"
                  role="status"
                  aria-hidden="true"
                  className="me-2"
                />}
                <span>Сохранить</span>
              </StyledButton>
            </Form>
          )}
        </Formik>
        )

}

export default LessonForm;