import React from "react";
import { useRouter } from "next/router";
import ErrorPage from "next/error";
import userHasAccess from "../roles/userHasAccess";
import { getVisitRuleFromPattern } from "../roles/rules/routesRules";

const withRoutesRules = (Page) => (props) => {
  if (typeof window !== "undefined") {
    const Router = useRouter();

    const role = localStorage.getItem("role");
    const currentPath = Router.pathname;
    const canVisit = userHasAccess({ role }, getVisitRuleFromPattern(currentPath));

    return canVisit ? <Page {...props} /> : <ErrorPage {...props} statusCode={404} />;
  }

  return null;
};

export default withRoutesRules;
