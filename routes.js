const nextRoutes = require('next-routes');
const routes = require('./config/routes');

module.exports = nextRoutes()
  .add(routes.HOME)
  .add(routes.SIGN_UP)
  .add(routes.LOGIN)
  .add(routes.DASHBOARD)
  .add(routes.KID)
  .add(routes.EMPLOYEES_DASHBOARD)
  .add(routes.PARENTS_PAGE)
  .add(routes.PARENT_PROFILE)
  .add(routes.PARENTS_KIDS)
  .add(routes.KIDS_GROUPS)
  // .add(routes.EMPLOYEES_PROFILE)
  .add(routes.VBMAPP)
  .add(routes.PROFILE)
  .add(routes.PROFILE_PARENT)
  .add(routes.PROFILE_EDIT)
  .add(routes.GROUPS)
  .add(routes.SHOW_HOMEWORK)
  .add(routes.EDIT_HOMEWORK)
;
