import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', { email, password });
            localStorage.setItem('token', res.data.token);
            // We need to decode token or fetch user details. 
            // For simplicity, let's assume login returns role or we decode it.
            // Since backend login just returns token, let's fetch profile or just decode if possible.
            // Wait, the backend login response is { token }. We need to know the role for the UI.
            // Verification script: "Supplier Registered: { id, email, role... }"
            // Let's assume we can get user details. 
            // *Correction*: Backend login endpoint only returns { message: "Login successful", token }.
            // Use the token payload to get the role if possible, or add an endpoint /me.
            // OR, update the backend to return user info.
            // For now, I'll update the Login controller to return user info to make this easier.
            // BUT, I can't update backend right now easily without switching context.
            // Actually, I can decoding the standard JWT in frontend if it's there.
            // Let's try to parse the JWT payload.

            const payload = JSON.parse(atob(res.data.token.split('.')[1]));
            localStorage.setItem('user', JSON.stringify({ userId: payload.userId, role: payload.role }));

            navigate('/');
        } catch (err) {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <div className="bg-white p-8 rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
                {error && <p className="text-red-500 mb-4">{error}</p>}
                <form onSubmit={handleLogin}>
                    <div className="mb-4">
                        <label className="block mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border p-2 rounded"
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border p-2 rounded"
                            required
                        />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
