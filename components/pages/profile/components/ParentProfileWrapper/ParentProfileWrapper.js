import React from "react";

import { useParent } from "hooks/state/parent";
import { useProfile } from "hooks/state/profile";

import UserInfoCard from "components/shared/moleculs/UserInfoCard";
import Loader from "components/shared/atoms/Loader";

const ParentProfileWrapper = () => {
  const userId = localStorage.getItem("user_id");
  const { isLoading } = useParent({ id: userId });
  const { profile, isLoading: loadingMe } = useProfile();

  const fullName = profile?.patronymic
    ? `${profile?.last_name} ${profile?.first_name} ${profile?.patronymic}`
    : `${profile?.first_name} ${profile?.last_name}`;

  return (
    <>
      {(isLoading || loadingMe) && <Loader />}

      {!(isLoading || loadingMe) && (
        <>
          <UserInfoCard roleName="Родитель" avatar={profile?.photo_url} email={profile?.email} fullName={fullName} />
        </>
      )}
    </>
  );
};

export default ParentProfileWrapper;
