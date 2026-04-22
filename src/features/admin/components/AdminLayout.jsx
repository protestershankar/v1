import { Outlet } from 'react-router-dom';
import AdminNavbar from './AdminNavbar';
import AdminSidebar from './AdminSidebar';

const AdminLayout = () => {
    return (
        <div className="theme-admin admin-layout min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)]">
            <AdminSidebar />

            <div className="admin-main">
                <AdminNavbar />

                <div className="admin-content">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;
