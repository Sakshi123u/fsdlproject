import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog, onDelete }) => {
    return (
        <div className="card">
            {blog.coverImage ? (
                <img src={blog.coverImage} alt={blog.title} className="card-img" loading="lazy" />
            ) : (
                <div className="card-img" style={{ backgroundColor: 'var(--light-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-blue)' }}>
                    No Image
                </div>
            )}
            <div className="card-content">
                <div style={{ marginBottom: '0.5rem' }}>
                    <span className="badge">{blog.category}</span>
                </div>
                <h3 className="card-title">{blog.title}</h3>
                <p className="card-desc">
                    {blog.description.substring(0, 100)}...
                </p>
                <div className="card-meta">
                    <span>By {blog.author?.name || 'Unknown'}</span>
                    <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                    <Link to={`/blog/${blog._id}`} className="btn text-center" style={{ flexGrow: 1, display: 'block' }}>
                        Read More
                    </Link>
                    {onDelete && (
                        <button 
                            onClick={(e) => { e.preventDefault(); onDelete(blog._id); }} 
                            className="btn" 
                            style={{ backgroundColor: '#ef4444' }}
                        >
                            Delete
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BlogCard;
