import React from "react";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";

export const FormSelect = ({ children, handleChangeValue, defaultValue, labelId }) => (
  <InputGroup>
    <InputGroup.Text>Группа</InputGroup.Text>
    <Form.Select id={labelId} defaultValue={defaultValue} onChange={handleChangeValue}>
      {children}
    </Form.Select>
  </InputGroup>
);
