import { use } from 'react';
import Loading from '../components/Loading/Loading';
import { AuthContext } from '../Context/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({ children }) => {
    const { user, loading } = use(AuthContext);

    const location = useLocation();


    if (loading) {
        return <Loading />
    }

    if (!user) {
        return <Navigate to="/login" state={location.pathname} />;
    }

    return children;
};

export default PrivateRoute;