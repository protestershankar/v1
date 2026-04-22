import core from '@/services/api/core';
import { CORE } from '@/services/api/endpoints';

const communityService = {
    getBranches: async () => {
        const response = await core.get(CORE.COMMUNITY.BRANCHES);
        return response;
    },

    getBranchDetail: async (slug) => {
        const response = await core.get(CORE.COMMUNITY.BRANCH(slug));
        return response;
    },

    getChannelDetail: async (branch, channel) => {
        const response = await core.get(CORE.COMMUNITY.CHANNEL(branch, channel));
        return response;
    },

    getMessageHistory: async (branch, channel, params = {}) => {
        const response = await core.get(CORE.COMMUNITY.MESSAGES(branch, channel), { params });
        return response;
    },

    // Groups
    getGroupsInBranch: async (branch) => {
        const response = await core.get(CORE.COMMUNITY.GROUPS(branch));
        return response;
    },

    getGroupDetail: async (id) => {
        const response = await core.get(CORE.COMMUNITY.GROUP(id));
        return response;
    },

    joinGroup: async (id) => {
        const response = await core.post(CORE.COMMUNITY.GROUP_JOIN(id));
        return response;
    },

    leaveGroup: async (id) => {
        const response = await core.delete(CORE.COMMUNITY.GROUP_LEAVE(id));
        return response;
    },

    getGroupMessages: async (id, params = {}) => {
        const response = await core.get(CORE.COMMUNITY.GROUP_MESSAGES(id), { params });
        return response;
    },

    // Specialized Feeds
    getShowcaseFeed: async (branch, params = {}) => {
        const response = await core.get(CORE.COMMUNITY.SHOWCASE(branch), { params });
        return response;
    },

    getLFGBoard: async (branch, params = {}) => {
        const response = await core.get(CORE.COMMUNITY.LFG(branch), { params });
        return response;
    },

    getCommunityEvents: async (branch, params = {}) => {
        const response = await core.get(CORE.COMMUNITY.EVENTS(branch), { params });
        return response;
    },

    // User Presence
    getJoinedCommunities: async () => {
        const response = await core.get(CORE.COMMUNITY.MY_JOINED);
        return response;
    },

    getMyCommunityActivity: async () => {
        const response = await core.get(CORE.COMMUNITY.MY_ACTIVITY);
        return response;
    },
};

export default communityService;
