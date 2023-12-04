import React from "react";

import Nav from "react-bootstrap/Nav";
import { LinkTitle } from "./styled";

export const HeaderLink = ({ title, link }) => (
  <Nav.Link passHref href={link} rel="noreferrer" className="nav-item">
    <LinkTitle className="nav-link">{title}</LinkTitle>
  </Nav.Link>
);
