import React from 'react';
import _ from 'lodash';
import { Form } from "react-bootstrap";
import { Formik } from "formik";
import { useUpdateChild } from "hooks/action/child";
import { StyledButton, UploadTitle } from "./styled";

const initialValue = (child) => ({
  pmpk: child?.pmpk || []
});

const ScanForm = ({ child }) => {
  const [updateChild] = useUpdateChild({ id: child.id });

  const onRemoveClick = (e, setFieldValue, values, file ) => {
    e.preventDefault();
    setFieldValue("pmpk", _.without(values.taskfile_set, file));
  };

  const getFileName = (file) => file.split('/').at(-1)

  return (
    <Formik
      onSubmit={updateChild}
      initialValues={initialValue(child)}
    >
      {({
        values,
        handleBlur,
        setFieldValue,
        handleSubmit }) => {
          console.log(values);
          return (
          <Form onSubmit={handleSubmit}>
            {values?.pmpk && (
              <>
                <UploadTitle>
                  Загруженные файлы
                </UploadTitle>
                <ul>
                  {values?.pmpk.map((file) => (
                    <>
                      <li>{getFileName(file.file)} <button onClick={e => onRemoveClick(e, setFieldValue, values, file)} type="submit" className="btn btn-outline-danger btn-sm">удалить</button></li>
                    </>
                  )) }
                </ul>
              </>
            )}


            <UploadTitle>
              Загрузите результаты психолого-медико-педагогической комиссии
            </UploadTitle>
            <Form.Control
              multiple
              name='pmpk'
              type="file"
              onChange={(event) => setFieldValue("pmpk", event.target.files)}
              onBlur={handleBlur}
            />
            <StyledButton variant="primary" type="submit">
              Сохранить
            </StyledButton>
          </Form>
          
      )}}
    </Formik>
  );
};

ScanForm.displayName = 'ScanForm';

export default ScanForm;