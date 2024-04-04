import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import UserInfoCard from "@/components/shared/user_info_card/UserInfoCard.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";

const ParentProfileWrapper = () => {
  const userId = localStorage.getItem("user_id");
  const { profile, isProfileLoading } = useContext(AuthContext);

  const fullName = profile?.patronymic
    ? `${profile?.last_name} ${profile?.first_name} ${profile?.patronymic}`
    : `${profile?.first_name} ${profile?.last_name}`;

  return isProfileLoading ?
    <Loader /> :
    <UserInfoCard roleName="Родитель" avatar="/image/img.png" email={profile?.email} fullName={fullName} />;
};

export default ParentProfileWrapper;
