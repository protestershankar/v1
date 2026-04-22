import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import tournamentService from '../features/tournamentService';

export const useTournaments = (params = {}) => {
    return useQuery({
        queryKey: ['tournaments', params],
        queryFn: () => tournamentService.getTournaments(params),
    });
};

export const usePublicTournaments = useTournaments;

export const useTournament = (slug) => {
    return useQuery({
        queryKey: ['tournaments', slug],
        queryFn: () => tournamentService.getTournamentBySlug(slug),
        enabled: !!slug,
    });
};

export const useTournamentBracket = (slug) => {
    return useQuery({
        queryKey: ['tournaments', slug, 'bracket'],
        queryFn: () => tournamentService.getBracketData(slug),
        enabled: !!slug,
    });
};

export const useTournamentResults = (slug) => {
    return useQuery({
        queryKey: ['tournaments', slug, 'results'],
        queryFn: () => tournamentService.getResults(slug),
        enabled: !!slug,
    });
};

export const useRegisterTournament = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }) => tournamentService.register(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: [ 'tournaments', variables.id ] });
        },
    });
};

// Admin Mutations
export const useCreateTournament = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data) => tournamentService.createTournament(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ 'tournaments' ] });
        },
    });
};

export const useUpdateTournament = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }) => tournamentService.updateTournament(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: [ 'tournaments', variables.id ] });
            queryClient.invalidateQueries({ queryKey: [ 'tournaments' ] });
        },
    });
};

export const useDeleteTournament = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id) => tournamentService.deleteTournament(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ 'tournaments' ] });
        },
    });
};
