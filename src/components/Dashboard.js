import React, { useEffect } from 'react';
import { useHistory } from 'react-router-dom'; // Use useHistory instead of useNavigate in v5

const Dashboard = () => {
    const history = useHistory(); // useHistory hook for navigation in v5

    useEffect(() => {
        const isAuthenticated = localStorage.getItem('isAuthenticated');
        if (!isAuthenticated) {
            history.push('/login'); // Redirect to login if not authenticated using useHistory
        }
    }, [history]);

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated'); // Log out by clearing the auth flag
        history.push('/login'); // Redirect to login page using useHistory
    };

    return (
        <div>
            <h2>Welcome to your Dashboard!</h2>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default Dashboard;
