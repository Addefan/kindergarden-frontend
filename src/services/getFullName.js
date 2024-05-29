export const getFullName = (user) => {
  const { first_name, last_name, patronymic } = user;
  return `${last_name} ${first_name} ${patronymic || ""}`.trimEnd();
};
