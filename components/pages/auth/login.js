import React from "react";
import NotifierProvider from "contexts/NotifierContext";
import Notifier from "components/shared/atoms/Notifier/Notifier";

import withoutAuthSecurity from "hocs/withoutAuthSecurity";
import SignInForm from "./components/SignInForm";
import { AuthWrapper } from "./styled";

const SignInPage = () => (
  <NotifierProvider>
    <AuthWrapper>
      <SignInForm />
    </AuthWrapper>
    <Notifier />
  </NotifierProvider>
);

export default withoutAuthSecurity(SignInPage);
