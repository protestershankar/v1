import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockApiService } from '../mockApiService';

export const useCommunity = () => {
    const queryClient = useQueryClient();

    const useBranches = () => {
        return useQuery({
            queryKey: ['community', 'branches'],
            queryFn: () => mockApiService.getBranches(),
        });
    };

    const useBranch = (slug) => {
        return useQuery({
            queryKey: ['community', 'branch', slug],
            queryFn: () => mockApiService.getBranch(slug),
            enabled: !!slug,
        });
    };

    const useGroups = (branchSlug) => {
        return useQuery({
            queryKey: ['community', 'groups', branchSlug],
            queryFn: () => mockApiService.getGroups(branchSlug),
        });
    };

    const useGroup = (groupId) => {
        return useQuery({
            queryKey: ['community', 'group', groupId],
            queryFn: () => mockApiService.getGroup(groupId),
            enabled: !!groupId,
        });
    };
    
    const useCreateGroup = () => {
        return useMutation({
            mutationFn: (data) => mockApiService.createGroup(data),
            onSuccess: (_, variables) => {
                queryClient.invalidateQueries({ queryKey: [ 'community', 'groups' ] });
            },
        });
    };

    const useLFGPosts = (branchSlug) => {
        return useQuery({
            queryKey: ['community', 'lfg', branchSlug],
            queryFn: () => mockApiService.getLFGPosts(branchSlug),
        });
    };

    const useCreateLFGPost = () => {
        return useMutation({
            mutationFn: (data) => mockApiService.createLFGPost(data),
            onSuccess: (_, variables) => {
                queryClient.invalidateQueries({ queryKey: [ 'community', 'lfg' ] });
            },
        });
    };

    const useEvents = (branchSlug) => {
        return useQuery({
            queryKey: ['community', 'events', branchSlug],
            queryFn: () => mockApiService.getEvents(branchSlug),
        });
    };

    const useChannels = (branchSlug) => {
        return useQuery({
            queryKey: ['community', 'channels', branchSlug],
            queryFn: () => mockApiService.getChannels(branchSlug),
            enabled: !!branchSlug,
        });
    };

    return {
        useBranches,
        useBranch,
        useGroups,
        useGroup,
        useCreateGroup,
        useLFGPosts,
        useCreateLFGPost,
        useEvents,
        useChannels
    };
};
