import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import UserInfoCard from "@/components/shared/user_info_card/UserInfoCard.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";

const SuperadminProfileWrapper = ({ role }) => {
  const { profile, isLoading: isProfileLoading } = useContext(AuthContext);
  const fullName = profile?.patronymic
    ? `${profile?.last_name} ${profile?.first_name} ${profile?.patronymic}`
    : `${profile?.first_name} ${profile?.last_name}`;

  return isProfileLoading ?
    <Loader /> :
    <>
      {/*<Link href={`${apiHost}/admin/users/baseuser/${profile.id}/change/`}>*/}
      {/*  <EditButton type="submit"> Редактировать </EditButton>*/}
      {/*</Link>*/}
      <UserInfoCard
        email={profile?.email}
        roleName={role === "specialist" ? "Специалист" : "Администратор"}
        avatar="/image/img.png"
        fullName={fullName} />
    </>;
};

export default SuperadminProfileWrapper;
