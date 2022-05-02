export const getFullName = (user) => {
  const { first_name, last_name, patronymic } = user;
  return patronymic ? `${last_name} ${first_name} ${patronymic}` : `${first_name} ${last_name}`;
}