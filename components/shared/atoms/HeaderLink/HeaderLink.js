import React from "react";

import Nav from "react-bootstrap/Nav";
import { Link } from "routes";
import { LinkTitle } from "./styled";

export const HeaderLink = ({ title, link, external }) => (
    <Nav.Link href={external ? link : undefined} rel="noreferrer" className="nav-item">
      {external ? (
        <LinkTitle className="nav-link">{title}</LinkTitle>
      ) : (
        <Link passHref route={link}>
          <LinkTitle className="nav-link">{title}</LinkTitle>
        </Link>
      )}
    </Nav.Link>
  );
