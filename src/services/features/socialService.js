import core from '@/services/api/core';
import { CORE } from '@/services/api/endpoints';

const socialService = {
    createPost: async (postData) => {
        const response = await core.post(CORE.SOCIAL.CREATE_POST, postData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response;
    },

    getFeed: async (params = {}) => {
        const response = await core.get(CORE.SOCIAL.FEED, { params });
        return response;
    },

    getUserPosts: async (username, params = {}) => {
        const response = await core.get(CORE.SOCIAL.USER_POSTS(username), { params });
        return response;
    },

    getSubProfilePosts: async (username, type, params = {}) => {
        const response = await core.get(CORE.SOCIAL.SUB_POSTS(username, type), { params });
        return response;
    },

    likePost: async (postId) => {
        const response = await core.post(CORE.SOCIAL.LIKE(postId));
        return response;
    },

    commentOnPost: async (postId, content) => {
        const response = await core.post(CORE.SOCIAL.COMMENT(postId), { content });
        return response;
    },

    deletePost: async (postId) => {
        const response = await core.delete(CORE.SOCIAL.DELETE_POST(postId));
        return response;
    },

    // Connections
    sendFriendRequest: async (userId) => {
        const response = await core.post(CORE.FRIENDS.REQUEST, { userId });
        return response;
    },

    respondToFriendRequest: async (requestId, status) => {
        const response = await core.put(CORE.FRIENDS.RESPOND(requestId), { status });
        return response;
    },

    getFriendsList: async () => {
        const response = await core.get(CORE.FRIENDS.LIST);
        return response;
    },

    followSubProfile: async (username, type) => {
        const response = await core.post(CORE.FOLLOW.FOLLOW(username, type));
        return response;
    },

    unfollowSubProfile: async (username, type) => {
        const response = await core.delete(CORE.FOLLOW.UNFOLLOW(username, type));
        return response;
    },
};

export default socialService;
