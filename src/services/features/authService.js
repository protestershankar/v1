import core from '@/services/api/core';
import { CORE } from '@/services/api/endpoints';

const authService = {
    login: async (credentials) => {
        const response = await core.post(CORE.AUTH.LOGIN, credentials);
        return response;
    },

    register: async (userData) => {
        const response = await core.post(CORE.AUTH.REGISTER, userData);
        return response;
    },

    logout: async () => {
        const response = await core.post(CORE.AUTH.LOGOUT);
        return response;
    },

    verifyEmail: async (token) => {
        const response = await core.post(CORE.AUTH.VERIFY_EMAIL, { token });
        return response;
    },

    forgotPassword: async (email) => {
        const response = await core.post(CORE.AUTH.FORGOT_PASSWORD, { email });
        return response;
    },

    resetPassword: async (token, password) => {
        const response = await core.post(CORE.AUTH.RESET_PASSWORD, { token, password });
        return response;
    },
};

export default authService;
