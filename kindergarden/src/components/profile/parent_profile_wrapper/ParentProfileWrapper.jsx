import { useContext, useEffect, useState } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import UserInfoCard from "@/components/shared/user_info_card/UserInfoCard.jsx";
import Loader from "@/components/UI/loader/Loader.jsx";
import { getFullName } from "@/services/getFullName.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getParentApi } from "@/api/state/parent.js";
import LogoutButton from "@/components/UI/buttons/LogoutButton/LogoutButton.jsx";

const ParentProfileWrapper = () => {
  const [parent, setParent] = useState(null);
  const { profile, isProfileLoading } = useContext(AuthContext);
  const [getParent, isParentLoading, parentErrors] = useLoaderAndErrors(getParentApi);

  const fullName = getFullName(profile || {});
  const isLoading = isProfileLoading || isParentLoading;


  useEffect(() => {
    (async () => {
      const data = await getParent();
      setParent(data);
    })();
  }, []);

  return isLoading ?
    <Loader /> :
    <>
      <UserInfoCard roleName="Родитель" avatar="/image/img.png" email={profile?.email}  fullName={fullName} />
      <LogoutButton />
      <h2 className="mt-3">Анкеты дети</h2>
      {/*{profile?.child_set?.map((child) => (*/}
      {/*  <Link route={CHILD_PROFILE.name} params={{ id: child.id }}>*/}
      {/*    <div style={{ marginBottom: "0.5rem" }} className="list-group">*/}
      {/*      <a className="list-group-item-action list-group-item">{getFullName(child)}</a>*/}
      {/*    </div>*/}
      {/*  </Link>*/}
      {/*))}*/}
      <h2 className="mt-3">Родители</h2>
      {/*<Link route={PARENTS_EDIT.name} params={{ parent: "мать" }}>*/}
      {/*  <a className="btn btn-outline-secondary">Изменить информацию о родителях</a>*/}
      {/*</Link>*/}
    </>
};

export default ParentProfileWrapper;
