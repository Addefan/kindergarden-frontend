import { generatePath, Link } from "react-router-dom";
import { BlueLink } from "@/components/diagnostics/styled.js";
import { KID } from "@/router/index.jsx";

const ChildLink = ({ childId, fullName }) => (
  <td>
    <Link to={generatePath(KID.path, { id: childId })}>
      <BlueLink>{fullName}</BlueLink>
    </Link>
  </td>
);

export default ChildLink;
