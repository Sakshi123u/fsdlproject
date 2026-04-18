const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const Blog = require('../models/Blog');

// @route   POST api/blogs
// @desc    Create a blog
// @access  Private
router.post('/', [auth, upload.single('coverImage')], async (req, res) => {
    try {
        const { title, description, category, tags } = req.body;
        
        let coverImage = '';
        if (req.file) {
            coverImage = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        const newBlog = new Blog({
            title,
            description,
            category,
            tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
            coverImage,
            author: req.user.id
        });

        const blog = await newBlog.save();
        res.json(blog);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/blogs
// @desc    Get all blogs with pagination, search, filter
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { page = 1, limit = 10, search, category, sort } = req.query;
        
        let query = {};
        if (search) {
            query.title = { $regex: search, $options: 'i' };
        }
        if (category) {
            query.category = category;
        }

        let sortOptions = { createdAt: -1 };
        if (sort === 'oldest') {
            sortOptions = { createdAt: 1 };
        } else if (sort === 'most_liked') {
            // Sorting by array length is complex in mongoose, we can sort by likes count if we kept a count.
            // For now, let's keep simple sorting
            sortOptions = { likes: -1 }; 
        }

        const blogs = await Blog.find(query)
            .sort(sortOptions)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .populate('author', 'name');

        const count = await Blog.countDocuments(query);

        res.json({
            blogs,
            totalPages: Math.ceil(count / limit),
            currentPage: Number(page)
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/blogs/:id
// @desc    Get blog by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id).populate('author', 'name');
        if (!blog) return res.status(404).json({ msg: 'Blog not found' });
        res.json(blog);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'Blog not found' });
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/blogs/:id
// @desc    Update a blog
// @access  Private
router.put('/:id', [auth, upload.single('coverImage')], async (req, res) => {
    try {
        let blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ msg: 'Blog not found' });

        // Check user
        if (blog.author.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        const { title, description, category, tags } = req.body;
        if (title) blog.title = title;
        if (description) blog.description = description;
        if (category) blog.category = category;
        if (tags) blog.tags = tags.split(',').map(tag => tag.trim());
        
        if (req.file) {
            blog.coverImage = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        await blog.save();
        res.json(blog);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/blogs/:id
// @desc    Delete a blog
// @access  Private
router.delete('/:id', auth, async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ msg: 'Blog not found' });

        if (blog.author.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        await blog.deleteOne();
        res.json({ msg: 'Blog removed' });
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'Blog not found' });
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/blogs/like/:id
// @desc    Like a blog
// @access  Private
router.put('/like/:id', auth, async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);

        // Check if the post has already been liked by this user
        if (blog.likes.filter(like => like.toString() === req.user.id).length > 0) {
            // Get remove index
            const removeIndex = blog.likes.map(like => like.toString()).indexOf(req.user.id);
            blog.likes.splice(removeIndex, 1);
        } else {
            blog.likes.unshift(req.user.id);
        }

        await blog.save();
        res.json(blog.likes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
