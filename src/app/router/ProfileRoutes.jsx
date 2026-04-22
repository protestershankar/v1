import { Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '@/shared/components/ProtectedRoute';

// Identity / Master
import MyProfile from '@/features/profile/pages/MyProfile';
import ProfileHowItWorks from '@/features/profile/pages/Identity/ProfileHowItWorks';

// Sub-profile pages
import UnifiedProfileFacade from '@/features/profile/pages/SubProfiles/UnifiedProfileFacade';
import EditSubProfile from '@/features/profile/pages/SubProfiles/EditSubProfile';
import CreateSubProfile from '@/features/profile/pages/SubProfiles/CreateSubProfile';

const ProfileRoutes = () => (
    <>
        {/* ── PROTECTED PLATFORM ROUTES ── */}
        <Route element={<ProtectedRoute />}>

            {/* ── Master Profile ── */}
            <Route path="/profile" element={<MyProfile />} />
            <Route path="/profile/master" element={<Navigate to="/profile" replace />} />

            {/* ── Sub-profile pages ── */}
            <Route path="/profile/create-sub" element={<CreateSubProfile />} />
            <Route path="/profile/:type" element={<UnifiedProfileFacade />} />
            <Route path="/profile/:type/edit" element={<EditSubProfile />} />

            {/* Support Pages */}
            <Route path="/profile/how-it-works" element={<ProfileHowItWorks />} />
        </Route>
    </>
);

export default ProfileRoutes;
