import {Formik} from "formik";
import {Button, Col, Container, Form, Row} from "react-bootstrap";
import {CheckBox} from "../../styled";
import React from "react";

const EditForm = ({initialValue, submitFunc, isLoading}) => {

    return(
        <Container>
            <Formik
                onSubmit={(values) => {
                    submitFunc(values)
                }}
                initialValues={initialValue}
            >
                {({
                      values,
                      errors,
                      touched,
                      handleChange,
                      handleBlur,
                      handleSubmit
                  }) => (
                    <Form onSubmit={handleSubmit}>
                        <Row>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Дата мероприятия</Form.Label>
                                    <Form.Control
                                        type='date'
                                        name='event_date'
                                        disabled
                                        defaultValue={initialValue.event_date}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        value={values.event_date}
                                        placeholder="Введите дату занятия"
                                        className={touched.start_date && errors.start_date ? "error" : null}
                                        isInvalid={touched.start_date && !!errors.start_date}
                                    />
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3" controlId="formBasicPassword">
                                    <Form.Label>Начало</Form.Label>
                                    <Form.Control
                                        type='time'
                                        name='start_time'
                                        disabled
                                        defaultValue={(initialValue.start_time)}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        value={(values.start_time)}
                                        className={touched.start_time && errors.start_time ? 'error' : null}
                                        placeholder="Введите время начала мероприятия"
                                    />
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3" controlId="formBasicPassword">
                                    <Form.Label>Конец</Form.Label>
                                    <Form.Control
                                        type="time"
                                        name='end_time'
                                        disabled
                                        defaultValue={initialValue.end_time}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        value={values.end_time}
                                        className={touched.end_time && errors.end_time ? 'error' : null}
                                        placeholder="Введите время окончания мероприятия"
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col>
                                <Form.Group className="mb-3">

                                    <Form.Label>Фамилия, Имя, Отчество</Form.Label>
                                    <Form.Control
                                        type='text'
                                        name='title'
                                        disabled
                                        defaultValue={initialValue.full_name}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className={touched.full_name && errors.full_name ? "error" : null}
                                        isInvalid={touched.full_name && !!errors.full_name}
                                        placeholder="Введите ФИО"
                                        autoFocus
                                        required
                                        value={values.full_name}
                                    />
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group
                                    className="mb-3"
                                >
                                    <Form.Label>Контактный телефон</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Введине номер"
                                        name='phone_number'
                                        disabled
                                        defaultValue={initialValue.phone_number}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className={touched.phone_number && errors.phone_number ? "error" : null}
                                        isInvalid={touched.phone_number && !!errors.phone_number}
                                        required
                                        value={values.phone_number}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col>
                                <Form.Group>
                                    <Form.Label>Электронная почта</Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder="Введине почту"
                                        name='email'
                                        disabled
                                        defaultValue={initialValue.email}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className={touched.email && errors.email ? "error" : null}
                                        isInvalid={touched.email && !!errors.email}
                                        required
                                        value={values.email}
                                    />
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group>
                                    <Form.Label>Возраст ребенка</Form.Label>
                                    <Form.Control
                                        type="number"
                                        placeholder="Введине возраст ребенка"
                                        name='child_age'
                                        disabled
                                        defaultValue={initialValue.child_age}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className={touched.child_age && errors.child_age ? "error" : null}
                                        isInvalid={touched.child_age && !!errors.child_age}
                                        required
                                        value={values.child_age}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row className="mt-3">
                            <Col>
                                <Form.Group
                                    className="mb-3"
                                >
                                    <Form.Label>Причина обращения</Form.Label>
                                    <Form.Control as="textarea"
                                                  placeholder="Введите причину обращения"
                                                  rows={2}
                                                  name='reason'
                                                  disabled
                                                  defaultValue={initialValue.reason}
                                                  onChange={handleChange}
                                                  onBlur={handleBlur}
                                                  className={touched.reason && errors.reason ? "error" : null}
                                                  isInvalid={touched.reason && !!errors.reason}
                                                  required
                                                  value={values.reason}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row className="mt-1">
                            <Col>
                                <Form.Group
                                >
                                    <CheckBox>
                                        <Form.Check type="checkbox"
                                                    name='diagnosis_aut_spec_dis'
                                                    label="Поставлен диагноз РАС"
                                                    disabled={values.diagnosis_other}
                                                    checked={values.diagnosis_aut_spec_dis}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    className={touched.diagnosis_aut_spec_dis && errors.diagnosis_aut_spec_dis ? "error" : null}
                                                    isInvalid={touched.diagnosis_aut_spec_dis && !!errors.diagnosis_aut_spec_dis}
                                        />
                                    </CheckBox>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group
                                >
                                    <CheckBox>
                                        <Form.Check type="checkbox"
                                                    name='diagnosis_other'
                                                    label="Поставлен другой диагноз"
                                                    disabled={values.diagnosis_aut_spec_dis}
                                                    checked={values.diagnosis_other}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    className={touched.diagnosis_other && errors.diagnosis_other ? "error" : null}
                                                    isInvalid={touched.diagnosis_other && !!errors.diagnosis_other}
                                        />
                                    </CheckBox>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row className="mt-2">
                            <Col>
                                <Form.Group
                                    className="mb-2"
                                >
                                    <Form.Label>Комментарии</Form.Label>
                                    <Form.Control as="textarea"
                                                  placeholder="Введите комментарии по мероприятию"
                                                  rows={2}
                                                  name='comment'
                                                  defaultValue={initialValue.comment}
                                                  onChange={handleChange}
                                                  onBlur={handleBlur}
                                                  className={touched.comment && errors.comment ? "error" : null}
                                                  isInvalid={touched.comment && !!errors.comment}
                                                  value={values.comment}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row className="mt-1">
                            <Col className="d-flex align-items-center justify-content-between">
                                <Button variant="secondary" disabled={isLoading}>
                                    Отменить
                                </Button>
                                <Button type="submit" disabled={isLoading}>
                                    Сохранить
                                </Button>
                            </Col>
                        </Row>
                    </Form>
                )}
            </Formik>
        </Container>
    )
}
export default EditForm