import React from "react";
import withAuthSecurity from 'hocs/withAuthSecurity';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import Header from 'components/shared/moleculs/Header';
import LogoutButton from 'components/shared/atoms/LogoutButton';
import AsideColumn from 'components/shared/moleculs/AsideColumn';

import { MainContent } from '../kid/components/LeftUserInfo/styled';
import EmployeeProfileWrapper from './components/EmployeeProfileWrapper';
import ParentProfileWrapper from './components/ParentProfileWrapper';
import SuperadminProfileWrapper from "./components/SuperadminProfileWrapper";

const ProfilePage = () => {
  const role = localStorage.getItem("role");

  const renderProfile = () => {
    switch(role) {
      case 'parent': {
        return (
          <MainContent>
            <ParentProfileWrapper />
          </MainContent>
        )
      }
      case 'superuser': {
        return (
          <MainContent>
            <SuperadminProfileWrapper />
          </MainContent>
        )
      }
      default: {
        return (
         <EmployeeProfileWrapper role={role} />
        )
      }
    }
  }

  return (
    <>
      <Header />
      <MainWrapper>
        <AsideColumn />
        <MainContent>
          <LogoutButton />
          {renderProfile()}
        </MainContent>
      </MainWrapper>
    </>
  );
}

export default withAuthSecurity(ProfilePage);