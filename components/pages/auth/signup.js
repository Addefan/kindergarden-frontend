import React from 'react';
import withoutAuthSecurity from 'hocs/withoutAuthSecurity';
import NotifierProvider from 'contexts/NotifierContext';
import AlertProvider from 'contexts/AlertContext';
import Notifier from 'components/shared/atoms/Notifier/Notifier';
import SignUpForm from './components/SignUpForm';
import { AuthWrapper } from './styled';


const SignUpPage = () => (
  <AlertProvider>
    <NotifierProvider>
      <AuthWrapper>
        <SignUpForm />
      </AuthWrapper>
      <Notifier />
    </NotifierProvider>
  </AlertProvider>
)

export default withoutAuthSecurity(SignUpPage);