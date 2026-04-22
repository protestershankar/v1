import { Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '@/shared/components/ProtectedRoute';

// Admin layout
import AdminLayout from '@/features/admin/components/AdminLayout';

// Core pages
import AdminDashboard from '@/features/admin/pages/Dashboard';

// Games
import GamesManagement from '@/features/admin/pages/GamesManagement';
import GameCreate from '@/features/admin/pages/GameCreate';
import GameEdit from '@/features/admin/pages/GameEdit';

// Blogs
import BlogsManagement from '@/features/admin/pages/BlogsManagement';
import BlogCreate from '@/features/admin/pages/BlogCreate';
import BlogEdit from '@/features/admin/pages/BlogEdit';

// Tournaments
import TournamentsManagement from '@/features/admin/pages/TournamentsManagement';
import TournamentCreate from '@/features/admin/pages/TournamentCreate';
import TournamentEdit from '@/features/admin/pages/TournamentEdit';
import TournamentRegistrations from '@/features/admin/pages/TournamentRegistrations';
import TournamentBrackets from '@/features/admin/pages/TournamentBrackets';
import TournamentResults from '@/features/admin/pages/TournamentResults';

// Users, Community, Sponsors, Verification
import UsersManagement from '@/features/admin/pages/UsersManagement';
import UserDetail from '@/features/admin/pages/UserDetail';
import CommunityManagement from '@/features/admin/pages/CommunityManagement';
import SponsorsManagement from '@/features/admin/pages/SponsorsManagement';
import VerificationQueue from '@/features/admin/pages/VerificationQueue';

// Media, Analytics, Settings, Logs, Monitoring
import MediaLibrary from '@/features/admin/pages/MediaLibrary';
import Analytics from '@/features/admin/pages/Analytics';
import AdminSettings from '@/features/admin/pages/AdminSettings';
import AuditLogs from '@/features/admin/pages/AuditLogs';
import SystemMonitoring from '@/features/admin/pages/SystemMonitoring';

const AdminRoutes = () => (
    <>
        <Route element={<ProtectedRoute adminOnly />}>
            <Route element={<AdminLayout />}>
                <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />

                {/* Games */}
                <Route path="/admin/games" element={<GamesManagement />} />
                <Route path="/admin/games/create" element={<GameCreate />} />
                <Route path="/admin/games/:id/edit" element={<GameEdit />} />

                {/* Blogs */}
                <Route path="/admin/blogs" element={<BlogsManagement />} />
                <Route path="/admin/blogs/create" element={<BlogCreate />} />
                <Route path="/admin/blogs/:id/edit" element={<BlogEdit />} />

                {/* Tournaments */}
                <Route path="/admin/tournaments" element={<TournamentsManagement />} />
                <Route path="/admin/tournaments/create" element={<TournamentCreate />} />
                <Route path="/admin/tournaments/:id/edit" element={<TournamentEdit />} />
                <Route path="/admin/tournaments/:id/registrations" element={<TournamentRegistrations />} />
                <Route path="/admin/tournaments/:id/brackets" element={<TournamentBrackets />} />
                <Route path="/admin/tournaments/:id/results" element={<TournamentResults />} />

                {/* Users, Community, Sponsors, Verification */}
                <Route path="/admin/users" element={<UsersManagement />} />
                <Route path="/admin/users/:id" element={<UserDetail />} />

                {/* Community Sub-routes (All mapped to CommunityManagement) */}
                <Route path="/admin/community" element={<CommunityManagement />} />
                <Route path="/admin/community/:tab" element={<CommunityManagement />} />

                <Route path="/admin/sponsors" element={<SponsorsManagement />} />
                <Route path="/admin/verification" element={<VerificationQueue />} />
                <Route path="/admin/verification/history" element={<VerificationQueue />} />

                {/* Media, Analytics, Settings, Logs, Monitoring */}
                <Route path="/admin/media" element={<MediaLibrary />} />
                <Route path="/admin/analytics" element={<Analytics />} />
                <Route path="/admin/settings" element={<AdminSettings />} />
                <Route path="/admin/logs" element={<AuditLogs />} />
                <Route path="/admin/monitoring" element={<SystemMonitoring />} />
            </Route>
        </Route>
    </>
);

export default AdminRoutes;
