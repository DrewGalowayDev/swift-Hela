# Swift Hela — Extra Mkopo

A Kenyan youth microfinance web platform built with React, Node.js, Express, and MySQL. Offers instant loan applications from Ksh 1,000 to 50,000 with M-Pesa payment integration.

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Framer Motion, React Router v6
- **Backend:** Node.js, Express, MySQL2, express-validator, Helmet
- **Payment:** Simulated M-Pesa STK Push

## Prerequisites of the larestr

- Node.js 18+
- MySQL 8+
- npm or yarn

## Setup

### 1. Database

Run the schema file to create the database and tables:

```bash
mysql -u root -p < swifthela/backend/src/db/schema.sql
```

### 2. Backend

```bash
cd swifthela/backend

# Install dependencies
npm install

# Configure environment variables
# Edit .env with your MySQL credentials
#   DB_HOST=localhost
#   DB_USER=root
#   DB_PASSWORD=yourpassword
#   DB_NAME=swifthela_db

# Start development server
npm run dev
```

The API will run on `http://localhost:5000`.

### 3. Frontend

```bash
cd swifthela/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will run on `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/applicants/check-eligibility` | Submit loan eligibility check |
| POST | `/api/payments/initiate` | Initiate M-Pesa payment |
| GET | `/api/health` | Health check |

## Project Structure

```
swifthela/
├── frontend/          # React + Vite app
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── pages/       # Route pages
│       ├── hooks/       # Custom React hooks
│       └── utils/       # Helper functions
├── backend/           # Express API server
│   └── src/
│       ├── routes/      # API route definitions
│       ├── controllers/ # Route handlers
│       ├── middleware/   # Validation & rate limiting
│       └── db/          # Database connection & schema
└── README.md
```

## Features

- Kenyan flag–inspired design theme
- Mobile-first responsive layout (375–480px)
- Form validation with react-hook-form
- Rate-limited API endpoints
- Animated page transitions (Framer Motion)
- Simulated M-Pesa STK push flow
- Recent loans activity ticker
- Security badges and trust indicators
