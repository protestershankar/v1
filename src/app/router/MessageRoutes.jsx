import { Route } from 'react-router-dom';
import ProtectedRoute from '@/shared/components/ProtectedRoute';

import MessagingHub from '@/features/messages/pages/MessagingHub';
import ConversationView from '@/features/messages/pages/ConversationView';

const MessageRoutes = () => (
    <>
        <Route element={<ProtectedRoute />}>
            <Route path="/messages" element={<MessagingHub />}>
                <Route index element={null} />
                <Route path=":userId" element={<ConversationView />} />
            </Route>
        </Route>
    </>
);

export default MessageRoutes;
