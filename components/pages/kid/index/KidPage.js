import React from "react";
import withAuthSecurity from "hocs/withAuthSecurity";

import { useChild } from "hooks/state/child";
import { useProfile } from "hooks/state/profile";
import Header from "components/shared/moleculs/Header";
import UserInfoCard from "components/shared/moleculs/UserInfoCard";

import Loader from "components/shared/atoms/Loader";
import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";
import { MainContent, Wrapper } from "../components/LeftUserInfo/styled";
import LeftUserInfo from "../components/LeftUserInfo/LeftUserInfo";
import RightUserInfo from "../components/RightUserInfo";

const KidPage = ({ query }) => {
  const { id } = query;
  const user = useProfile();
  const { child, isLoading } = useChild({ id });
  const { last_name, first_name, patronymic, birthdate } = child;
  const fullName = patronymic ? `${last_name} ${first_name} ${patronymic}` : `${first_name} ${last_name}`;

  return (
    <>
      <Header />
      <MainWrapper>
        <MainContent>
          {isLoading || !last_name ? (
            <Loader />
          ) : (
            <>
              <UserInfoCard fullName={fullName} birthdate={birthdate} />
              <Wrapper>
                <LeftUserInfo child={child} />
                <RightUserInfo child={child} userId={user.profile.id} />
              </Wrapper>
            </>
          )}
        </MainContent>
      </MainWrapper>
    </>
  );
};

export default withAuthSecurity(KidPage);
