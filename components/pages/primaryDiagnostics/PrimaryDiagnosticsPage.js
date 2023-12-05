import React from "react";
import withRoutesRules from "../../../hocs/withRoutesRules";
import withAuthSecurity from "../../../hocs/withAuthSecurity";
import NotifierProvider from "../../../contexts/NotifierContext";
import Header from "../../shared/moleculs/Header";
import { MainWrapper } from "../../shared/atoms/MainWrapper/styled";
import Notifier from "../../shared/atoms/Notifier";

const PrimaryDiagnosticsPage = () => (
  <NotifierProvider>
    <Header />
    <MainWrapper>
      <div className="container-fluid">
        <h1>hello</h1>
      </div>
    </MainWrapper>
    <Notifier />
  </NotifierProvider>
);
export default withRoutesRules(withAuthSecurity(PrimaryDiagnosticsPage));
