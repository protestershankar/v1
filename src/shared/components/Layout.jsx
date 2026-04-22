import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '@/shared/components/Navbar';
import PageLoader from '@/shared/components/PageLoader';

/**
 * Layout Component
 * ────────────────────────
 * Persistent navbar for all authenticated / platform routes.
 * Mobile bottom tab bar is part of the Navbar component itself.
 */
const Layout = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
                <Suspense fallback={<PageLoader />}>
                    <Outlet />
                </Suspense>
            </main>
        </div>
    );
};

export default Layout;
