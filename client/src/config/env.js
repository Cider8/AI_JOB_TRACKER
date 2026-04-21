/**
 * Public env values injected by Vite from client/.env (only variables prefixed with VITE_).
 * See vite.config.js (loadEnv).
 */
export const env = {
  apiBaseUrl:
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
};
