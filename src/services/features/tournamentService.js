import core from '@/services/api/core';
import { CORE } from '@/services/api/endpoints';

const tournamentService = {
    getTournaments: async (params = {}) => {
        const response = await core.get(CORE.TOURNAMENTS.LIST, { params });
        return response;
    },

    getTournamentBySlug: async (slug) => {
        const response = await core.get(CORE.TOURNAMENTS.BY_SLUG(slug));
        return response;
    },

    getBracketData: async (slug) => {
        const response = await core.get(CORE.TOURNAMENTS.BRACKET(slug));
        return response;
    },

    getResults: async (slug) => {
        const response = await core.get(CORE.TOURNAMENTS.RESULTS(slug));
        return response;
    },

    register: async (id, registrationData) => {
        const response = await core.post(CORE.TOURNAMENTS.REGISTER(id), registrationData);
        return response;
    },

    // Admin / CRUD
    createTournament: async (tournamentData) => {
        const response = await core.post(CORE.TOURNAMENTS.CREATE, tournamentData);
        return response;
    },

    updateTournament: async (id, tournamentData) => {
        const response = await core.put(CORE.TOURNAMENTS.UPDATE(id), tournamentData);
        return response;
    },

    updateBracket: async (id, bracketData) => {
        const response = await core.put(CORE.TOURNAMENTS.UPDATE_BRACKET(id), bracketData);
        return response;
    },

    generateBracket: async (id) => {
        const response = await core.post(CORE.TOURNAMENTS.GENERATE_BRACKET(id));
        return response;
    },

    deleteTournament: async (id) => {
        const response = await core.delete(CORE.TOURNAMENTS.DELETE(id));
        return response;
    },
};

export default tournamentService;
