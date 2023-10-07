export const apiUrl = process.env.API_URL || '/api/v1';
export const apiHost = apiUrl.replace('/api/v1', '');
export const apiUrlTestingSystem = apiUrl.replace('/api/v1', '/testing_system/api');
export const apiHostTestingSystem = apiUrlTestingSystem.replace('/api', '');
export const backendOAuthUrl = process.env.BACKEND_OAUTH_URL || 'unienv_auth_start/';