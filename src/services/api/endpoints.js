/**
 * API ENDPOINTS REGISTRY
 * ──────────────────────────────────────────────────────────────────
 * Single source of truth for every backend route.
 *
 * Two backends:
 *   CORE  → FastAPI  (auth, users, profiles, social, community, tournaments)
 *   CMS   → Golang   (games content, blogs content, media uploads, admin analytics)
 *
 * Usage:
 *   import { CORE, CMS } from '@/services/api/endpoints';
 *   coreClient.get(CORE.PROFILE.ME)
 *   cmsClient.get(CMS.BLOGS.LIST)
 */

export const CORE = {
    // ── Auth ────────────────────────────────────────────────────────
    AUTH: {
        LOGIN:          '/auth/login',
        REGISTER:       '/auth/register',
        LOGOUT:         '/auth/logout',
        REFRESH:        '/auth/refresh',
        VERIFY_EMAIL:   '/auth/verify-email',
        FORGOT_PASSWORD:'/auth/forgot-password',
        RESET_PASSWORD: '/auth/reset-password',
    },

    // ── Users ───────────────────────────────────────────────────────
    USER: {
        ME:             '/users/me',
        BY_USERNAME:    (username) => `/users/u/${username}`,
        UPDATE:         '/users/me',
        AVATAR:         '/users/me/avatar',
    },

    // ── Profiles (Master + Sub-Profiles) ──────────────────────────
    PROFILE: {
        // My Identity
        ME:             '/profiles/me',
        ME_UPDATE:      '/profiles/me',
        SUB_LIST:       '/profiles/me/sub',
        SUB_CREATE:     '/profiles/me/sub',
        SUB_BY_TYPE:    (type) => `/profiles/me/sub/${type}`,
        SUB_UPDATE:     (type) => `/profiles/me/sub/${type}`,
        SUB_DELETE:     (type) => `/profiles/me/sub/${type}`,

        // Public Profiles
        PUBLIC_MASTER:  (username) => `/profiles/${username}`,
        PUBLIC_SUB:     (username, type) => `/profiles/${username}/${type}`,

        // Domain-specific data
        SKILLS:         (type) => `/profiles/me/sub/${type}/skills`,
        SKILL_ADD:      (type) => `/profiles/me/sub/${type}/skills`,
        SKILL_DELETE:   (type, id) => `/profiles/me/sub/${type}/skills/${id}`,
        PROJECTS:       (type) => `/profiles/me/sub/${type}/projects`,
        PROJECT_ADD:    (type) => `/profiles/me/sub/${type}/projects`,
        PROJECT_UPDATE: (type, id) => `/profiles/me/sub/${type}/projects/${id}`,
        PROJECT_DELETE: (type, id) => `/profiles/me/sub/${type}/projects/${id}`,
    },

    // ── Skill Verification ─────────────────────────────────────────────
    VERIFICATION: {
        REQUEST:      (type, skillId) => `/profiles/me/sub/${type}/skills/${skillId}/verify`,
        LIST_PENDING: '/admin/verifications',
        DETAIL:       (id) => `/admin/verifications/${id}`,
        DECIDE:       (id) => `/admin/verifications/${id}/decide`,
    },

    // ── Trust Score ───────────────────────────────────────────────────
    TRUST: {
        MY_SCORE:     '/trust/me',
        HISTORY:      '/trust/me/history',
        ADMIN_ADJUST: (userId) => `/admin/users/${userId}/trust`,
    },

    // ── Social & Activity ──────────────────────────────────────────
    SOCIAL: {
        CREATE_POST:    '/posts',
        FEED:           '/posts/feed',
        USER_POSTS:     (username) => `/posts/user/${username}`,
        SUB_POSTS:      (username, type) => `/posts/user/${username}/${type}`,
        LIKE:           (id) => `/posts/${id}/like`,
        COMMENT:        (id) => `/posts/${id}/comment`,
        DELETE_POST:    (id) => `/posts/${id}`,
    },

    // ── Connections ────────────────────────────────────────────────
    FRIENDS: {
        REQUEST:        '/friends/request',
        RESPOND:        (id) => `/friends/request/${id}`,
        LIST:           '/friends',
    },

    FOLLOW: {
        FOLLOW:         (username, type) => `/follow/${username}/${type}`,
        UNFOLLOW:       (username, type) => `/follow/${username}/${type}`,
    },

    // ── Direct Messages ───────────────────────────────────────────
    MESSAGES: {
        LIST:           '/messages',
        CONVERSATION:   (userId) => `/messages/${userId}`,
        SEND:           (userId) => `/messages/${userId}`,
    },

    // ── Community ─────────────────────────────────────────────────
    COMMUNITY: {
        BRANCHES:       '/community/branches',
        BRANCH:         (slug) => `/community/${slug}`,
        CHANNEL:        (branch, channel) => `/community/${branch}/${channel}`,
        MESSAGES:       (branch, channel) => `/community/${branch}/${channel}/messages`,
        
        GROUPS:         (branch) => `/community/${branch}/groups`,
        GROUP:          (id) => `/community/groups/${id}`,
        GROUP_JOIN:     (id) => `/community/groups/${id}/join`,
        GROUP_LEAVE:    (id) => `/community/groups/${id}/leave`,
        GROUP_MESSAGES: (id) => `/community/groups/${id}/messages`,
        
        SHOWCASE:       (branch) => `/community/${branch}/showcase`,
        LFG:            (branch) => `/community/${branch}/lfg`,
        EVENTS:         (branch) => `/community/${branch}/events`,

        MY_JOINED:      '/community/me/joined',
        MY_ACTIVITY:    '/community/me/activity',
    },

    // ── LFG ──────────────────────────────────────────────────────────
    LFG: {
        LIST:         (branch) => `/community/${branch}/lfg`,
        CREATE:       (branch) => `/community/${branch}/lfg`,
        DETAIL:       (branch, id) => `/community/${branch}/lfg/${id}`,
        RENEW:        (branch, id) => `/community/${branch}/lfg/${id}/renew`,
        DELETE:       (branch, id) => `/community/${branch}/lfg/${id}`,
    },

    // ── Showcase ─────────────────────────────────────────────────────
    SHOWCASE: {
        LIST:         (branch) => `/community/${branch}/showcase`,
        CREATE:       (branch) => `/community/${branch}/showcase`,
        FEATURE:      (branch, id) => `/admin/community/${branch}/showcase/${id}/feature`,
    },

    // ── Events ───────────────────────────────────────────────────────
    EVENTS: {
        LIST:         (branch) => `/community/${branch}/events`,
        CREATE:       (branch) => `/community/${branch}/events`,
        RSVP:         (branch, id) => `/community/${branch}/events/${id}/rsvp`,
        APPROVE:      (id) => `/admin/community/events/${id}/approve`,
    },

    // ── Tournaments & Events ─────────────────────────────────────
    TOURNAMENTS: {
        LIST:           '/tournaments',
        BY_SLUG:        (slug) => `/tournaments/${slug}`,
        BRACKET:        (slug) => `/tournaments/${slug}/bracket`,
        RESULTS:        (slug) => `/tournaments/${slug}/results`,
        REGISTER:       (id) => `/tournaments/${id}/register`,
        REGISTRATIONS:  (id) => `/tournaments/${id}/registrations`,
        
        // Admin tournament management
        CREATE:         '/tournaments',
        UPDATE:         (id) => `/tournaments/${id}`,
        UPDATE_BRACKET: (id) => `/tournaments/${id}/bracket`,
        GENERATE_BRACKET:(id) => `/tournaments/${id}/bracket/generate`,
        DELETE:         (id) => `/tournaments/${id}`,
        SPONSORS:       '/sponsors',
    },

    // ── Company ──────────────────────────────────────────────────
    COMPANY: {
        LIST:           '/companies',
        BY_SLUG:        (slug) => `/companies/${slug}`,
        ME:             '/companies/me',
        CREATE:         '/companies',
        UPDATE:         (id) => `/companies/${id}`,
        MEMBERS:        (id) => `/companies/${id}/members`,
        MEMBER_ADD:     (id) => `/companies/${id}/members`,
        MEMBER_REMOVE:  (id, userId) => `/companies/${id}/members/${userId}`,
        OPPORTUNITIES:  (id) => `/companies/${id}/opportunities`,
        TALENT_POOL:    (slug) => `/companies/${slug}/talent`,
        TEAM:           (slug) => `/companies/${slug}/team`,
        OPEN_ROLES:     (slug) => `/companies/${slug}/roles`,
        ANALYTICS:      (slug) => `/companies/${slug}/analytics`,
    },

    // ── Admin: Core ─────────────────────────────────────────────────
    ADMIN: {
        USERS:          '/admin/users',
        USER_DETAIL:    (id) => `/admin/users/${id}`,
        USER_SUSPEND:   (id) => `/admin/users/${id}/suspend`,
        USER_BAN:       (id) => `/admin/users/${id}/ban`,
        USER_EXPORT:    (id) => `/admin/users/${id}/export`,
        COMPANIES:      '/admin/companies',
        COMPANY_VERIFY: (id) => `/admin/companies/${id}/verify`,
        COMM_BRANCHES:  '/admin/community/branches',
        COMM_BRANCH:    (slug) => `/admin/community/branches/${slug}`,
        COMM_MODQUEUE:  '/admin/community/moderation',
        COMM_ANALYTICS: '/admin/community/analytics',
        GROUPS:         '/admin/community/groups',
        EVENTS_QUEUE:   '/admin/community/events',
    },

    // ── Progression ──────────────────────────────────────────────────
    XP: {
        MY_STATS:     '/xp/me',
        LEADERBOARD:  '/xp/leaderboard',
    },

    // ── Notifications ─────────────────────────────────────────────
    NOTIFICATIONS: {
        LIST:           '/notifications',
        MARK_READ:      (id) => `/notifications/${id}/read`,
        MARK_ALL_READ:  '/notifications/read-all',
    },
};

export const CMS = {
    // ── Games CMS ────────────────────────────────────────────────
    GAMES: {
        LIST:           '/cms/games',
        BY_SLUG:        (slug) => `/cms/games/${slug}`,
        FEATURED:       '/cms/games/featured',
        SEARCH:         '/cms/games/search',
        CREATE:         '/cms/games',
        UPDATE:         (id) => `/cms/games/${id}`,
        DELETE:         (id) => `/cms/games/${id}`,
        UPLOAD_MEDIA:   (id) => `/cms/games/${id}/media`,
        STATUS:         (id) => `/cms/games/${id}/status`,
    },

    // ── Blogs CMS ────────────────────────────────────────────────
    BLOGS: {
        LIST:           '/cms/blogs',
        BY_SLUG:        (slug) => `/cms/blogs/${slug}`,
        CATEGORIES:     '/cms/blogs/categories',
        CREATE:         '/cms/blogs',
        UPDATE:         (id) => `/cms/blogs/${id}`,
        DELETE:         (id) => `/cms/blogs/${id}`,
    },

    // ── Admin Utilities ───────────────────────────────────────────
    ADMIN: {
        STATS:          '/admin/stats',
        USERS:          '/admin/users',
        USER:           (id) => `/admin/users/${id}`,
        MEDIA:          '/admin/media',
        LOGS:           '/admin/logs',
    },
};
