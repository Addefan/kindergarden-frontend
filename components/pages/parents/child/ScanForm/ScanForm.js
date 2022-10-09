import React from 'react';
import { Form } from "react-bootstrap";
import { Formik } from "formik";
import { useUpdatePmpk } from 'hooks/action/child';
import { StyledButton, UploadTitle } from "./styled";

const initialValue = (child) => ({
  "pmpk": child.pmpk,
});

const ScanForm = ({ child }) => {
  const [updatePmpk] = useUpdatePmpk({ id: child.id });

  const getFileName = (file) => file.split('/').at(-1)

  return (
    <Formik
      onSubmit={updatePmpk}
      initialValues={initialValue(child)}
    >
      {({
        handleBlur,
        setFieldValue,
        handleSubmit }) => (
          <Form onSubmit={handleSubmit}>
            {child.pmpk && (
              <>
                <UploadTitle>
                  Загруженный файл
                </UploadTitle>
                <ul>
                    <>
                      <a target="_blank" rel="noreferrer" href={child.pmpk} className="btn btn-sm btn-outline-secondary">{getFileName(child.pmpk)}</a>
                      {/* <li>{getFileName(child.pmpk)} </li> */}
                    </>
             
                </ul>
              </>
            )}


            <UploadTitle>
              Загрузите результаты психолого-медико-педагогической комиссии
            </UploadTitle>
            <Form.Control
              name='pmpk'
              type="file"
              onChange={(event) => setFieldValue('pmpk', event.target.files[0])}
              onBlur={handleBlur}
            />
            <StyledButton variant="primary" type="submit">
              Сохранить
            </StyledButton>
          </Form>   
      )}
    </Formik>
  );
};

ScanForm.displayName = 'ScanForm';

export default ScanForm;