import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectAuthenticated } from '../../features/auth/authSlice.js';

function AdminRoute() {
    const authenticated = useSelector(selectAuthenticated);

    if (!authenticated) {
        return <Navigate to="/admin/login" replace />;
    }

    return <Outlet />;
}

export default AdminRoute;