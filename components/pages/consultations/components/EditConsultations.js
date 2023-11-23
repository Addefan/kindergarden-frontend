import React, {useState} from "react";
import {Col, Container, Form, Row, Spinner} from "react-bootstrap";
import MyButton from "./UI/button/MyButton";
import {useDispatch, useSelector} from "react-redux";
import {addConsultationInfo} from "../store/consultationSlice";
import {Formik} from "formik";

const FormCreateConsultation = ({calendarEvent}) => {
    const isLoading = useSelector(state => state.consultationInfo.loading)
    function sendData(e) {
        e.preventDefault()
    }

    const initialValue = {
        full_name: calendarEvent?.full_name,
        phone_number: calendarEvent?.phone_number,
        email: calendarEvent?.email,
        child_age: calendarEvent?.child_age,
        reason: calendarEvent?.reason,
        start_time: calendarEvent?.start_time,
        end_time: calendarEvent?.end_time,
        comments: calendarEvent?.comments,
    }
    return (
        <div>
            <Container>
                <Formik
                    validationSchema={validationSchema}
                    onSubmit={sendData}
                    initialValues={initialValue}
                >
                    {({values,
                          errors ,
                          touched,
                          handleChange,
                          handleBlur,
                          handleSubmit }) => (
                <Form onSubmit={handleSubmit}>
                    <Row>
                        <Col>
                            <Form.Group className="mb-3">
                                <Form.Label>Фамилия, Имя, Отчество</Form.Label>
                                <Form.Control
                                    type='text'
                                    name='title'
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
                                              rows={5}
                                              name='reason'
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
                    <Row className="mt-3">
                        <Col>
                            <p className="small">Нажимая кнопку отправить, вы соглашаетесь с
                                <a href={""}> условиями на обработку персональных данных</a></p>
                        </Col>
                        <Col className="d-flex align-items-center justify-content-end">
                            {isLoading ?
                                <MyButton type="button" className={`${isLoading ? "mybtn" : "mybtn-active"} w-75 float-end`} disabled>
                                    <Spinner
                                        as="span"
                                        animation="grow"
                                        size="sm"
                                        role="status"
                                        aria-hidden="true"
                                    />
                                    Загрузка...
                                </MyButton> :
                                <MyButton disabled={isLoading} className={`${isLoading ? "mybtn" : "mybtn-active"} w-75 float-end`}>
                                    Отправить
                                </MyButton>
                            }
                        </Col>
                    </Row>
                </Form>
                    )}
                </Formik>
            </Container>
        </div>
    )
}
export default FormCreateConsultation