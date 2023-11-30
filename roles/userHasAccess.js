import checkAccess from "./checkAccess";

const userHasAccess = (user, action) => {
  if (!user || !action) return false;

  return checkAccess(user.role, action);
};

export default userHasAccess;
