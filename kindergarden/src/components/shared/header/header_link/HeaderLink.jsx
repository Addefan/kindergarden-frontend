import Nav from "react-bootstrap/Nav";
import { LinkTitle } from "@/components/shared/header/header_link/styled.js";
import { Link } from "react-router-dom";

const HeaderLink = ({ title, link, external }) => (
  <Nav.Link href={external ? link : undefined} rel="noreferrer" className="nav-item">
    {external ? (
      <LinkTitle className="nav-link">{title}</LinkTitle>
    ) : (
      <LinkTitle>
        <Link className="nav-link" to={link}>{title}</Link>
      </LinkTitle>
    )}
  </Nav.Link>
);

export default HeaderLink;