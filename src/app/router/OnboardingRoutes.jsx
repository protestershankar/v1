import { Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '@/shared/components/ProtectedRoute';

// Phase 1 canonical onboarding pages
import AccountTypeSelect from '@/features/profile/pages/Onboarding/AccountTypeSelect';
import FacadeInitialization from '@/features/profile/pages/Onboarding/FacadeInitialization';
import SubProfileSelect from '@/features/profile/pages/Onboarding/SubProfileSelect';
import OnboardingComplete from '@/features/profile/pages/Onboarding/OnboardingComplete';

const OnboardingRoutes = () => (
    <>
        <Route element={<ProtectedRoute />}>
            {/* Phase 1 Canonical Onboarding Flow */}
            <Route path="/onboarding/account-type" element={<AccountTypeSelect />} />
            <Route path="/onboarding/profile-setup" element={<FacadeInitialization />} />
            <Route path="/onboarding/sub-profiles" element={<SubProfileSelect />} />
            <Route path="/onboarding/complete" element={<OnboardingComplete />} />

            {/* Legacy fallbacks → new canonical URLs */}
            <Route path="/onboarding/persona" element={<Navigate to="/onboarding/account-type" replace />} />
            <Route path="/onboarding/facade-setup" element={<Navigate to="/onboarding/profile-setup" replace />} />
            <Route path="/onboarding/verified" element={<Navigate to="/onboarding/complete" replace />} />
            <Route path="/onboarding/quiz" element={<Navigate to="/onboarding/account-type" replace />} />
            <Route path="/onboarding/profile-select" element={<Navigate to="/onboarding/account-type" replace />} />
            <Route path="/profile/intent-quiz" element={<Navigate to="/onboarding/account-type" replace />} />
            <Route path="/profile/choose-subprofile" element={<Navigate to="/onboarding/sub-profiles" replace />} />
        </Route>
    </>
);

export default OnboardingRoutes;
