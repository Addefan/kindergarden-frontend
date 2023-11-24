import React, {useState} from "react";
import {Button, Col, Container, Form, Row, Spinner} from "react-bootstrap";
import {Formik} from "formik";

import {useConsultationInfo} from "../../../../hooks/state/consultations";
import Loader from "./pageComponents/Loader";


const EditConsultations = ({calendarEvent: calendarEvent}) => {
    const [isLoading, setIsLoading] = useState(true)
    const {data: consultation} = useConsultationInfo({consultationId: calendarEvent.id, setIsLoading})

    function sendData(e) {
        e.preventDefault()
    }

    const initialValue = {
        full_name: consultation?.full_name,
        phone_number: consultation?.phone_number,
        email: consultation?.email,
        child_age: consultation?.child_age,
        reason: consultation?.reason,
        // start_time: calendarEventId?.start_time,
        // end_time: calendarEventId?.end_time,
        // comments: calendarEventId?.comments,
    }
    return (
        <div>
            {
                (isLoading) ? <Loader/> :
                    <Container>
                        <Formik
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
                                                              rows={5}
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
                                    <Row className="mt-3">
                                        <Col>
                                            <p className="small">Нажимая кнопку отправить, вы соглашаетесь с
                                                <a href={""}> условиями на обработку персональных данных</a></p>
                                        </Col>
                                        <Col className="d-flex align-items-center justify-content-end">
                                            {isLoading ?
                                                <Button type="button" className={`${isLoading ? "mybtn" : "mybtn-active"} w-75 float-end`} disabled>
                                                    <Spinner
                                                        as="span"
                                                        animation="grow"
                                                        size="sm"
                                                        role="status"
                                                        aria-hidden="true"
                                                    />
                                                    Загрузка...
                                                </Button> :
                                                <Button disabled={isLoading} className={`${isLoading ? "mybtn" : "mybtn-active"} w-75 float-end`}>
                                                    Отправить
                                                </Button>
                                            }
                                        </Col>
                                    </Row>
                                </Form>
                            )}
                        </Formik>
                    </Container>
            }
        </div>
    )
}
export default EditConsultations