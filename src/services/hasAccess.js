import rules from "@/router/rules/rulesMap";

const checkAccess = (role, action) => {
  const permissions = rules[role];
  if (!permissions) {
    return false;
  }

  return !!permissions?.includes(action);
};

const userHasAccess = (user, action) => {
  if (!user || !action) return false;

  return checkAccess(user.role, action);
};

export default userHasAccess;
