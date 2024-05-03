import userHasAccess from "@/services/hasAccess.js";
import { getVisitRuleFromPattern } from "@/router/rules/routesRules.js";
import { useContext } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import { useLocation } from "react-router-dom";

const withRoutesRules = (Page) => (props) => {
  const { role } = useContext(AuthContext);
  const currentPath = useLocation().pathname.replace(/\d+/, ":id");
  // TODO: check path with dynamic routes /<id:int>/
  const canVisit = userHasAccess({ role }, getVisitRuleFromPattern(currentPath));
  return canVisit ? <Page {...props} /> : <div>Error 404...</div>;
  // TODO: <ErrorPage {...props} statusCode={404} />;
};

export default withRoutesRules;
