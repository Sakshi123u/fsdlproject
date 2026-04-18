import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import BlogCard from '../components/BlogCard';

const Profile = () => {
    const { user } = useContext(AuthContext);
    const [myBlogs, setMyBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMyBlogs = async () => {
            try {
                // To get only user's blogs we could have created a specific route,
                // or we can use the main route and just filter. 
                // Since there is no specific route, let's fetch all and filter for now, 
                // or preferably modify the backend if we could. Let's just filter here for simplicity.
                const res = await axios.get('http://localhost:5000/api/blogs?limit=100');
                const currentUserId = user._id || user.id;
                const userBlogs = res.data.blogs.filter(blog => {
                    const authorId = typeof blog.author === 'object' ? blog.author._id : blog.author;
                    return String(authorId) === String(currentUserId);
                });
                setMyBlogs(userBlogs);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        if (user) fetchMyBlogs();
    }, [user]);

    const handleDelete = async (blogId) => {
        if (window.confirm('Are you sure you want to delete this blog?')) {
            try {
                await axios.delete(`http://localhost:5000/api/blogs/${blogId}`);
                setMyBlogs(myBlogs.filter(blog => blog._id !== blogId));
            } catch (err) {
                console.error(err);
                alert('Error deleting blog');
            }
        }
    };

    if (!user) return null;

    return (
        <div className="container">
            <div className="card" style={{ padding: '3rem 2rem', marginBottom: '3rem', textAlign: 'center', background: 'linear-gradient(135deg, var(--dark-blue) 0%, var(--primary-blue) 100%)', color: 'white', border: 'none' }}>
                <div style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', margin: '0 auto 1.5rem', border: '4px solid rgba(255,255,255,0.5)', backdropFilter: 'blur(10px)' }}>
                    {user.name.charAt(0).toUpperCase()}
                </div>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{user.name}</h2>
                <p style={{ opacity: 0.8, fontSize: '1.1rem' }}>{user.email}</p>
                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '3rem' }}>
                    <div style={{ backgroundColor: 'rgba(0,0,0,0.2)', padding: '1rem 2rem', borderRadius: '1rem' }}>
                        <strong style={{ fontSize: '1.5rem', display: 'block' }}>{myBlogs.length}</strong>
                        <div style={{ fontSize: '0.9rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1px' }}>Blogs Published</div>
                    </div>
                </div>
            </div>

            <h3 style={{ marginBottom: '1.5rem' }}>My Blogs</h3>
            {loading ? (
                <div>Loading...</div>
            ) : myBlogs.length === 0 ? (
                <div>You haven't published any blogs yet.</div>
            ) : (
                <div className="card-grid">
                    {myBlogs.map(blog => (
                        <BlogCard key={blog._id} blog={blog} onDelete={handleDelete} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Profile;
