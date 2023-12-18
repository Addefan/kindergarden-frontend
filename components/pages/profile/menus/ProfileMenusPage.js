import React from "react";
import ProfileMenuForm from "./ProfileMenuForm";
import ProfileMenuList from "./ProfileMenuList";
import { EMPLOYEE, SUPER_USER } from "../../../../roles/rolesMap";
import withAuthSecurity from "../../../../hocs/withAuthSecurity";
import Header from "../../../shared/moleculs/Header";

const ProfileMenusPage = () => {
  const role = localStorage.getItem("role");

  return (
    <>
      <Header />
      <div className="p-4">
        <ProfileMenuList />
        <hr />
        {[EMPLOYEE, SUPER_USER].includes(role) && <ProfileMenuForm />}
      </div>
    </>
  );
};

export default withAuthSecurity(ProfileMenusPage);
