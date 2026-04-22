import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import profileService from '@/services/features/profileService';

export const useProfile = () => {
    const queryClient = useQueryClient();

    // ── Queries ──

    const useMyProfile = () => {
        return useQuery({
            queryKey: ['profile', 'me'],
            queryFn: profileService.getMyProfile,
            staleTime: 5 * 60 * 1000,
        });
    };

    const useSubProfiles = () => {
        return useQuery({
            queryKey: ['profile', 'me', 'subs'],
            queryFn: profileService.getSubProfiles,
            staleTime: 10 * 60 * 1000,
        });
    };

    const useSubProfile = (type) => {
        return useQuery({
            queryKey: ['profile', 'me', 'sub', type],
            queryFn: () => profileService.getSubProfile(type),
            enabled: !!type,
        });
    };

    const usePublicProfile = (username, type = null) => {
        return useQuery({
            queryKey: type ? ['profile', 'public', username, type] : ['profile', 'public', username],
            queryFn: () => type 
                ? profileService.getPublicSub(username, type) 
                : profileService.getPublicMaster(username),
            enabled: !!username,
        });
    };

    // ── Mutations ──

    const useUpdateProfile = () => {
        return useMutation({
            mutationFn: profileService.updateMyProfile,
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['profile', 'me'] });
            },
        });
    };

    const useCreateSubProfile = () => {
        return useMutation({
            mutationFn: profileService.createSubProfile,
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['profile', 'me', 'subs'] });
            },
        });
    };

    const useUpdateSubProfile = (type) => {
        return useMutation({
            mutationFn: (data) => profileService.updateSubProfile(type, data),
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['profile', 'me', 'sub', type] });
                queryClient.invalidateQueries({ queryKey: ['profile', 'me', 'subs'] });
            },
        });
    };

    const useDeleteSubProfile = () => {
        return useMutation({
            mutationFn: profileService.deleteSubProfile,
            onSuccess: (_, type) => {
                queryClient.invalidateQueries({ queryKey: ['profile', 'me', 'subs'] });
                queryClient.removeQueries({ queryKey: ['profile', 'me', 'sub', type] });
            },
        });
    };

    return {
        useMyProfile,
        useSubProfiles,
        useSubProfile,
        usePublicProfile,
        useUpdateProfile,
        useCreateSubProfile,
        useUpdateSubProfile,
        useDeleteSubProfile,
    };
};
