import React from "react";
import { Container } from "react-bootstrap";

export const ReportSubTable = ({ data, getRowMethod }) => (
  <Container>{data.map((item) => getRowMethod(item))}</Container>
);
