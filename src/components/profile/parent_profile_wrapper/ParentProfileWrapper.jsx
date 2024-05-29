import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import UserInfoCard from "@/components/shared/user_info_card/UserInfoCard.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { getFullName } from "@/services/getFullName.js";
import LogoutButton from "@/components/UI/buttons/LogoutButton/LogoutButton.jsx";
import { CHILD_PROFILE, PARENTS_EDIT } from "@/router/index.jsx";
import { Link } from "react-router-dom";

const ParentProfileWrapper = () => {
  const { profile, isProfileLoading } = useContext(AuthContext);

  const fullName = getFullName(profile || {});

  return isProfileLoading ?
    <Loader /> :
    <>
      <UserInfoCard roleName="Родитель" avatar={profile?.photo_url} email={profile?.email} fullName={fullName} />
      <LogoutButton />
      <h2 className="mt-3">Анкеты дети</h2>
      {profile?.child_set?.map((child) => (
        <Link to={{ pathname: CHILD_PROFILE.path, search: `?id=${child.id}` }}>
          <div style={{ marginBottom: "0.5rem" }} className="list-group">
            <a className="list-group-item-action list-group-item">{getFullName(child)}</a>
          </div>
        </Link>
      ))}
      <h2 className="mt-3">Родители</h2>
      <Link to={{ pathname: PARENTS_EDIT.path, search: `?parent=мать` }}>
        <a className="btn btn-outline-secondary">Изменить информацию о родителях</a>
      </Link>
    </>;
};

export default ParentProfileWrapper;
