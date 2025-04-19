import React, { useState } from 'react';
import { useHistory } from 'react-router-dom'; // Use useHistory instead of useNavigate in v5

const Signup = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const history = useHistory(); // useHistory hook for navigation in v5

    const handleSubmit = (e) => {
        e.preventDefault();
        // Save user data in localStorage (for demo purposes)
        localStorage.setItem('user', JSON.stringify({ username, password }));
        alert('Account created successfully!');
        history.push('/login'); // Redirect to login page after signup using useHistory
    };

    return (
        <div>
            <h2>Sign Up</h2>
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
                <button type="submit">Sign Up</button>
            </form>
        </div>
    );
};

export default Signup;
