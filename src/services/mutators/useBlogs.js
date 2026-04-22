import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import blogsService from '../features/blogsService';

export const useBlogs = (params = {}) => {
    return useQuery({
        queryKey: ['blogs', params],
        queryFn: () => blogsService.getBlogs(params),
    });
};

export const useBlog = (slug) => {
    return useQuery({
        queryKey: ['blogs', slug],
        queryFn: () => blogsService.getBlogBySlug(slug),
        enabled: !!slug,
    });
};

export const useBlogCategories = () => {
    return useQuery({
        queryKey: ['blogs', 'categories'],
        queryFn: () => blogsService.getCategories(),
    });
};

// Admin Mutations
export const useCreateBlog = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data) => blogsService.createBlog(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ 'blogs' ] });
        },
    });
};

export const useUpdateBlog = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }) => blogsService.updateBlog(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: [ 'blogs', variables.id ] });
            queryClient.invalidateQueries({ queryKey: [ 'blogs' ] });
        },
    });
};

export const useDeleteBlog = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id) => blogsService.deleteBlog(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ 'blogs' ] });
        },
    });
};
