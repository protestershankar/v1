import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import gamesService from '../features/gamesService';

export const useGames = (params = {}) => {
    return useQuery({
        queryKey: ['games', params],
        queryFn: () => gamesService.getGames(params),
    });
};

export const useGame = (slug) => {
    return useQuery({
        queryKey: ['games', slug],
        queryFn: () => gamesService.getGameBySlug(slug),
        enabled: !!slug,
    });
};

export const useFeaturedGames = () => {
    return useQuery({
        queryKey: ['games', 'featured'],
        queryFn: () => gamesService.getFeaturedGames(),
    });
};

export const useSearchGames = (query) => {
    return useQuery({
        queryKey: ['games', 'search', query],
        queryFn: () => gamesService.searchGames(query),
        enabled: query?.length >= 2,
    });
};

// Admin Mutations
export const useCreateGame = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data) => gamesService.createGame(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ 'games' ] });
        },
    });
};

export const useUpdateGame = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }) => gamesService.updateGame(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: [ 'games', variables.id ] });
            queryClient.invalidateQueries({ queryKey: [ 'games' ] });
        },
    });
};

export const useDeleteGame = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id) => gamesService.deleteGame(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ 'games' ] });
        },
    });
};

export const useUploadGameMedia = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, formData }) => gamesService.uploadMedia(id, formData),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: [ 'games', variables.id ] });
        },
    });
};
