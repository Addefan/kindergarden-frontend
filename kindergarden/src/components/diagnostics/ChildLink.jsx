import { Link } from "react-router-dom";
// TODO add kid page
import { KID } from "../../../../config/routes.js";
import { BlueLink } from "@/components/diagnostics/styled.js";

const ChildLink = ({ childId, fullName }) => (
  <td>
    <Link
      to={{
        pathname: KID.name,
        state: {
          id: childId,
        },
      }}
    >
      <BlueLink>{fullName}</BlueLink>
    </Link>
  </td>
);

export default ChildLink;
