import { Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '@/shared/components/ProtectedRoute';

// Community hub & layout
import CommunityHub from '@/features/community/pages/CommunityHub';
import CommunityLayout from '@/features/community/pages/CommunityLayout';

// Community sub-pages (shared stubs / modules per Phase 1C spec)
import BranchLanding from '@/features/community/pages/BranchLanding';
import ChannelChat from '@/features/community/pages/shared/CommunityRoom';
import LFGBoard from '@/features/community/pages/shared/LFGBoard';
import CommunityEvents from '@/features/community/pages/shared/CommunityEvents';
import ShowcaseFeed from '@/features/community/pages/shared/ShowcaseFeed';
import GroupsList from '@/features/community/pages/shared/GroupsList';
import GroupView from '@/features/community/pages/shared/GroupView';

const CommunityRoutes = () => (
  <>
    {/* ── LEGACY REDIRECTS ── */}
    {/* These must be at the top level of the fragment to ensure priority over parameterized routes */}
    <Route path="/community/game-dev" element={<Navigate to="/community/dev" replace />} />
    <Route path="/community/art-visual" element={<Navigate to="/community/art" replace />} />
    <Route path="/community/content-media" element={<Navigate to="/community/content" replace />} />
    <Route path="/community/business-strategy" element={<Navigate to="/community/business" replace />} />
    <Route path="/community/writing-narrative" element={<Navigate to="/community/writing" replace />} />
    <Route path="/community/music-audio" element={<Navigate to="/community/audio" replace />} />
    <Route path="/community/music" element={<Navigate to="/community/audio" replace />} />
    <Route path="/community/home" element={<Navigate to="/community/dev" replace />} />

    {/* ── PROTECTED COMMUNITY ZONE ── */}
    <Route element={<ProtectedRoute />}>
      {/* /community index → browse all branches */}
      <Route path="/community" element={<CommunityHub />} />

      {/* Unified branch-based navigation per Phase 1C §4.2 */}
      <Route path="/community/:branch" element={<CommunityLayout />}>
        <Route index element={<BranchLanding />} />
        <Route path="channels/:channel" element={<ChannelChat />} />
        <Route path="groups" element={<GroupsList />} />
        <Route path="groups/:groupId" element={<GroupView />} />
        <Route path="showcase" element={<ShowcaseFeed />} />
        <Route path="lfg" element={<LFGBoard />} />
        <Route path="events" element={<CommunityEvents />} />
      </Route>
    </Route>
  </>
);

export default CommunityRoutes;
