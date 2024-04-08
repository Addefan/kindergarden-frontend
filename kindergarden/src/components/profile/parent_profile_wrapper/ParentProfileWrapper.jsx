import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import UserInfoCard from "@/components/shared/user_info_card/UserInfoCard.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { getFullName } from "@/services/getFullName.js";

const ParentProfileWrapper = () => {
  const { profile, isProfileLoading } = useContext(AuthContext);

  const fullName = getFullName(profile || {});

  return isProfileLoading ?
    <Loader /> :
    <UserInfoCard roleName="Родитель" avatar="/image/img.png" email={profile?.email} fullName={fullName} />;
};

export default ParentProfileWrapper;
