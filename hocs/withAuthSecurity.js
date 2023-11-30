import React from "react";
import { useRouter } from "next/router";
import { LOGIN } from "config/routes";

const withAuthSecurity = (Page) => (props) => {
  if (typeof window !== "undefined") {
    const Router = useRouter();

    const accessToken = localStorage.getItem("accessToken");
    const redirectPage = new URLSearchParams(window.location.search).get("next");

    if (!accessToken) {
      const path = { pathname: LOGIN.pattern, query: { next: redirectPage } };
      if (!redirectPage) {
        path.query.next = window.location.pathname;
      }
      Router.push(path);

      return null;
    }

    return <Page {...props} />;
  }

  return null;
};

export default withAuthSecurity;
