const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const User = require('./models/User');
const Blog = require('./models/Blog');

dotenv.config();

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mern-blog');
        console.log('MongoDB connected for seeding');

        // Clear existing
        await User.deleteMany();
        await Blog.deleteMany();

        // Create Users
        const salt = await bcrypt.genSalt(10);
        const password = await bcrypt.hash('password123', salt);

        const users = await User.insertMany([
            { name: 'Alice Tech', email: 'alice@example.com', password },
            { name: 'Bob Travels', email: 'bob@example.com', password }
        ]);

        // Create Blogs
        await Blog.insertMany([
            {
                title: 'The Future of Artificial Intelligence',
                description: 'Artificial Intelligence (AI) is rapidly evolving and changing the way we live and work. In this blog, we explore the latest trends in machine learning, neural networks, and how they are applied in real-world scenarios. The future is bright, but it requires careful ethical considerations. We must ensure that AI serves humanity positively.',
                category: 'Tech',
                tags: ['AI', 'Future', 'Machine Learning'],
                author: users[0]._id,
                coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
                likes: [users[1]._id]
            },
            {
                title: 'Top 5 Destinations to Visit in 2024',
                description: 'Traveling opens up new perspectives. This year, we highly recommend visiting Kyoto for its serene temples, Reykjavik for the stunning northern lights, and Patagonia for breathtaking hikes. Always remember to pack light and immerse yourself in the local culture.',
                category: 'Travel',
                tags: ['Travel', '2024', 'Guide'],
                author: users[1]._id,
                coverImage: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
                likes: [users[0]._id]
            },
            {
                title: 'Understanding React Server Components',
                description: 'React Server Components are a paradigm shift in how we build React applications. By rendering components on the server, we can reduce bundle sizes and improve performance. In this article, we dive deep into the architecture and how to adopt it in your Next.js projects.',
                category: 'Tech',
                tags: ['React', 'Web Dev', 'JavaScript'],
                author: users[0]._id,
                coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
                likes: []
            }
        ]);

        console.log('Database Seeded Successfully!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
