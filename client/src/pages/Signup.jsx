import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const onSubmit = async e => {
        e.preventDefault();
        try {
            await register(formData.name, formData.email, formData.password);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.errors?.[0]?.msg || err.response?.data?.msg || 'Signup failed');
        }
    };

    return (
        <div className="container" style={{ maxWidth: '500px', marginTop: '4rem' }}>
            <div className="card" style={{ padding: '2rem' }}>
                <h2 className="text-center" style={{ color: 'var(--primary-blue)', marginBottom: '1.5rem' }}>Join Nexus</h2>
                {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
                <form onSubmit={onSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            required 
                            onChange={e => setFormData({ ...formData, name: e.target.value })} 
                        />
                    </div>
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
                            minLength="6"
                            onChange={e => setFormData({ ...formData, password: e.target.value })} 
                        />
                    </div>
                    <button type="submit" className="btn" style={{ width: '100%', padding: '0.75rem' }}>Sign Up</button>
                </form>
                <p className="text-center mt-4">
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary-blue)' }}>Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
