import React from "react";
import ProfileMenuForm from "./ProfileMenuForm";
import ProfileMenuList from "./ProfileMenuList";
import {EMPLOYEE, SUPER_USER} from "../../../../roles/rolesMap";
import withAuthSecurity from "../../../../hocs/withAuthSecurity";

const ProfileMenusPage = () => {
  const role = localStorage.getItem("role");

  return (
    <>
      <ProfileMenuList />
      { [EMPLOYEE, SUPER_USER].includes(role) && <ProfileMenuForm /> }
     </>
  );
};

export default withAuthSecurity(ProfileMenusPage);