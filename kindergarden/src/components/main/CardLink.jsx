import { Link } from "react-router-dom";

const CardLink = ({ children, url }) => (
  <Link to={url} className="text-white fw-normal w-100 h-100 d-flex align-content-center justify-content-center">{children}</Link>
);

export default CardLink;
