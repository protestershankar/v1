import { Routes, Route, Navigate } from 'react-router-dom';
import PageLoader from '@/shared/components/PageLoader';
import Layout from '@/shared/components/Layout';

// Modular Route Segments
import PublicRoutes from './PublicRoutes';
import AuthRoutes from './AuthRoutes';
import OnboardingRoutes from './OnboardingRoutes';
import ProfileRoutes from './ProfileRoutes';
import TournamentRoutes from './TournamentRoutes';
import CommunityRoutes from './CommunityRoutes';
import CompanyRoutes from './CompanyRoutes';
import SettingsRoutes from './SettingsRoutes';
import MessageRoutes from './MessageRoutes';
import AdminRoutes from './AdminRoutes';

// Catch-all 404
import NotFound from '@/features/games/pages/NotFound';

const AppRouter = () => (
    <Routes>
        <Route path="/home" element={<Navigate to="/community/general" replace />} />

        {/* ── Public Zone: Direct Access ── */}
        {PublicRoutes()}

        {/* ── Auth Zone: Focused Sign-in/Sign-up ── */}
        {AuthRoutes()}

        {/* ── Onboarding Zone: Identity Initialization ── */}
        {OnboardingRoutes()}

        {/* ── Admin Zone: Own layout with sidebar ── */}
        {AdminRoutes()}

        {/* ── Platform Hub: Persistent Navigation & Global Context ── */}
        <Route element={<Layout />}>
            {/* Identity & Facades */}
            {ProfileRoutes()}

            {/* Competitive */}
            {TournamentRoutes()}

            {/* Network & Social */}
            {CommunityRoutes()}
            {CompanyRoutes()}
            {SettingsRoutes()}
            {MessageRoutes()}
        </Route>

        {/* ── 404 Catch-All ────────────────────────────── */}
        <Route path="*" element={<NotFound />} />
    </Routes>
);

export default AppRouter;
