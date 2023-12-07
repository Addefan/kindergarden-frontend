import React from "react";
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import NotifierProvider from "../../../contexts/NotifierContext";
import Header from "../../shared/moleculs/Header";
import { MainWrapper } from "../../shared/atoms/MainWrapper/styled";
import Notifier from "../../shared/atoms/Notifier";
import { useSpecialist } from "../../../hooks/state/employee";
import PrimaryDiagnosticsRequests from "./components/PrimaryDiagnosticsRequests";
import Loader from "../../shared/atoms/Loader";

const PrimaryDiagnosticsPage = () => {
  const { specialist, specialistIsLoading } = useSpecialist();
  return (
    <NotifierProvider>
      <Header />
      <MainWrapper>
        <div className="container-fluid">
          {specialistIsLoading ? <Loader/> :
            <PrimaryDiagnosticsRequests specialistId={specialist.id}/>
          }
        </div>
      </MainWrapper>
      <Notifier />
    </NotifierProvider>
  );
};
export default withRoutesRules(withAuthSecurity(PrimaryDiagnosticsPage));
