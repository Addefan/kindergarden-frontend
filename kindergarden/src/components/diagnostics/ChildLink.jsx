import { Link } from "react-router-dom";
import { BlueLink } from "@/components/diagnostics/styled.js";

const ChildLink = ({ childId, fullName }) => (
  <td>
    {/* TODO: add kid page*/}
    {/*<Link*/}
    {/*  to={{*/}
    {/*    pathname: KID.name,*/}
    {/*    state: {*/}
    {/*      id: childId,*/}
    {/*    },*/}
    {/*  }}*/}
    {/*>*/}
      <BlueLink>{fullName}</BlueLink>
    {/*</Link>*/}
  </td>
);

export default ChildLink;
