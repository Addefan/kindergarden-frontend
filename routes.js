const nextRoutes = require('next-routes');
const routes = require('./config/routes');

module.exports = nextRoutes()
    .add(routes.HOME)
    .add(routes.AUTH)
    .add(routes.DASHBOARD)
;