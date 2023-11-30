import rules from "./rules/rulesMap";

const checkAccess = (role, action) => {
  const permissions = rules[role];
  if (!permissions) {
    return false;
  }

  return !!permissions?.includes(action);
};

export default checkAccess;
