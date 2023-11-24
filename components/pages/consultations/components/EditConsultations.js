import React, {useState} from "react";
import {Button, Col, Container, Form, Row, Spinner} from "react-bootstrap";
import {Formik} from "formik";

import {useConsultationInfo} from "../../../../hooks/state/consultations";
import Loader from "./pageComponents/Loader";
import {CheckBox} from "../styled";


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
        start_time: consultation?.start_time,
        end_time: consultation?.end_time,
        diagnosis_aut_spec_dis: consultation?.diagnosis === 'aut_spec_dis',
        diagnosis_other: consultation?.diagnosis === 'other',
        comment: consultation?.comment,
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
                                                                onChange={handleChange}
                                                                onBlur={handleBlur}
                                                                className={touched.diagnosis_other && errors.diagnosis_other ? "error" : null}
                                                                isInvalid={touched.diagnosis_other && !!errors.diagnosis_other}
                                                    />
                                                </CheckBox>
                                            </Form.Group>
                                        </Col>
                                    </Row>
                                    <Row className="mt-3">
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
                                                              required
                                                              value={values.comment}
                                                />
                                            </Form.Group>
                                        </Col>
                                    </Row>
                                    <Row className="mt-3">
                                        <Col className="d-flex align-items-center justify-content-between">
                                            <Button variant="secondary" disabled={isLoading}>
                                                Отменить
                                            </Button>
                                            <Button disabled={isLoading}>
                                                Сохранить
                                            </Button>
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