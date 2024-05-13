import { createSearchParams, generatePath, useNavigate, useSearchParams } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import { LOGIN } from "@/router/index.jsx";

const withAuthSecurity = (Page) => (props) => {
  let navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { token } = useContext(AuthContext);
  const redirectPage = searchParams.get("next");

  if (!token) {
    const path = { pathname: LOGIN.path, query: { next: redirectPage } };
    if (!redirectPage) {
      path.query.next = document.location.pathname;
    }

    navigate({ pathname: generatePath(path.pathname, path.query), search: `?${createSearchParams(path.query)}` });
    return null;
  }
  return <Page {...props} />;
};

export default withAuthSecurity;
