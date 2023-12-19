import React from "react";
import Form from "react-bootstrap/Form";

export const FormSelect = ({ children, handleChangeValue, defaultValue, labelId }) => (
    <>
      {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
      <label className="input-group-text btn-group-header" htmlFor={labelId}>
        Группа
      </label>
      <Form.Select className="form-select" id={labelId} defaultValue={defaultValue} onChange={handleChangeValue}>
        {children}
      </Form.Select>
    </>
  );
