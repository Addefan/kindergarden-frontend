import userHasAccess from "@/services/hasAccess.js";
import { getVisitRuleFromPattern } from "@/router/rules/routesRules.js";
import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";

const withRoutesRules = (Page) => (props) => {
  const { role } = useContext(AuthContext);
  const currentPath = document.location.pathname;
  // TODO: check path with dynamic routes /<id:int>/
  const canVisit = userHasAccess({ role }, getVisitRuleFromPattern(currentPath));
  return canVisit ? <Page {...props} /> : <div>Error 404...</div>;
  // TODO: <ErrorPage {...props} statusCode={404} />;
};

export default withRoutesRules;
