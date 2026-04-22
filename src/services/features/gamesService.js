import cms from '@/services/api/cms';
import { CMS } from '@/services/api/endpoints';

const gamesService = {
    getGames: async (params = {}) => {
        const response = await cms.get(CMS.GAMES.LIST, { params });
        return response;
    },

    getGameBySlug: async (slug) => {
        const response = await cms.get(CMS.GAMES.BY_SLUG(slug));
        return response;
    },

    getFeaturedGames: async () => {
        const response = await cms.get(CMS.GAMES.FEATURED);
        return response;
    },

    searchGames: async (query) => {
        const response = await cms.get(CMS.GAMES.SEARCH, { params: { q: query } });
        return response;
    },

    // Admin / CRUD
    createGame: async (gameData) => {
        const response = await cms.post(CMS.GAMES.CREATE, gameData);
        return response;
    },

    updateGame: async (id, gameData) => {
        const response = await cms.put(CMS.GAMES.UPDATE(id), gameData);
        return response;
    },

    deleteGame: async (id) => {
        const response = await cms.delete(CMS.GAMES.DELETE(id));
        return response;
    },

    uploadMedia: async (id, formData) => {
        const response = await cms.post(CMS.GAMES.UPLOAD_MEDIA(id), formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response;
    },

    updateStatus: async (id, status) => {
        const response = await cms.put(CMS.GAMES.STATUS(id), { status });
        return response;
    },
};

export default gamesService;
