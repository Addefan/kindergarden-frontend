import { useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AuthContext from "@/contexts/AuthContext.jsx";
import { DASHBOARD } from "@/router/index.jsx";

const withoutAuthSecurity = (Page) => (props) => {
  const [searchParams] = useSearchParams();
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  if (token) {
    const redirectPage = searchParams.get("next");
    if (redirectPage) {
      navigate(redirectPage);
      return null;
    }
    navigate(DASHBOARD.path);
  }

  return <Page {...props} />;
};

export default withoutAuthSecurity;
