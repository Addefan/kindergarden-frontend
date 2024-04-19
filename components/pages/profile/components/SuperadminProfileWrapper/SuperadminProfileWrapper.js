import React from "react";
import { useProfile } from "hooks/state/profile";

import UserInfoCard from "components/shared/moleculs/UserInfoCard";
import Loader from "components/shared/atoms/Loader";
import RedirectForm from "components/shared/moleculs/RedirectForm/RedirectForm";
import { EditButton } from "../EmployeeProfileWrapper/styled";
import { apiHost } from "../../../../../hooks/utils";

const SuperadminProfileWrapper = ({ role }) => {
  const { profile, isLoading } = useProfile();
  const fullName = profile?.patronymic
    ? `${profile?.last_name} ${profile?.first_name} ${profile?.patronymic}`
    : `${profile?.first_name} ${profile?.last_name}`;

  return (
    <>
      {isLoading && <Loader />}

      {!isLoading && (
        <>
          <RedirectForm
            method="post"
            redirectURL={`${apiHost}/admin/autologin/`}
            Button={<EditButton style={{ top: "-2.7rem", marginLeft: "6rem" }}> Редактировать </EditButton>}
            next={`/admin/users/baseuser/${profile.id}/change/`}
          />
          <UserInfoCard
            email={profile?.email}
            roleName={role === "specialist" ? "Специалист" : "Администратор"}
            avatar={profile?.photo_url}
            fullName={fullName}
          />
        </>
      )}
    </>
  );
};

export default SuperadminProfileWrapper;
