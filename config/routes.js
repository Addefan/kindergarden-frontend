module.exports = {
    HOME: { name: 'home', pattern: '/', page: 'index' },
    LOGIN: { name: 'login', pattern: '/auth/login', page: 'auth/login' },
    SIGN_UP: { name: 'signup', pattern: '/auth/signup', page: 'auth/signup' },
    DASHBOARD: { name: 'dashboard', pattern: '/dashboard', page: 'Dashboard'},
    KID: { name: 'kid', pattern: '/kid/:id', page: 'kid/index'},
    TIMESHEET: { name: 'timesheet', pattern: '/timesheet/:id', page: 'timesheet/index'},
};