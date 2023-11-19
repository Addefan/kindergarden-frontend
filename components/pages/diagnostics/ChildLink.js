import React from "react";
import {Link} from "../../../routes";
import {KID} from "../../../config/routes";
import {BlueLink} from "./styled";

const ChildLink = ({childId, fullName}) => {
  return (
    <td>
      <Link route={KID.name} passHref params={{id: childId}}>
        <BlueLink>{fullName}</BlueLink>
      </Link>
    </td>
  );
};

export default ChildLink;