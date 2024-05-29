import { useContext, useState } from "react";
import { Formik } from "formik";
import { Form } from "react-bootstrap";
import { StyledButton, UploadTitle } from "@/components/child_profile/certificate_form/styled.js";
import * as Yup from "yup";
import Loader from "@/components/UI/loader/Loader.jsx";
import { NotifierContext } from "@/contexts/NotifierContext.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { updateCertificateApi, updateCertificateScanApi } from "@/api/action/child.js";

const validationSchema = Yup.object().shape({
  series: Yup.string().required("Это обязательное поле"),
  number: Yup.string().required("Это обязательное поле"),
  received_at: Yup.string().required("Это обязательное поле"),
  emitter: Yup.string().required("Это обязательное поле"),
});

const initialValue = (certificate) => ({
  series: certificate.series,
  number: certificate.number,
  received_at: certificate.received_at,
  emitter: certificate.emitter,
});

const childInitialValue = (child) => ({
  birth_certificate_scan: child.birth_certificate_scan,
});

const CertificateForm = ({ child, certificate }) => {
  const [updateCertificate] = useLoaderAndErrors(updateCertificateApi);
  const [updateScan] = useLoaderAndErrors(updateCertificateScanApi);

  const { setSuccessUpdated } = useContext(NotifierContext);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (values) => {
    setIsSubmitting(true);
    await updateCertificate({ id: child.id, values }).then(
      setTimeout(async () => {
        setIsSubmitting(false);
        setSuccessUpdated("Данные успешно именены.");
      }, 500)
    );
  };

  const getFileName = (file) => file.split("/").at(-1);

  return (
    <>
      <Formik onSubmit={(values) => updateScan({ id: child.id, values })} initialValues={childInitialValue(child)}>
        {({ setFieldValue, handleBlur, handleSubmit }) => (
          <Form onSubmit={handleSubmit}>
            {child.birth_certificate_scan && (
              <>
                <UploadTitle>Загруженный файл</UploadTitle>
                <ul>
                  <>
                    <a
                      target="_blank"
                      rel="noreferrer"
                      href={child.birth_certificate_scan}
                      className="btn btn-sm btn-outline-secondary"
                    >
                      {getFileName(child.birth_certificate_scan)}
                    </a>
                  </>
                </ul>
              </>
            )}

            <UploadTitle>Загрузите скан свидетелства о рождении</UploadTitle>
            <Form.Control
              name="birth_certificate_scan"
              type="file"
              onChange={(event) => setFieldValue("birth_certificate_scan", event.target.files[0])}
              onBlur={handleBlur}
            />
            <StyledButton style={{ marginBottom: "50px" }} variant="primary" type="submit">
              Сохранить
            </StyledButton>
          </Form>
        )}
      </Formik>
      <Formik validationSchema={validationSchema} onSubmit={onSubmit} initialValues={initialValue(certificate)}>
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
          <Form onSubmit={handleSubmit}>
            {isSubmitting && <Loader />}
            <Form.Group className="mb-3">
              <Form.Label>Серия</Form.Label>
              <Form.Control
                type="text"
                name="series"
                maxLength={30}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.series}
                className={touched.certificate && errors.certificate ? "error" : null}
              />
              {touched.certificate && errors.certificate ? (
                <div className="error-message">{errors.certificate}</div>
              ) : null}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Номер</Form.Label>
              <Form.Control
                type="text"
                name="number"
                maxLength={30}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.number}
                className={touched.number && errors.number ? "error" : null}
              />
              {touched.number && errors.number ? <div className="error-message">{errors.number}</div> : null}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Дата получения</Form.Label>
              <Form.Control
                type="date"
                name="received_at"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.received_at}
                className={touched.received_at && errors.received_at ? "error" : null}
              />
              {touched.received_at && errors.received_at ? (
                <div className="error-message">{errors.received_at}</div>
              ) : null}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Выдан</Form.Label>
              <Form.Control
                type="text"
                name="emitter"
                maxLength={30}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.emitter}
                className={touched.emitter && errors.emitter ? "error" : null}
              />
              {touched.emitter && errors.emitter ? <div className="error-message">{errors.emitter}</div> : null}
            </Form.Group>

            <StyledButton variant="primary" type="submit">
              Сохранить
            </StyledButton>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default CertificateForm;
