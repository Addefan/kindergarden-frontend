import React from "react";
import {Link} from "../../../routes";
import {KID} from "../../../config/routes";

const ChildLink = ({childId, fullName}) => {
  return (
    <td>
      <Link route={KID.name} passHref params={{id: childId}}>
        <a style={{color: 'rgb(17, 85, 144)'}}>{fullName}</a>
      </Link>
    </td>
  );
};

export default ChildLink;