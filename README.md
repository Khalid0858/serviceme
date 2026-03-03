# 🔧 ServiceMe Premium — Setup & Deployment Guide

**Bangladesh's #1 On-Demand Home Maintenance Platform**  
Built by: Green University of Bangladesh, CSE Dept — Design Project I (CSE 308)

---

## 📁 Project Structure

```
serviceme-premium/
├── frontend/               ← React 18 + Vite app
│   ├── src/
│   │   ├── App.jsx         ← Full platform (all pages & panels)
│   │   └── main.jsx        ← Entry point
│   ├── index.html
│   ├── vite.config.js
│   ├── vercel.json         ← Vercel SPA routing
│   └── package.json
│
├── backend/                ← Node.js + Express REST API
│   ├── server.js           ← All API routes
│   ├── schema.sql          ← MySQL database schema + seed data
│   ├── package.json
│   └── .env.example        ← Copy to .env and fill in your values
│
└── README.md
```

---

## 🖥️ Pages & Panels

| Page | Route/Tab | Description |
|------|-----------|-------------|
| Home | `/` | Hero, stats, services, providers, reviews |
| Services | Services nav | Search + filter all 12 services |
| Providers | Providers nav | Browse & book verified technicians |
| Booking | Book Now | 3-step booking wizard |
| Login/Register | Auth tabs | Customer / Provider / Admin login |
| Customer Dashboard | After login | Bookings, reviews, payments, notifications |
| Admin Panel | After admin login | Analytics, manage all bookings/users/providers |
| Provider Panel | After provider login | Accept jobs, schedule, earnings, reviews |

---

## ⚡ Quick Start (Local)

### Step 1 — Set up the Database

1. Start **XAMPP** and open **phpMyAdmin** → `http://localhost/phpmyadmin`
2. Click **SQL** tab and paste the contents of `backend/schema.sql`
3. Click **Go** — database and tables will be created automatically

**Or via MySQL CLI:**
```bash
mysql -u root -p < backend/schema.sql
```

---

### Step 2 — Start the Backend

```bash
cd backend

# Copy environment file
cp .env.example .env

# Edit .env with your MySQL password
# DB_PASS=your_mysql_password

# Install dependencies
npm install

# Start development server (with auto-restart)
npm run dev

# OR start production server
npm start
```

✅ API will run at: `http://localhost:5000`  
Test it: open browser → `http://localhost:5000` → should show API status

---

### Step 3 — Start the Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

✅ App will run at: `http://localhost:5173`

---

## 🔐 Default Login Credentials

All seeded accounts use password: **`admin123`**

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@serviceme.com | admin123 |
| Provider | karim@serviceme.com | admin123 |
| Provider | sumon@serviceme.com | admin123 |
| Customer | nadia@example.com | admin123 |

> On the Login page, select the correct **role tab** (Customer / Provider / Admin) before signing in.

---

## 🌐 Deploy Frontend to Vercel

### Option A — Vercel CLI
```bash
# Install Vercel CLI globally
npm i -g vercel

cd frontend
npm run build
vercel --prod
```

### Option B — GitHub + Vercel Dashboard
1. Push your project to **GitHub**
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Set the **Root Directory** to `frontend`
5. Framework: **Vite**
6. Build Command: `npm run build`
7. Output Directory: `dist`
8. Click **Deploy** → you'll get a live URL!

---

## ☁️ Deploy Backend (Free Options)

### Railway (Recommended — free tier)
1. Go to [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. Add **MySQL** plugin from the Railway dashboard
4. Set environment variables from your `.env`
5. Deploy! Railway auto-detects Node.js

### Render
1. Go to [render.com](https://render.com)
2. New Web Service → connect GitHub
3. Build: `npm install`  |  Start: `node server.js`
4. Add environment variables
5. Deploy

---

## 📡 API Endpoints Reference

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API health check |
| POST | `/api/register` | Create account |
| POST | `/api/login` | Login, get JWT token |
| GET | `/api/services` | List all services |
| GET | `/api/providers` | List all providers |

### Customer (requires JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/me` | Get my profile |
| POST | `/api/bookings` | Create booking |
| GET | `/api/bookings` | Get my bookings |
| POST | `/api/reviews` | Submit a review |

### Provider (requires JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/provider/jobs` | Get available jobs |
| POST | `/api/provider/jobs/:id/accept` | Accept a job |

### Admin (requires JWT + admin role)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Platform statistics |
| GET | `/api/admin/bookings` | All bookings |
| GET | `/api/admin/users` | All users |
| PATCH | `/api/admin/providers/:id/verify` | Verify a provider |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Custom CSS (no framework) |
| Backend | Node.js, Express.js |
| Database | MySQL 8 (via mysql2 driver) |
| Auth | JWT + bcrypt |
| Fonts | Outfit, Plus Jakarta Sans (Google Fonts) |
| Deployment | Vercel (frontend), Railway/Render (backend) |

---

## 👨‍💻 Team

| Name | ID | Role |
|------|----|------|
| Md. Ruhul Amin | 231002031 | Leader |
| Md. Khalid Hasan | 231002008 | Co-Leader |
| Abu Bakkar Siddik | 231002015 | Member |

**Green University of Bangladesh**  
Department of Computer Science and Engineering  
Course: CSE 308 — Design Project I (Fall 2025)
