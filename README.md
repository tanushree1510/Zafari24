# Travel Experience Platform

A full-stack web application where users can register, log in, and share their travel experiences with the world. Built with React, Node.js, Express, and MongoDB.

## Features

### 🔐 Authentication
- User registration and login with JWT tokens
- Secure password hashing with bcryptjs
- Protected routes and middleware
- Persistent authentication with localStorage

### 🌍 Experience Management
- Create, read, update, and delete travel experiences
- Rich experience details including location, category, rating, and duration
- Image support with fallback to default travel images
- User dashboard for managing personal experiences

### 🎨 User Interface
- Modern, responsive design with Tailwind CSS
- Beautiful travel-themed interface with gradients and animations
- Search and filter functionality
- Toast notifications for user feedback
- Confirmation modals for destructive actions

### 📱 Responsive Design
- Mobile-friendly interface
- Optimized for all screen sizes
- Touch-friendly interactions

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library with hooks
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icons
- **React Hot Toast** - Toast notifications

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB installation
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd travel-experience-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Update the `.env` file with your MongoDB connection string and JWT secret:
   ```env
   MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/travel-platform?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
   PORT=5000
   ```

4. **Start the application**
   ```bash
   npm run dev
   ```

   This will start both the backend server (port 5000) and frontend development server (port 5173) concurrently.

### MongoDB Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Get your connection string from the "Connect" button
5. Replace the placeholder values in your `.env` file

## API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile (protected)

### Experiences
- `GET /api/experiences` - Get all experiences
- `POST /api/experiences` - Create new experience (protected)
- `GET /api/experiences/:id` - Get single experience
- `PUT /api/experiences/:id` - Update experience (protected)
- `DELETE /api/experiences/:id` - Delete experience (protected)
- `GET /api/experiences/my-experiences` - Get user's experiences (protected)

## Project Structure

```
travel-experience-platform/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── userController.js
│   │   └── experienceController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Experience.js
│   ├── routes/
│   │   ├── users.js
│   │   └── experiences.js
│   └── server.js
├── src/
│   ├── components/
│   │   ├── Layout.jsx
│   │   ├── Navigation.jsx
│   │   ├── ExperienceCard.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── DeleteModal.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── CreateExperience.jsx
│   │   ├── EditExperience.jsx
│   │   └── ExperienceDetail.jsx
│   ├── App.tsx
│   ├── api.js
│   └── main.tsx
├── .env
├── package.json
└── README.md
```

## Key Features Implementation

### Authentication Flow
1. User registers/logs in
2. JWT token is generated and stored in localStorage
3. Token is automatically included in API requests
4. Protected routes redirect to login if unauthenticated

### Experience Management
1. Users can create experiences with rich details
2. CRUD operations with proper authorization
3. Only experience authors can edit/delete their posts
4. Public viewing of all experiences

### Search and Filter
1. Real-time search by title and location
2. Filter by category
3. Responsive results display

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the repository or contact the development team.