export const apiUrl = process.env.API_URL || 'http://api-ds.a.uenv.ru/api/v1';
export const apiHost = apiUrl.replace('/api/v1', '');
export const apiUrlTestingSystem = apiUrl.replace('/api/v1', '/testing_system/api');
export const apiHostTestingSystem = apiUrlTestingSystem.replace('/api', '');
