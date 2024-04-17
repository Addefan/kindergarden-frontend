import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";

const withAuthSecurity = (Page) => (props) => {
  let navigate = useNavigate();
  const { token } = useContext(AuthContext);
  const redirectPage = new URLSearchParams(window.location.search).get("next");

  if (!token) {
    // TODO: login page: const path = { pathname: LOGIN.path, query: { next: redirectPage } };
    const path = { pathname: '/', query: { next: redirectPage } };

    if (!redirectPage) {
      path.query.next = document.location.pathname;
    }
    navigate(path);
    return null;
  }
  return <Page {...props} />;
};

export default withAuthSecurity;
