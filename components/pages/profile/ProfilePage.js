import React from "react";
import withAuthSecurity from 'hocs/withAuthSecurity';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import Header from 'components/shared/moleculs/Header';
import LogoutButton from 'components/shared/atoms/LogoutButton';

import { MainContent } from '../kid/components/LeftUserInfo/styled';
import EmployeeProfileWrapper from './components/EmployeeProfileWrapper';
import ParentProfileWrapper from './components/ParentProfileWrapper';
import SuperadminProfileWrapper from "./components/SuperadminProfileWrapper";

const ProfilePage = () => {
  // TODO роль из локал стораджа должна доставаться только в одном месте в проект. Дальше во всех местах роль надо брать из этого места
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
            <SuperadminProfileWrapper />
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
        <MainContent>
          <LogoutButton />
          {renderProfile()}
        </MainContent>
      </MainWrapper>
    </>
  );
}

export default withAuthSecurity(ProfilePage);