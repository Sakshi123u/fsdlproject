# BlueBlog - MERN Full-stack Blog Application

This is a full-stack blog application built using the MERN stack (MongoDB, Express, React, Node.js).
It features a modern, clean, primarily blue theme and includes authentication, blog management, liking, commenting, AI-generated content via OpenAI, and image uploading via Cloudinary.

## Features

- **Authentication**: JWT-based login and signup with bcrypt password hashing.
- **Blog Management**: Create, edit, delete, and read blogs.
- **Interactions**: Like and comment on blogs.
- **AI Integration**: Automatically generate blog content from a topic using OpenAI API.
- **Image Handling**: Upload cover images directly to Cloudinary using Multer.
- **Modern UI**: Fully responsive blue-themed UI with a Dark Mode toggle and lazy-loading images.

## Project Structure

- `/client` - React frontend (Vite + JavaScript + React Router + Axios)
- `/server` - Node.js/Express backend (REST API, MongoDB)

## Setup Instructions

### 1. Prerequisites
- Node.js installed
- MongoDB installed locally or a MongoDB Atlas URI
- Cloudinary Account (for image uploads)
- OpenAI API Key (for AI blog generation)

### 2. Backend Setup
1. Open a terminal and navigate to the `server` folder:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Open `server/.env` and fill in your actual credentials:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/mern-blog
   JWT_SECRET=your_jwt_secret_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   OPENAI_API_KEY=your_openai_api_key
   ```
4. Start the backend server:
   ```bash
   node index.js
   ```
   *(Server will start on http://localhost:5000)*

### 3. Frontend Setup
1. Open a new terminal and navigate to the `client` folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *(Frontend will start on http://localhost:5173)*

### 4. Usage
- Go to `http://localhost:5173` in your browser.
- Create an account using the Sign Up page.
- Login and start creating blogs. Try using the "AI Generate Content" button!
