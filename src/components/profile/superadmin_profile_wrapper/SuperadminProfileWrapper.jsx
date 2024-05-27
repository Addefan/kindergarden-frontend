import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import UserInfoCard from "@/components/shared/user_info_card/UserInfoCard.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { getFullName } from "@/services/getFullName.js";
import { Link } from "react-router-dom";
import { apiHost } from "@/services/consts.js";
import { EditButton } from "@/components/profile/employee_profile_wrapper/styled.js";
import RedirectForm from "@/components/shared/redirect_form/RedirectForm.jsx";

const SuperadminProfileWrapper = ({ role }) => {
  const { profile, isLoading: isProfileLoading } = useContext(AuthContext);
  const fullName = getFullName(profile || {});

  return isProfileLoading ?
    <Loader /> :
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
    </>;
};

export default SuperadminProfileWrapper;
