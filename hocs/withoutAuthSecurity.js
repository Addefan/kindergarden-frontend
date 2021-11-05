import React from 'react';
import { useRouter } from "next/router";
import { DASHBOARD } from 'config/routes';

const withoutAuthSecurity = (Page) => (props) => {
  if (typeof window !== "undefined") {
    const Router = useRouter();

    const accessToken = localStorage.getItem("accessToken");

    if (accessToken) {
      Router.push(DASHBOARD.pattern);
      return null;
    }

    return <Page {...props} />;
  }
  return null;
};

export default withoutAuthSecurity;