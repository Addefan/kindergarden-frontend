module.exports = {
    HOME: { name: 'home', pattern: '/', page: 'index' },
    LOGIN: { name: 'login', pattern: '/auth/login', page: 'auth/login' },
    SIGN_UP: { name: 'signup', pattern: '/auth/signup', page: 'auth/signup' },
    DASHBOARD: { name: 'dashboard', pattern: '/dashboard', page: 'Dashboard'},
    KID: { name: 'kid', pattern: '/kid/:id', page: 'kid/index'},
    KIDS_GROUPS: { name: 'kids_groups', pattern: '/kids/groups', page: 'kids/groups'},
    EMPLOYEES_DASHBOARD: { name: 'employees_dashboard', pattern: '/employees/dashboard', page: 'employees/dashboard'},
    EMPLOYEES_PROFILE: { name: 'employees_profile', pattern: '/employees/:id', page: 'employees/[id]'},
    TIMESHEET: { name: 'timesheet', pattern: '/timesheet/:id', page: 'timesheet/index'},
    VBMAPP: { name: 'vbmapp', pattern: '/kid/vbmapp/:id', page: 'kid/vbmapp/[id]'},
    POLLS: { name: 'poll_page', pattern: '/polls', page: 'polls'},
};