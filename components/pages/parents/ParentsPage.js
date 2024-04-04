import React, { useEffect, useState } from "react";
import { Link } from "routes";
import isEmpty from "lodash/isEmpty";
import withAuthSecurity from "hocs/withAuthSecurity";
import withRoutesRules from "hocs/withRoutesRules";

import Loader from "components/shared/atoms/Loader";
import Header from "components/shared/moleculs/Header";
import UserInfoCard from "components/shared/moleculs/UserInfoCard";
import { MainContent } from "components/pages/kid/components/LeftUserInfo/styled";
import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";

import { useParent } from "hooks/state/parent";
import { useProfile } from "hooks/state/profile";
import { getFullName } from "utils/getFullName";
import { PARENTS_EDIT, CHILD_PROFILE } from "config/routes";
import LogoutButton from "../../shared/atoms/LogoutButton";

const ParentsPage = () => {
  const [currentParent, setCurrentParent] = useState({});
  const userId = localStorage.getItem("user_id");

  const { parents, isLoading } = useParent({ id: userId });
  const { profile, isLoading: profileLoading } = useProfile();

  useEffect(() => {
    const [parent] = parents;
    if (parent) setCurrentParent(parent);
  }, [parents]);

  const isDataLoading = isLoading || isEmpty(currentParent) || profileLoading;

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          <>
            {isDataLoading && <Loader />}
            {!isDataLoading && (
              <>
                <UserInfoCard roleName="Родитель" avatar={profile?.photo_url} fullName={getFullName(currentParent)} />
                <LogoutButton />
                <h2 className="mt-3">Анкеты дети</h2>
                {profile?.child_set?.map((child) => (
                  <Link route={CHILD_PROFILE.name} params={{ id: child.id }}>
                    <div style={{ marginBottom: "0.5rem" }} className="list-group">
                      <a className="list-group-item-action list-group-item">{getFullName(child)}</a>
                    </div>
                  </Link>
                ))}
                <h2 className="mt-3">Родители</h2>
                <Link route={PARENTS_EDIT.name} params={{ parent: "мать" }}>
                  <a className="btn btn-outline-secondary">Изменить информацию о родителях</a>
                </Link>
              </>
            )}
          </>
        </MainContent>
      </MainWrapper>
    </>
  );
};

export default withRoutesRules(withAuthSecurity(ParentsPage));
