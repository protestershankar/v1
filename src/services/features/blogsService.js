import cms from '@/services/api/cms';
import { CMS } from '@/services/api/endpoints';

const blogsService = {
    getBlogs: async (params = {}) => {
        const response = await cms.get(CMS.BLOGS.LIST, { params });
        return response;
    },

    getBlogBySlug: async (slug) => {
        const response = await cms.get(CMS.BLOGS.BY_SLUG(slug));
        return response;
    },

    getCategories: async () => {
        const response = await cms.get(CMS.BLOGS.CATEGORIES);
        return response;
    },

    // Admin / CRUD
    createBlog: async (blogData) => {
        const response = await cms.post(CMS.BLOGS.CREATE, blogData);
        return response;
    },

    updateBlog: async (id, blogData) => {
        const response = await cms.put(CMS.BLOGS.UPDATE(id), blogData);
        return response;
    },

    deleteBlog: async (id) => {
        const response = await cms.delete(CMS.BLOGS.DELETE(id));
        return response;
    },
};

export default blogsService;
