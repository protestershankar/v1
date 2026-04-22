import { Route } from 'react-router-dom';

import Login from '@/features/auth/components/Login';
import Signup from '@/features/auth/components/Signup';
import VerifyEmail from '@/features/auth/components/VerifyEmail';
import ProfileSetup from '@/features/auth/components/ProfileSetup';
import MasterIdentitySetup from '@/features/auth/components/MasterIdentitySetup';
import OrganizationIdentitySetup from '@/features/auth/components/OrganizationIdentitySetup';

const AuthRoutes = () => (
  <>
    <Route key="login" path="/login" element={<Login />} />
    <Route key="signup" path="/signup" element={<Signup />} />
    <Route key="verify-email" path="/verify-email" element={<VerifyEmail />} />
    <Route key="profile-setup" path="/profile-setup" element={<ProfileSetup />} />
    <Route key="master-setup" path="/profile/master-setup" element={<MasterIdentitySetup />} />
    <Route key="org-setup" path="/profile/org-setup" element={<OrganizationIdentitySetup />} />
  </>
);

export default AuthRoutes;
