# Multi-Tenant SaaS Notes Application

A full-stack multi-tenant SaaS application built with Node.js, React, Prisma, and PostgreSQL (Neon). This application demonstrates the shared schema with tenant ID approach for multi-tenancy.

## Features

- **Multi-tenant Architecture**: Shared schema with tenant isolation using tenant IDs
- **Authentication**: JWT-based authentication with role-based access control (ADMIN/MEMBER)
- **Subscription Management**: FREE and PRO plans with feature gating
- **CRUD Operations**: Full note management with tenant isolation
- **Real-time UI**: React frontend with responsive design
- **Database**: PostgreSQL with Prisma ORM
- **Deployment Ready**: Configured for Vercel deployment

## Tech Stack

### Backend
- Node.js & Express.js
- TypeScript
- Prisma ORM
- PostgreSQL (Neon)
- JWT Authentication
- bcrypt for password hashing

### Frontend
- React 18
- Vite
- Axios for API calls
- React Router for navigation
- JWT decoding

## Project Structure

```
multi-tenant-notes-app/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── vercel.json
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── services/
    │   └── App.jsx
    ├── package.json
    └── vercel.json
```

## Quick Start

### Prerequisites
1. Node.js 18+ installed
2. A Neon PostgreSQL database
3. Git

### Setup Instructions

1. **Environment Variables**: 
   - Copy `backend/.env.example` to `backend/.env`
   - Fill in your Neon DATABASE_URL and JWT_SECRET

2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   npx prisma migrate dev --name init
   npx prisma db seed
   npm run dev
   ```

3. **Frontend Setup** (in a new terminal):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the Application**:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5001

## Test Accounts

All test accounts use the password: `password`

- **Acme Inc. (FREE plan)**:
  - admin@acme.test (ADMIN)
  - user@acme.test (MEMBER)

- **Globex Corporation (FREE plan)**:
  - admin@globex.test (ADMIN)
  - user@globex.test (MEMBER)

## Multi-Tenancy Features

- **Data Isolation**: Each tenant's data is completely isolated
- **Subscription Plans**: FREE (3 notes max) and PRO (unlimited)
- **Role-Based Access**: Admin users can upgrade subscriptions
- **Tenant Context**: All operations are scoped to the user's tenant

## Deployment

The application is configured for Vercel deployment:

1. Push to GitHub
2. Create two Vercel projects (backend and frontend)
3. Set environment variables
4. Deploy!

For detailed deployment instructions, see the original setup guide.

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Notes
- `GET /api/notes` - Get all notes for tenant
- `POST /api/notes` - Create new note
- `GET /api/notes/:id` - Get specific note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note

### Tenants
- `POST /api/tenants/:slug/upgrade` - Upgrade subscription (Admin only)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request