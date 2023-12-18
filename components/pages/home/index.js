import { useEffect } from "react";
import withAuthSecurity from "hocs/withAuthSecurity";
import withOAuthFinish from "hocs/withOAuthFinish";
import { EMPLOYEE, PARENT, SUPER_USER } from "roles/rolesMap";
import { Router } from "routes";
import { DASHBOARD, GROUPS, PARENTS_KIDS, PROFILE } from "config/routes";

const HomePage = () => {
  if (typeof window !== "undefined") {
    // TODO: брать из API
    const role = localStorage.getItem("role");

    useEffect(() => {
      switch (role) {
        case PARENT: {
          Router.push(PARENTS_KIDS.pattern);
          break;
        }
        case SUPER_USER: {
          Router.push(DASHBOARD.pattern);
          break;
        }
        case EMPLOYEE: {
          Router.push(GROUPS.pattern);
          break;
        }
        default: {
          Router.push(PROFILE.pattern);
        }
      }
    });
  }

  return null;
};

export default withOAuthFinish(withAuthSecurity(HomePage));
