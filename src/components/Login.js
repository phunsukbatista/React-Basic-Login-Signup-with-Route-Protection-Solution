import React, { useState } from 'react';
import { useHistory } from 'react-router-dom'; // Use useHistory instead of useNavigate in v5

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const history = useHistory(); // useHistory hook for navigation in v5

    const handleSubmit = (e) => {
        e.preventDefault();

        // Retrieve saved user data from localStorage
        const savedUser = JSON.parse(localStorage.getItem('user'));

        if (savedUser && savedUser.username === username && savedUser.password === password) {
            localStorage.setItem('isAuthenticated', true); // Mark as authenticated
            history.push('/'); // Redirect to the dashboard using useHistory
        } else {
            alert('Invalid credentials');
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Login</button>
            </form>
        </div>
    );
};

export default Login;
