import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BlogCard from '../components/BlogCard';

const Home = () => {
    const [blogs, setBlogs] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);

    const categories = ['Tech', 'Travel', 'Finance', 'Lifestyle', 'Other'];

    const fetchBlogs = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`http://localhost:5000/api/blogs?page=${page}&search=${search}&category=${category}`);
            setBlogs(res.data.blogs);
            setTotalPages(res.data.totalPages);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, [page, category]);

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
        fetchBlogs();
    };

    return (
        <div>
            {/* Hero Section */}
            <div style={{
                backgroundImage: 'linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 58, 138, 0.8)), url("https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1920&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: 'white',
                padding: '6rem 2rem',
                textAlign: 'center',
                marginBottom: '3rem'
            }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>Welcome to Nexus</h1>
                <p style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '800px', margin: '0 auto 2rem', lineHeight: '1.6' }}>
                    Discover stories, thinking, and expertise from writers on any topic. 
                    Whether you're into Tech, Travel, Finance, or Lifestyle, there's something here for you. 
                    Start your journey today and share your voice with the world using our AI-powered blog generator.
                </p>
                <a href="#articles" className="btn" style={{ padding: '1rem 2rem', fontSize: '1.1rem', backgroundColor: 'var(--secondary-blue)' }}>Explore Articles</a>
            </div>

            <div className="container" id="articles">

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem' }}>
                    <input 
                        type="text" 
                        placeholder="Search blogs..." 
                        className="form-control" 
                        style={{ width: '300px' }}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button type="submit" className="btn">Search</button>
                </form>
                
                <select 
                    className="form-control" 
                    style={{ width: '200px' }}
                    value={category}
                    onChange={(e) => { setCategory(e.target.value); setPage(1); }}
                >
                    <option value="">All Categories</option>
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            {loading ? (
                <div className="text-center">Loading...</div>
            ) : blogs.length === 0 ? (
                <div className="text-center mt-4">No blogs found.</div>
            ) : (
                <>
                    <div className="card-grid">
                        {blogs.map(blog => (
                            <BlogCard key={blog._id} blog={blog} />
                        ))}
                    </div>
                    
                    <div className="flex justify-center gap-2 mt-4" style={{ marginTop: '2rem', justifyContent: 'center' }}>
                        <button 
                            className="btn btn-outline" 
                            disabled={page === 1} 
                            onClick={() => setPage(p => p - 1)}
                        >
                            Previous
                        </button>
                        <span style={{ display: 'flex', alignItems: 'center', padding: '0 1rem' }}>
                            Page {page} of {totalPages}
                        </span>
                        <button 
                            className="btn btn-outline" 
                            disabled={page === totalPages} 
                            onClick={() => setPage(p => p + 1)}
                        >
                            Next
                        </button>
                    </div>
                </>
            )}
        </div>
        </div>
    );
};

export default Home;
