import { Link } from "react-router-dom";

const CardLink = ({ children, url }) => (
  <Link to={url} className="text-white h5 fw-normal m-0 w-100 h-100 d-flex align-items-center justify-content-center">{children}</Link>
);

export default CardLink;
