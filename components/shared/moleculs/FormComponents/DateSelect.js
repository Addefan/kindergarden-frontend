import React from "react";
import { Form } from "react-bootstrap";
import InputGroup from "react-bootstrap/InputGroup";

export const DateSelect = ({ initialValue, handleChangeDate }) => (
  <InputGroup>
    <InputGroup.Text>Дата&nbsp;&nbsp;&nbsp;</InputGroup.Text>
    <Form.Control value={initialValue} type="date" name="date" onChange={handleChangeDate} />
  </InputGroup>
);
