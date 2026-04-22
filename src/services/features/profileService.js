import core from '@/services/api/core';
import { CORE } from '@/services/api/endpoints';

const profileService = {
    // Current User Identity
    getMyProfile: async () => {
        const response = await core.get(CORE.PROFILE.ME);
        return response;
    },

    updateMyProfile: async (profileData) => {
        const response = await core.put(CORE.PROFILE.ME_UPDATE, profileData);
        return response;
    },

    // Sub-Profile Management
    getSubProfiles: async () => {
        const response = await core.get(CORE.PROFILE.SUB_LIST);
        return response;
    },

    createSubProfile: async (subProfileData) => {
        const response = await core.post(CORE.PROFILE.SUB_CREATE, subProfileData);
        return response;
    },

    getSubProfile: async (type) => {
        const response = await core.get(CORE.PROFILE.SUB_BY_TYPE(type));
        return response;
    },

    updateSubProfile: async (type, subProfileData) => {
        const response = await core.put(CORE.PROFILE.SUB_UPDATE(type), subProfileData);
        return response;
    },

    deleteSubProfile: async (type) => {
        const response = await core.delete(CORE.PROFILE.SUB_DELETE(type));
        return response;
    },

    // Public Profile Retrieval
    getPublicMaster: async (username) => {
        const response = await core.get(CORE.PROFILE.PUBLIC_MASTER(username));
        return response;
    },

    getPublicSub: async (username, type) => {
        const response = await core.get(CORE.PROFILE.PUBLIC_SUB(username, type));
        return response;
    },

    // Domain Data
    getSkills: async (type) => {
        const response = await core.get(CORE.PROFILE.SKILLS(type));
        return response;
    },

    addSkill: async (type, skillData) => {
        const response = await core.post(CORE.PROFILE.SKILL_ADD(type), skillData);
        return response;
    },

    deleteSkill: async (type, skillId) => {
        const response = await core.delete(CORE.PROFILE.SKILL_DELETE(type, skillId));
        return response;
    },

    getProjects: async (type) => {
        const response = await core.get(CORE.PROFILE.PROJECTS(type));
        return response;
    },

    addProject: async (type, projectData) => {
        const response = await core.post(CORE.PROFILE.PROJECT_ADD(type), projectData);
        return response;
    },

    updateProject: async (type, projectId, projectData) => {
        const response = await core.put(CORE.PROFILE.PROJECT_UPDATE(type, projectId), projectData);
        return response;
    },

    deleteProject: async (type, projectId) => {
        const response = await core.delete(CORE.PROFILE.PROJECT_DELETE(type, projectId));
        return response;
    },
};

export default profileService;
