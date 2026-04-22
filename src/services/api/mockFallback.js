import { MOCK_MASTER_PROFILE, MOCK_SUB_PROFILES, MOCK_PUBLIC_PROFILES, MOCK_FRIENDS, MOCK_SKILLS, MOCK_PROJECTS } from '@/shared/data/profileData';
import { MOCK_CONVERSATIONS, MOCK_MESSAGES, generateMockMessages } from '@/shared/data/messagesData';
import { MOCK_NOTIFICATIONS } from '@/shared/data/notificationsData';
import { MOCK_TOURNAMENTS, MOCK_BRACKETS, MOCK_RESULTS } from '@/shared/data/tournamentData';
import { COMMUNITY_BRANCHES, MOCK_CHANNELS, MOCK_MESSAGES as MOCK_COMMUNITY_MSGS, MOCK_GROUPS, MOCK_LFG_POSTS, MOCK_SHOWCASE, MOCK_COMMUNITY_EVENTS } from '@/shared/data/communityData';
import { mockApiService } from '@/services/mockApiService';

/**
 * MOCK FALLBACK HANDLER
 * Handles API requests by returning mock data when the real backend is unreachable.
 */
export const handleMockFallback = async (method, url, data, params) => {
    console.warn(`[Gzone Mock] Falling back to mock data for: ${method.toUpperCase()} ${url}`);

    // --- PROFILES ---
    if (url === '/profiles/me') return MOCK_MASTER_PROFILE;
    if (url === '/profiles/me/sub') return MOCK_SUB_PROFILES;
    if (url.startsWith('/profiles/me/sub/')) {
        const type = url.split('/').pop();
        const sub = MOCK_SUB_PROFILES.find(p => p.type === type) || MOCK_SUB_PROFILES[0];
        // Join with skills and projects
        const skills = MOCK_SKILLS.filter(s => s.sub_profile_id === sub.id).map(s => ({
            id: s.id,
            name: s.name,
            category: s.category,
            level: s.skill_level,
            verified: s.verified
        }));
        const projects = MOCK_PROJECTS.filter(p => p.sub_profile_id === sub.id);
        
        return { 
            ...sub, 
            skills, 
            projects,
            bio: sub.about, // mapping for UI
            rank: 'ELITE_OPERATOR',
            trust_level: 9.2,
            is_verified: true
        };
    }
    if (url.startsWith('/profiles/') && !url.includes('/sub/')) {
        const username = url.split('/').pop();
        const pub = MOCK_PUBLIC_PROFILES.find(p => p.username === username) || MOCK_PUBLIC_PROFILES[0];
        return { 
            ...pub, 
            bio: pub.about,
            reputation_score: 840,
            trust_level: 8.8,
            sub_profiles: MOCK_SUB_PROFILES // Simulating that they have these
        };
    }

    // --- SOCIAL & FEED ---
    if (url === '/posts/feed') {
        return { 
            data: [
                { id: 1, author: 'Artisan_Flux', shard: 'art', content: "Just finalized the environment shaders for the new Gzone Hub.", likes: 124, comments: 42, time: '2H AGO', image: 'https://picsum.photos/1200/600?random=11' },
                { id: 2, author: 'Sync_Master', shard: 'dev', content: "Exploring the edge cases of the new Truth Protocol.", likes: 89, comments: 15, time: '5H AGO' },
                { id: 3, author: 'Rapid_Fire', shard: 'esports', content: "Top 0.1% for the third cycle in a row.", likes: 450, comments: 112, time: '12H AGO', image: 'https://picsum.photos/1200/600?random=22' },
            ],
            next_page: null 
        };
    }
    if (url.includes('/posts/') && url.includes('/user/')) {
        return {
            data: [
                { id: 101, author: 'ArchitectNode', shard: 'dev', content: "Building the future of gaming identity. One shard at a time.", likes: 45, comments: 12, time: '1D AGO' },
                { id: 102, author: 'ArchitectNode', shard: 'dev', content: "Just integrated the new mock fallback layer. Dev environment is now fully self-contained.", likes: 120, comments: 34, time: '3D AGO' },
            ],
            next_page: null
        };
    }

    // --- MESSAGES ---
    if (url === '/messages') return MOCK_CONVERSATIONS;
    if (url.startsWith('/messages/')) {
        const userId = url.split('/').pop();
        return { data: MOCK_MESSAGES[userId] || generateMockMessages(20) };
    }

    // --- FRIENDS ---
    if (url === '/friends') return MOCK_FRIENDS;

    // --- NOTIFICATIONS ---
    if (url === '/notifications') return MOCK_NOTIFICATIONS;

    // --- COMMUNITY ---
    if (url === '/community/branches') return COMMUNITY_BRANCHES;
    if (url.startsWith('/community/') && url.endsWith('/messages')) {
        return { data: MOCK_COMMUNITY_MSGS };
    }
    if (url.includes('/groups')) return { data: MOCK_GROUPS };
    if (url.includes('/showcase')) return { data: MOCK_SHOWCASE };
    if (url.includes('/lfg')) return { data: MOCK_LFG_POSTS };
    if (url.includes('/events')) return { data: MOCK_COMMUNITY_EVENTS };

    // --- TOURNAMENTS ---
    if (url === '/tournaments') return MOCK_TOURNAMENTS;
    if (url.startsWith('/tournaments/')) {
        const slug = url.split('/').pop();
        if (url.endsWith('/bracket')) return { data: MOCK_BRACKETS[slug] || [] };
        if (url.endsWith('/results')) return { data: MOCK_RESULTS[slug] || [] };
        return MOCK_TOURNAMENTS.find(t => t.slug === slug) || MOCK_TOURNAMENTS[0];
    }

    // --- CMS (GAMES & BLOGS) ---
    if (url.includes('/cms/games/featured')) return mockApiService.getPublicGames(true);
    
    // Individual Game match (e.g., /cms/games/valorant or /cms/games/101)
    if (url.match(/\/cms\/games\/[^/]+$/)) {
        const slugOrId = url.split('/').pop();
        const allGames = await mockApiService.getAllGames();
        return allGames.find(g => g.slug === slugOrId || g.id.toString() === slugOrId) || allGames[0];
    }
    
    // Individual Blog match (e.g., /cms/blogs/post-slug)
    if (url.match(/\/cms\/blogs\/[^/]+$/)) {
        const slugOrId = url.split('/').pop();
        const allBlogs = await mockApiService.getAllBlogs();
        return allBlogs.find(b => b.slug === slugOrId || b.id.toString() === slugOrId) || allBlogs[0];
    }

    if (url.includes('/cms/games')) return mockApiService.getAllGames();
    if (url.includes('/cms/blogs')) return mockApiService.getAllBlogs();

    // --- COMPANIES ---
    if (url === '/companies/me' || url.includes('/companies/neon-studios')) {
        return { 
            id: 'c1', name: 'NeonStudios', slug: 'neon-studios', type: 'AAA_STUDIO', location: 'Tokyo, JP', 
            website: 'https://neonstudios.io', is_verified: true, verified_hires: 14, 
            description: 'Independent AAA studio focused on high-performance multiplayer engine tech and narrative systems.',
            shipped_titles: ['CHRONO_SHARD', 'ELDER_COVENANT'],
            mission: 'Democratizing AAA execution through verifiable skill telemetry.'
        };
    }
    if (url.includes('/roles')) return [
        { id: 1, title: 'UI Systems Architect', level: 'EXPERT', location: 'Remote', skills: ['React', 'UE5', 'Tailwind'], salary: '$120k - $180k' },
        { id: 2, title: 'Network Engine Lead', level: 'SENIOR', location: 'Hybrid', skills: ['C++', 'Go', 'WebRTC'], salary: 'Competitive' },
    ];
    if (url.includes('/team')) return [
        { username: 'FluxNode', role: 'Founder' },
        { username: 'SarahArt', role: 'Art Director' },
        { username: 'PixelDev', role: 'Lead Architect' },
    ];

    // --- ADMIN / VERIFICATION ---
    if (url === '/verification/pending') return [
        { id: 'VRF-4001', user: 'AlexRiver', domain: 'Dev', skill: 'UE5 C++', evidence: 'Github Repo', timestamp: '2h ago' },
        { id: 'VRF-4002', user: 'SarahCraft', domain: 'Art', skill: '3D Modeling', evidence: 'ArtStation', timestamp: '5h ago' },
    ];
};
