# FitTrack Pro - Gym Management System

A full-stack web application for managing gym members, equipment, and trainers.

## 🚀 Features

- **Member Management**: Add, edit, delete, and search gym members
- **Equipment Management**: Track gym equipment with maintenance alerts
- **Trainer Management**: Manage trainers and their assigned members
- **Dashboard**: View key statistics and metrics
- **Authentication**: Secure JWT-based login system with role-based access

## 📋 Tech Stack

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Express Validator
- Bcrypt for password hashing

### Frontend
- React 18
- React Router v6
- Axios
- React Hook Form
- React Toastify
- Tailwind CSS
- Vite

## 🛠️ Installation

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/fittrack_pro
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
```

Start the development server:

```bash
npm run dev
```

## 📝 Usage

1. **Register Admin User**: Use POST request to `/api/auth/register`:
   ```json
   {
     "username": "admin@example.com",
     "password": "Admin@123",
     "role": "admin"
   }
   ```

2. **Login**: Use the React login page with your credentials

3. **Access Dashboard**: After login, you'll be redirected to the dashboard

## 📚 API Documentation

See `API_DOCS.md` for complete API documentation.

## 📁 Project Structure

```
gym-app/
├── backend/
│   ├── config/       # Database configuration
│   ├── controllers/  # Route handlers
│   ├── middleware/   # Auth, validation, error handling
│   ├── models/       # Mongoose models
│   ├── routes/       # Express routes
│   └── server.js     # Entry point
└── frontend/
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── context/     # React context (Auth)
    │   ├── pages/       # Page components
    │   └── services/    # API services
    └── index.html
```

## 🔒 Security

- Passwords are hashed using bcrypt (10 salt rounds)
- JWT tokens expire after 1 hour
- All API routes (except auth) require authentication
- Input validation on all POST/PUT requests

## 📄 License

MIT

## 👤 Author

FitTrack Pro Development Team
