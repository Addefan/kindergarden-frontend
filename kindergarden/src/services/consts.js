export const apiUrl = import.meta.env.API_URL || "https://ds.ya.uenv.ru/api/v1";
export const apiHost = apiUrl.replace("/api/v1", "");
// TODO зачем 2 переменных для системы тестирования?
// TODO переименовать переменные в UPPER_CASE и назвать TESTING_SYSTEM_API_URL...
export const apiUrlTestingSystem = apiUrl.replace("/api/v1", "/testing_system/api");
export const apiHostTestingSystem = apiUrlTestingSystem.replace("/api", "");
export const backendOAuthUrl = import.meta.env.BACKEND_OAUTH_URL || "unienv_auth_start/";
