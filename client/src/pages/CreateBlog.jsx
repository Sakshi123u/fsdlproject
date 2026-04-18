import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CreateBlog = () => {
    const [formData, setFormData] = useState({ title: '', description: '', category: 'Tech', tags: '' });
    const [file, setFile] = useState(null);
    const [generating, setGenerating] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const categories = ['Tech', 'Travel', 'Finance', 'Lifestyle', 'Other'];

    const handleGenerate = async () => {
        if (!formData.title) {
            alert('Please enter a title to generate content');
            return;
        }
        setGenerating(true);
        try {
            const res = await axios.post('http://localhost:5000/api/ai/generate', { topic: formData.title });
            setFormData({ ...formData, description: res.data.content });
        } catch (err) {
            console.error(err);
            alert('Error generating content');
        } finally {
            setGenerating(false);
        }
    };

    const onSubmit = async e => {
        e.preventDefault();
        setSubmitting(true);
        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('category', formData.category);
        data.append('tags', formData.tags);
        if (file) {
            data.append('coverImage', file);
        }

        try {
            await axios.post('http://localhost:5000/api/blogs', data, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            navigate('/');
        } catch (err) {
            console.error(err);
            alert('Error creating blog');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            <h1 style={{ color: 'var(--primary-blue)', marginBottom: '2rem' }}>Write a New Blog</h1>
            
            <form onSubmit={onSubmit} className="card" style={{ padding: '2rem' }}>
                <div className="form-group">
                    <label>Title / Topic</label>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <input 
                            type="text" 
                            className="form-control" 
                            required 
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })} 
                        />
                        <button type="button" className="btn btn-outline" onClick={handleGenerate} disabled={generating}>
                            {generating ? 'Generating...' : 'AI Generate Content'}
                        </button>
                    </div>
                </div>

                <div className="form-group">
                    <label>Content</label>
                    <textarea 
                        className="form-control" 
                        required 
                        rows="15"
                        value={formData.description}
                        onChange={e => setFormData({ ...formData, description: e.target.value })} 
                    ></textarea>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div className="form-group">
                        <label>Category</label>
                        <select 
                            className="form-control" 
                            value={formData.category}
                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Tags (comma separated)</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={formData.tags}
                            onChange={e => setFormData({ ...formData, tags: e.target.value })} 
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label>Cover Image</label>
                    <input 
                        type="file" 
                        className="form-control" 
                        onChange={e => setFile(e.target.files[0])} 
                    />
                    {file && (
                        <div className="mt-4">
                            <img src={URL.createObjectURL(file)} alt="Preview" style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '0.5rem' }} />
                        </div>
                    )}
                </div>

                <button type="submit" className="btn" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }} disabled={submitting}>
                    {submitting ? 'Publishing...' : 'Publish Blog'}
                </button>
            </form>
        </div>
    );
};

export default CreateBlog;
