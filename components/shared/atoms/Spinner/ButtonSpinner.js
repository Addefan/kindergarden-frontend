import React from "react";
import { Spinner } from "react-bootstrap";

const ButtonSpinner = ({ isLoading }) =>
  isLoading && <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" />;

export default ButtonSpinner;
