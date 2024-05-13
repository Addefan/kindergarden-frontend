import { useContext, useEffect } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import { DASHBOARD, GROUPS, PARENTS_KIDS, PROFILE } from "@/router/index.jsx";
import { useNavigate } from "react-router-dom";
import { EMPLOYEE, PARENT, SUPER_USER } from "@/router/rules/rolesMap.js";
import withOAuthFinish from "@/hocs/withOAuthFinish.jsx";

const HomePage = () => {
  const { role } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    switch (role) {
      case PARENT: {
        navigate(PARENTS_KIDS.path);
        break;
      }
      case SUPER_USER: {
        navigate(DASHBOARD.path);
        break;
      }
      case EMPLOYEE: {
        navigate(GROUPS.path);
        break;
      }
      default: {
        navigate(PROFILE.path);
      }
    }
  });
};

export default withOAuthFinish(withAuthSecurity(HomePage));
