import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import UserInfoCard from "@/components/shared/user_info_card/UserInfoCard.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { getFullName } from "@/services/getFullName.js";
import { Link } from "react-router-dom";
import { apiHost } from "@/services/consts.js";
import { EditButton } from "@/components/profile/employee_profile_wrapper/styled.js";

const SuperadminProfileWrapper = ({ role }) => {
  const { profile, isLoading: isProfileLoading } = useContext(AuthContext);
  const fullName = getFullName(profile || {});

  return isProfileLoading ?
    <Loader /> :
    <>
      <Link to={`${apiHost}/admin/users/baseuser/${profile.id}/change/`}>
        <EditButton type="submit"> Редактировать </EditButton>
      </Link>
      <UserInfoCard
        email={profile?.email}
        roleName={role === "specialist" ? "Специалист" : "Администратор"}
        avatar={profile?.photo_url}
        fullName={fullName}
      />
    </>;
};

export default SuperadminProfileWrapper;
