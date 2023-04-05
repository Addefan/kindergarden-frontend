import * as Yup from "yup";
import {Formik} from "formik";
import React, {useState} from "react";
import {Form} from "react-bootstrap";
import {StyledButton} from "../../homework/components/TaskForm/styled";

const validationSchema = Yup.object().shape({
  title: Yup.string()
    .required("Это обязательное поле"),
  description: Yup.string()
    .required("Это обязательное поле"),
});


const LessonForm = ({ submit, lesson, specialistId, groups }) => {
    const time = ["07:00", "07:30", "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00",
        "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00"]

    const initialValue = !lesson ? {
      title: "",
      description: "",
      specialist: specialistId,
      is_individual: false,
      start_date: "",
      start_time: "07:00",
      finish_time: "08:00",
      group: null,
      child: null,
    } : {
      title: lesson.title,
      description: lesson.description,
      specialist: specialistId,
      is_individual: lesson.is_individual,
      start_date: lesson.start_date,
      start_time: lesson.start_time,
      finish_time: lesson.finish_time,
      group: lesson.group,
      child: lesson.child,
    }

    const [selectedGroup, setSelectedGroup] = useState(null);
    const [childrenList, setChildrenList] = useState(null);

    const handleChangeGroup = (event) => {
        if (event.target.value){
          const id = +event.target.value
          if (id === 0) {
              setSelectedGroup(null);
          }
          else {
              const newGroup = groups.find((group) => group.id === id);

              const { child_set } = newGroup;
              setChildrenList(child_set);

              setSelectedGroup(newGroup);
          }

        } else {
          setSelectedGroup(null);
        }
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
                    <>
                    <Form.Group className="mb-3">
                      <Form.Label>Выберите группу</Form.Label>
                      <Form.Select
                        name='group_for_child'
                        defaultValue={0}
                        onChange={handleChangeGroup}
                        onBlur={handleBlur}
                      >
                        <option value={0}>Не выбрано</option>
                            {groups.map((group) => (
                              <option value={group.id}>{group.name}</option>
                            ))}
                      </Form.Select>
                    </Form.Group>
                    { selectedGroup && <Form.Group className="mb-3" controlId="formBasicPassword">
                          <Form.Label>Выберите ребенка</Form.Label>
                          <Form.Select
                            name='child'
                            defaultValue={initialValue.child}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.child}
                            className={touched.child && errors.child ? 'error' : null}
                          >
                            <option value={0}>Не выбрано</option>
                                {childrenList.map((child) => (
                                  <option value={child.id}>{child.first_name} {child.last_name}</option>
                                ))}
                          </Form.Select>
                          {touched.child && errors.child ? (
                            <div className='error-message'>{errors.child}</div>
                          ): null}
                        </Form.Group>
                    }
                    </>
                ) : (
                   <Form.Group className="mb-3" controlId="formBasicPassword">
                      <Form.Label>Выберите группу</Form.Label>
                      <Form.Select
                        name='group'
                        defaultValue={initialValue.group}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.group}
                        className={touched.group && errors.group ? 'error' : null}
                      >
                        <option value={0}>Не выбрано</option>
                            {groups.map((group) => (
                              <option value={group.id}>{group.name}</option>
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
                  />
                  {touched.start_date && errors.start_date ? (
                    <div className="error-message">{errors.start_date}</div>
                  ): null}
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicPassword">
                  <Form.Label>Выберите время начала занятия</Form.Label>
                  <Form.Select
                    name='start_time'
                    defaultValue={initialValue.start_time}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.start_time}
                    className={touched.start_time && errors.start_time ? 'error' : null}
                  >
                    <option value={0}>Не выбрано</option>
                        {time.map((t) => (
                          <option value={t}>{t}</option>
                        ))}
                  </Form.Select>
                  {touched.start_time && errors.start_time ? (
                    <div className='error-message'>{errors.start_time}</div>
                  ): null}
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicPassword">
                  <Form.Label>Выберите время окончания занятия</Form.Label>
                  <Form.Select
                    name='finish_time'
                    defaultValue={initialValue.finish_time}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.finish_time}
                    className={touched.finish_time && errors.finish_time ? 'error' : null}
                  >
                    <option value={0}>Не выбрано</option>
                        {time.map((t) => (
                          <option value={t}>{t}</option>
                        ))}
                  </Form.Select>
                  {touched.finish_time && errors.finish_time ? (
                    <div className='error-message'>{errors.finish_time}</div>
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

export default LessonForm;