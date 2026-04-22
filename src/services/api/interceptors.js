import { STORAGE_KEYS } from '@/shared/constants/storage';
import { handleMockFallback } from './mockFallback';

export const applyInterceptors = (client) => {
    // Request Interceptor
    client.interceptors.request.use(
        (config) => {
            const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error) => Promise.reject(error)
    );

    // Response Interceptor
    client.interceptors.response.use(
        (response) => {
            // Return nested data if it exists, otherwise return the response body
            return response.data;
        },
        async (error) => {
            const { config, response } = error;
            
            // If backend is offline or returns error, try mock fallback
            if (!response || response.status >= 500 || response.status === 404) {
                try {
                    const mockData = await handleMockFallback(
                        config.method,
                        config.url.replace(config.baseURL, ''),
                        config.data,
                        config.params
                    );
                    if (mockData) return mockData;
                } catch (fallbackError) {
                    console.error('Mock fallback failed:', fallbackError);
                }
            }

            if (response?.status === 401) {
                window.dispatchEvent(new Event('gz-logout'));
            }
            return Promise.reject(error);
        }
    );

    return client;
};
