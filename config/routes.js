module.exports = {
    HOME: { name: 'home', pattern: '/', page: 'index' },
    LOGIN: { name: 'login', pattern: '/auth/login', page: 'auth/login' },
    SIGN_UP: { name: 'signup', pattern: '/auth/signup', page: 'auth/signup' },
    DASHBOARD: { name: 'dashboard', pattern: '/dashboard', page: 'Dashboard'},
    KID: { name: 'kid', pattern: '/kid/:id', page: 'kid/index'},
    KIDS_GROUPS: { name: 'kids_groups', pattern: '/kids/groups', page: 'kids/groups'},
    EMPLOYEES_DASHBOARD: { name: 'employees_dashboard', pattern: '/employees/dashboard', page: 'employees/dashboard'},
    EMPLOYEES_PROFILE: { name: 'employees_profile', pattern: '/employees/:id', page: 'employees/[id]'},
    PARENT_PROFILE: { name: 'parent', pattern: '/parent', page: '/parent'},
    TIMESHEET: { name: 'timesheet', pattern: '/timesheet/:id', page: 'timesheet/index'},
    VBMAPP: { name: 'vbmapp', pattern: '/kid/:id/vbmapp', page: 'kid/[id]/vbmapp'},
    POLLS: { name: 'poll_page', pattern: '/polls', page: 'polls'},
};