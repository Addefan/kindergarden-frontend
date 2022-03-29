import React from "react";
import {useSpecialist} from "hooks/state/employee";

import { MainWrapper } from "components/shared/atoms/MainWrapper/styled";
import { MainContent } from "components/pages/kid/components/LeftUserInfo/styled";
import Header from "components/shared/moleculs/Header";
import AsideColumn from "components/shared/moleculs/AsideColumn";
import LogoutButton from "components/shared/atoms/LogoutButton";
import NotifierProvider from "contexts/NotifierContext";
import Notifier from "components/shared/atoms/Notifier/Notifier";
import CreateEmployeeData from "../components/CreateEmployeeData/CreateEmployeeData";
import Loader from "../../../shared/atoms/Loader";

const EditProfilePage = () => {
  const { specialist, isLoading, hasData } = useSpecialist();

  return (
    <>
      <NotifierProvider>
        <Header />
        <MainWrapper>
          <AsideColumn />
          <MainContent>
            <LogoutButton />
            {isLoading && <Loader />}

            {!isLoading && specialist && <CreateEmployeeData hasData={hasData} specialist={specialist} />}
            <Notifier />
          </MainContent>
        </MainWrapper>
      </NotifierProvider>
    </>
  );
}

export default EditProfilePage;