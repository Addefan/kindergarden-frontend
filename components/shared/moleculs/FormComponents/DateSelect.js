import React from "react";
import { Form } from "react-bootstrap";
import InputGroup from "react-bootstrap/InputGroup";

export const DateSelect = ({ initialValue, handleChangeDate, title }) => (
  <InputGroup>
    <InputGroup.Text>{title}</InputGroup.Text>
    <Form.Control value={initialValue} type="date" name="date" onChange={handleChangeDate} />
  </InputGroup>
);
