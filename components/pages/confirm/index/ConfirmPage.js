import React, { useEffect } from 'react';
import NotifierProvider from 'contexts/NotifierContext';
import Notifier from 'components/shared/atoms/Notifier/Notifier';

import withoutAuthSecurity from 'hocs/withoutAuthSecurity';
import { useCheckConfirmCode } from 'hooks/action/auth';
import Loader from 'components/shared/atoms/Loader';

const ConfirmPage = ({ query }) => {
  const { code } = query;
  const { check } = useCheckConfirmCode();

  useEffect(() => {
    if(code) check(code);
  }, [code]);

  console.log(code);
  return (
    <NotifierProvider>
      <Loader />
      <Notifier />
    </NotifierProvider>
  )
}

export default withoutAuthSecurity(ConfirmPage);