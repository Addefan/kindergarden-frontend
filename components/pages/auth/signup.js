import React from 'react';
import withoutAuthSecurity from 'hocs/withoutAuthSecurity';
import NotifierProvider from 'contexts/NotifierContext';
import Notifier from 'components/shared/atoms/Notifier/Notifier';
import SignUpForm from './components/SignUpForm';
import { AuthWrapper } from './styled';

const SignUpPage = () => (
  <NotifierProvider>
    <AuthWrapper>
      <SignUpForm />
    </AuthWrapper>
    <Notifier />
  </NotifierProvider>
)

export default withoutAuthSecurity(SignUpPage);