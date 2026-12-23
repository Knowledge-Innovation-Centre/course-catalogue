// Base URL of the QualityLink backend API. Empty string = same origin as the frontend.
export const API_BASE_URL: string = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '');

// Interactive documentation (Swagger UI) of the backend's public API.
export const API_DOCS_URL = `${API_BASE_URL}/api/v1/docs`;
