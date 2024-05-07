import userHasAccess from "@/services/hasAccess.js";
import { getVisitRuleFromPattern } from "@/router/rules/routesRules.js";
import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import { matchRoutes, useLocation } from "react-router-dom";
import * as routes from "@/router/index.jsx";

const withRoutesRules = (Page) => (props) => {
  const { role } = useContext(AuthContext);
  const location = useLocation();
  const [{ route }] = matchRoutes(Object.values(routes), location);
  const canVisit = userHasAccess({ role }, getVisitRuleFromPattern(route.path));
  return canVisit ? <Page {...props} /> : <div>Error 404...</div>;
  // TODO: <ErrorPage {...props} statusCode={404} />;
};

export default withRoutesRules;
