import React from "react";
import { useProfile } from "hooks/state/profile";

import UserInfoCard from "components/shared/moleculs/UserInfoCard";
import Loader from "components/shared/atoms/Loader";
import { EditButton } from "../EmployeeProfileWrapper/styled";
import { Link } from "../../../../../routes";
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
          <Link href={`${apiHost}/admin/users/baseuser/${profile.id}/change/`}>
            <EditButton type="submit"> Редактировать </EditButton>
          </Link>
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
