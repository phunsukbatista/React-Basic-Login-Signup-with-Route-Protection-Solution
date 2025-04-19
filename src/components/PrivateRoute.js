import React from 'react';
import { Redirect } from 'react-router-dom'; // Use Redirect in v5

const PrivateRoute = ({ children }) => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');

    return isAuthenticated ? children : <Redirect to="/login" />; // Use Redirect for redirection
};

export default PrivateRoute;
