const withTM = require("next-transpile-modules")([
  "@fullcalendar/common",
  "@babel/preset-react",
  "@fullcalendar/common",
  "@fullcalendar/daygrid",
  "@fullcalendar/react",
]);

module.exports = withTM({
  trailingSlash: false,
  env: {
    API_URL: process.env.API_URL,
    BACKEND_OAUTH_URL: process.env.BACKEND_OAUTH_URL,
    SENTRY_DSN: process.env.SENTRY_DSN,
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
});
