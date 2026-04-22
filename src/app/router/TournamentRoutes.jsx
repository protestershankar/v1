import { Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '@/shared/components/ProtectedRoute';

// Static load tournament pages
import TournamentHub from '@/features/tournaments/pages/TournamentHub';
import TournamentList from '@/features/tournaments/pages/TournamentList';
import TournamentDetail from '@/features/tournaments/pages/TournamentDetail';
import TournamentRegister from '@/features/tournaments/pages/TournamentRegister';
import TournamentBrackets from '@/features/tournaments/pages/TournamentBrackets';
import TournamentResults from '@/features/tournaments/pages/TournamentResults';

const TournamentRoutes = () => (
    <>
        {/* Public Tournament Routes */}
        <Route path="/tournaments" element={<TournamentHub />} />
        <Route path="/tournaments/all" element={<TournamentList />} />
        <Route path="/tournaments/list" element={<Navigate to="/tournaments/all" replace />} />
        <Route path="/tournaments/:slug" element={<TournamentDetail />} />
        <Route path="/tournaments/:slug/brackets" element={<TournamentBrackets />} />
        <Route path="/tournaments/:slug/results" element={<TournamentResults />} />

        {/* Authenticated Tournament Routes - Wrapped in Platform Layout */}
        <Route element={<ProtectedRoute />}>
            <Route path="/tournaments/:slug/register" element={<TournamentRegister />} />
        </Route>
    </>
);

export default TournamentRoutes;
