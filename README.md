# GigFlow - Smart Leads Dashboard

GigFlow is a production-quality full-stack MERN application designed as a smart leads dashboard. It includes robust authentication, role-based access control, advanced filtering, and a modern, responsive SaaS-style UI.

## Features
- **User Authentication**: Secure JWT-based authentication with bcrypt password hashing.
- **Role-Based Access Control**: `Admin` and `Sales User` roles with different permissions.
- **Leads Management**: Full CRUD operations for managing leads.
- **Advanced Filtering & Pagination**: Filter by status, source, search by name/email, sorting, and server-side pagination.
- **Export Functionality**: Export leads data to CSV (Admin only).
- **Responsive UI**: Built with React, TailwindCSS, and Lucide React icons for a modern feel.

## Tech Stack
- **Frontend**: React.js, TypeScript, Vite, TailwindCSS (v4), Zustand, React Router, React Hook Form + Zod, Axios.
- **Backend**: Node.js, Express.js, TypeScript, MongoDB + Mongoose, JWT, bcrypt, Zod.
- **Deployment**: Docker, Docker Compose ready.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- Docker (Optional)

### Environment Variables
Check `.env.example` files in both `client/` and `server/` directories.
Create `.env` files based on them.

### Local Development

**1. Clone & Setup Backend**
```bash
cd server
npm install
# Set your environment variables in server/.env
npm run dev
```

**2. Setup Frontend**
```bash
cd client
npm install
npm run dev
```

### Docker Setup
The project is containerized and can be run entirely via Docker Compose.

```bash
docker-compose up --build
```
This will start:
- MongoDB on port `27017`
- Backend API on port `5000`
- Frontend NGINX server on port `3000`

## API Documentation

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login to account

### Leads
- `GET /api/leads` - Get all leads (with search, filtering, pagination)
- `POST /api/leads` - Create a new lead
- `GET /api/leads/:id` - Get a lead by ID
- `PUT /api/leads/:id` - Update a lead
- `DELETE /api/leads/:id` - Delete a lead (Admin only)

## Deployment Instructions
- **Frontend**: Designed to be deployed on Vercel. Connect the GitHub repo and set the root directory to `client`.
- **Backend**: Designed to be deployed on Render. Set the root directory to `server` and provide the MongoDB Atlas URI as an environment variable.
- **Database**: Use MongoDB Atlas for production data storage.
