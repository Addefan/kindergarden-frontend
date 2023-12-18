import React from "react";
import { Container } from "react-bootstrap";
import GridRow from "./GridRow";

const GridContainer = ({ rows }) => (
  <Container className="container d-flex flex-column justify-content-center gap-2">
    {rows.map((row, index) => (
      <GridRow row={row} key={index} />
    ))}
  </Container>
);

export default GridContainer;
