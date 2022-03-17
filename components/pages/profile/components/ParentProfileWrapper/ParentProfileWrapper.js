import React from "react";

import { useParent } from 'hooks/state/parent';
import { useProfile } from 'hooks/state/profile';

import UserInfoCard from 'components/shared/moleculs/UserInfoCard';
import ParentInfo from 'components/pages/parent/ParentInfo';
import Loader from 'components/shared/atoms/Loader';

const ParentProfileWrapper = () => {
  const userId = localStorage.getItem("user_id");
  const { parents, isLoading } = useParent({ id: userId });
  const { profile, isLoading: loadingMe } = useProfile();
  const [currentParent] = parents;

  const fullName = profile?.patronymic ? `${profile?.last_name  } ${profile?.first_name  } ${profile?.patronymic}` : `${profile?.first_name  } ${profile?.last_name}`;


  return (
    <>
      {(isLoading || loadingMe) && <Loader />}

      {!(isLoading || loadingMe) && (
        <>
          <UserInfoCard roleName="Родитель" avatar='/image/img.png' email={profile?.email} fullName={fullName} />
          {currentParent ? <ParentInfo parent={currentParent} /> : "Недостаточно данных" }
        </>
      )}
    </>
  );
}

export default ParentProfileWrapper;