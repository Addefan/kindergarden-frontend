import { Formik } from "formik";
import { Col, Container, Form, Row } from "react-bootstrap";
import { MyBtnModalClose } from "@/components/primary_diagnostics/styled.js";

const userInfoForm = ({ diagnosticInfo, submitFunc, isLoading, closeFunction }) => {
  const initialValue = {
    full_name: diagnosticInfo?.full_name,
    phone_number: diagnosticInfo?.phone_number,
    email: diagnosticInfo?.email,
    child_age: diagnosticInfo?.child_age,
    reason: diagnosticInfo?.reason,
  };
  return (
    <Container>
      <Formik
        onSubmit={(values) => {
          submitFunc(values);
        }}
        initialValues={initialValue}
      >
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col>
                <Form.Group className="mb-3">
                  <Form.Label>Фамилия, Имя, Отчество</Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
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
                <Form.Group className="mb-3">
                  <Form.Label>Контактный телефон</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Введите номер"
                    name="phone_number"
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
                    placeholder="Введите почту"
                    name="email"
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
                    placeholder="Введите возраст ребенка"
                    name="child_age"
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
                <Form.Group className="mb-3">
                  <Form.Label>Причина обращения</Form.Label>
                  <Form.Control
                    as="textarea"
                    placeholder="Введите причину обращения"
                    rows={2}
                    name="reason"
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
              <Col className="d-flex align-items-center justify-content-between">
                <MyBtnModalClose disabled={isLoading} onClick={closeFunction}>
                  Закрыть
                </MyBtnModalClose>
              </Col>
            </Row>
          </Form>
        )}
      </Formik>
    </Container>
  );
};

export default userInfoForm;
