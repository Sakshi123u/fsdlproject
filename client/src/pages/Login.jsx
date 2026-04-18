import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const onSubmit = async e => {
        e.preventDefault();
        try {
            await login(formData.email, formData.password);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.msg || 'Login failed');
        }
    };

    return (
        <div className="container" style={{ maxWidth: '500px', marginTop: '4rem' }}>
            <div className="card" style={{ padding: '2rem' }}>
                <h2 className="text-center" style={{ color: 'var(--primary-blue)', marginBottom: '1.5rem' }}>Login to Nexus</h2>
                {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
                <form onSubmit={onSubmit}>
                    <div className="form-group">
                        <label>Email</label>
                        <input 
                            type="email" 
                            className="form-control" 
                            required 
                            onChange={e => setFormData({ ...formData, email: e.target.value })} 
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input 
                            type="password" 
                            className="form-control" 
                            required 
                            onChange={e => setFormData({ ...formData, password: e.target.value })} 
                        />
                    </div>
                    <button type="submit" className="btn" style={{ width: '100%', padding: '0.75rem' }}>Login</button>
                </form>
                <p className="text-center mt-4">
                    Don't have an account? <Link to="/signup" style={{ color: 'var(--primary-blue)' }}>Sign up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
