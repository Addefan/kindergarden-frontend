import React from 'react';
import { useRouter } from "next/router";
import { LOGIN } from 'config/routes';

const withAuthSecurity = (Page) => (props) => {
  if (typeof window !== "undefined") {
    const Router = useRouter();

    const accessToken = localStorage.getItem("accessToken");

    if (!accessToken) {
      Router.push(LOGIN.pattern);
      return null;
    }

    return <Page {...props} />;
  }

  return null;
};

export default withAuthSecurity;