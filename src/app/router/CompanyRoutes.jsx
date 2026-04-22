import { Route } from 'react-router-dom';
import ProtectedRoute from '@/shared/components/ProtectedRoute';
import CompanyRoute from '@/shared/components/CompanyRoute';

import CompanyDashboard from '@/features/company/pages/CompanyDashboard';
import CompanyProfile from '@/features/company/pages/CompanyProfile';
import CompanyPlaceholder from '@/features/company/pages/CompanyPlaceholder';

const CompanyRoutes = () => (
  <>
    <Route element={<ProtectedRoute />}>
      <Route element={<CompanyRoute />}>
        <Route path="/company" element={<CompanyDashboard />} />
        <Route path="/company/profile" element={<CompanyProfile />} />
        <Route path="/company/challenges/new" element={<CompanyPlaceholder title="CREATE_HIRE_CHALLENGE" />} />
        <Route path="/company/challenges/:id" element={<CompanyPlaceholder title="CHALLENGE_EVALUATION" />} />
        <Route path="/company/team-builder" element={<CompanyPlaceholder title="TEAM_ASSEMBLER_SIM" />} />
      </Route>
    </Route>
  </>
);

export default CompanyRoutes;
