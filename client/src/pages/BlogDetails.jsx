import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { FaHeart, FaRegHeart, FaTrash } from 'react-icons/fa';

const BlogDetails = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [blog, setBlog] = useState(null);
    const [comments, setComments] = useState([]);
    const [commentText, setCommentText] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBlogAndComments = async () => {
            try {
                const [blogRes, commentRes] = await Promise.all([
                    axios.get(`http://localhost:5000/api/blogs/${id}`),
                    axios.get(`http://localhost:5000/api/comments/${id}`)
                ]);
                setBlog(blogRes.data);
                setComments(commentRes.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchBlogAndComments();
    }, [id]);

    const handleLike = async () => {
        if (!user) return alert('Please login to like');
        try {
            const res = await axios.put(`http://localhost:5000/api/blogs/like/${id}`);
            setBlog({ ...blog, likes: res.data });
        } catch (err) {
            console.error(err);
        }
    };

    const handleComment = async (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;
        try {
            const res = await axios.post(`http://localhost:5000/api/comments/${id}`, { content: commentText });
            setComments([res.data, ...comments]);
            setCommentText('');
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this blog?')) {
            try {
                await axios.delete(`http://localhost:5000/api/blogs/${id}`);
                navigate('/');
            } catch (err) {
                console.error(err);
                alert('Error deleting blog');
            }
        }
    };

    if (loading) return <div className="text-center mt-4">Loading...</div>;
    if (!blog) return <div className="text-center mt-4">Blog not found</div>;

    const currentUserId = user ? (user._id || user.id) : null;
    const hasLiked = user && blog.likes.some(likeId => String(likeId) === String(currentUserId));

    return (
        <div className="container" style={{ maxWidth: '900px' }}>
            <div className="blog-header">
                <span className="badge" style={{ marginBottom: '1rem', display: 'inline-block' }}>{blog.category}</span>
                <h1 style={{ color: 'var(--primary-blue)', fontSize: '3rem', marginBottom: '1rem' }}>{blog.title}</h1>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', opacity: 0.7, marginBottom: '2rem' }}>
                    <span>By {blog.author?.name}</span>
                    <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                </div>
            </div>

            {blog.coverImage && (
                <img src={blog.coverImage} alt={blog.title} className="blog-banner" />
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <button onClick={handleLike} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', background: 'var(--light-blue)' }}>
                    {hasLiked ? <FaHeart color="red" /> : <FaRegHeart />}
                    <span>{blog.likes.length} Likes</span>
                </button>
                
                {user && String(currentUserId) === String(blog.author._id) && (
                    <button onClick={handleDelete} className="btn" style={{ backgroundColor: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FaTrash /> Delete
                    </button>
                )}
            </div>

            <div className="blog-content" style={{ whiteSpace: 'pre-wrap' }}>
                {blog.description}
            </div>

            <div className="mt-4" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {blog.tags.map(tag => (
                    <span key={tag} className="badge" style={{ backgroundColor: 'var(--border-color)', color: 'var(--text-color)' }}>#{tag}</span>
                ))}
            </div>

            <div className="comments-section">
                <h3 style={{ marginBottom: '1.5rem' }}>Comments ({comments.length})</h3>
                
                {user ? (
                    <form onSubmit={handleComment} style={{ marginBottom: '2rem' }}>
                        <textarea 
                            className="form-control" 
                            rows="3" 
                            placeholder="Add a comment..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            required
                        ></textarea>
                        <button type="submit" className="btn mt-4">Post Comment</button>
                    </form>
                ) : (
                    <p style={{ marginBottom: '2rem' }}>Please log in to leave a comment.</p>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {comments.map(comment => (
                        <div key={comment._id} className="card" style={{ padding: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <strong style={{ color: 'var(--primary-blue)' }}>{comment.author?.name}</strong>
                                <span style={{ fontSize: '0.875rem', opacity: 0.6 }}>{new Date(comment.createdAt).toLocaleDateString()}</span>
                            </div>
                            <p>{comment.content}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BlogDetails;
