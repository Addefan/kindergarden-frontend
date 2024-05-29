import { createSearchParams, generatePath, useNavigate, useSearchParams } from "react-router-dom";
import { useContext, useEffect } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import { LOGIN } from "@/router/index.jsx";

const withAuthSecurity = (Page) => (props) => {
  let navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { token } = useContext(AuthContext);
  const redirectPage = searchParams.get("next");

  useEffect(() => {
    if (token) {
      return;
    }

    const path = { pathname: LOGIN.path, query: { next: redirectPage } };
    if (!redirectPage) {
      path.query.next = document.location.pathname;
    }

    navigate({ pathname: generatePath(path.pathname, path.query), search: `?${createSearchParams(path.query)}` });
  }, [token, redirectPage]);

  if (!token) {
    return null;
  }
  return <Page {...props} />;
};

export default withAuthSecurity;
