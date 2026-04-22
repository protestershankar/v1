import { Route } from 'react-router-dom';
import ProtectedRoute from '@/shared/components/ProtectedRoute';

import SettingsHome from '@/features/settings/pages/SettingsHome';
import AccountSettings from '@/features/settings/pages/AccountSettings';
import ProfileSettings from '@/features/settings/pages/ProfileSettings';
import NotificationSettings from '@/features/settings/pages/NotificationSettings';
import TrustHistory from '@/features/settings/pages/TrustHistory';
import NotificationInbox from '@/features/settings/pages/NotificationInbox';
import LinkedAccounts from '@/features/settings/pages/LinkedAccounts';
import PrivacyDefaults from '@/features/settings/pages/PrivacyDefaults';
import SecurityPassword from '@/features/settings/pages/SecurityPassword';

const SettingsRoutes = () => (
  <>
    <Route element={<ProtectedRoute />}>
      <Route key="notifications-inbox" path="/notifications" element={<NotificationInbox />} />
      <Route key="settings" path="/settings" element={<SettingsHome />} />
      <Route key="settings-account" path="/settings/account" element={<AccountSettings />} />
      <Route key="settings-profile" path="/settings/profile" element={<ProfileSettings />} />
      <Route key="settings-notifications" path="/settings/notifications" element={<NotificationSettings />} />
      <Route key="settings-trust" path="/settings/trust" element={<TrustHistory />} />
      <Route key="settings-linked" path="/settings/linked-accounts" element={<LinkedAccounts />} />
      <Route key="settings-privacy" path="/settings/privacy" element={<PrivacyDefaults />} />
      <Route key="settings-security" path="/settings/security" element={<SecurityPassword />} />
    </Route>
  </>
);

export default SettingsRoutes;
