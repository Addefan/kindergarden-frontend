import React from "react";
import {useProfile} from "hooks/state/profile";

import UserInfoCard from 'components/shared/moleculs/UserInfoCard';
import Loader from 'components/shared/atoms/Loader';

const SuperadminProfileWrapper = ({ role }) => {
  const { profile, isLoading } = useProfile();
  const fullName = profile?.patronymic ? `${profile?.last_name  } ${profile?.first_name  } ${profile?.patronymic}` : `${profile?.first_name  } ${profile?.last_name}`;


  return (
    <>
      {isLoading &&  <Loader />}

      {!isLoading && (
        <>
          <UserInfoCard email={profile?.email} roleName={role === 'specialist' ? "Специалист" : "Администратор" } avatar='/image/img.png' fullName={fullName} />
        </>
      )}
    </>
  );
}

export default SuperadminProfileWrapper;