import React from 'react';
import _ from 'lodash';
import { Form } from "react-bootstrap";
import { Formik } from "formik";
import { useUpdateChild } from "hooks/action/child";
import { StyledButton, UploadTitle } from "./styled";

const initialValue = (child) => ({
  "first_name": child.first_name,
  "last_name":  child.last_name,
  "patronymic":  child.patronymic,
  "birthdate":  child.birthdate,
  "address_official":  child.address_official,
  "address_real":  child.address_real,
  "pmpk": child?.pmpk || []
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
                  {Object.values(values?.pmpk).map((file) => 
                   {
                     console.log(file, 'file');
                     return (
                    <>
                      <li>{getFileName(file.name)} <button onClick={e => onRemoveClick(e, setFieldValue, values, file)} type="submit" className="btn btn-outline-danger btn-sm">удалить</button></li>
                    </>
                  )
                     }
                  
                  ) }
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