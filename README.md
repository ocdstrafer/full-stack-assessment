# UN SDG Events Management App

A modern, full-stack web application for managing events related to the **United Nations Sustainable Development Goals (SDGs)**.

## 🌍 About

This app allows users to browse the 17 UN SDGs, create and manage SDG-related events, register to attend events, and view event statistics through an interactive dashboard.

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite) |
| Backend | Node.js + Express.js |
| Database | MongoDB (Mongoose) |
| Authentication | JWT (JSON Web Tokens) |

## 📁 Project Structure

```
un-sdg-events-app/
├── client/          # React frontend (Vite)
├── server/          # Express.js backend API
├── README.md
└── .gitignore
```

## 🚀 Features

- Browse all 17 UN Sustainable Development Goals
- Full CRUD operations for SDG events
- User authentication (register/login)
- Event registration and attendee tracking
- Search and filter events by SDG goal, status, or keyword
- Interactive dashboard with event statistics
- Responsive, mobile-first design with dark mode
- Premium UI with glassmorphism and micro-animations

## 📦 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB
- npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/RobertGordonUniversity/un-sdg-events-app.git
cd un-sdg-events-app
```

2. Install backend dependencies:
```bash
cd server
npm install
```

3. Install frontend dependencies:
```bash
cd ../client
npm install
```

4. Create `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sdgevents
JWT_SECRET=your-secret-key-here
```

5. Seed the database:
```bash
cd server
node seeds/seed.js
```

6. Start the app:
```bash
# Terminal 1 - Backend
cd server && npm run dev

# Terminal 2 - Frontend
cd client && npm run dev
```

## 📝 API Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | /api/auth/register | Register a new user | No |
| POST | /api/auth/login | Login | No |
| GET | /api/goals | Get all 17 SDGs | No |
| GET | /api/goals/:number | Get single SDG | No |
| GET | /api/events | Get all events (filterable) | No |
| GET | /api/events/:id | Get single event | No |
| POST | /api/events | Create event | Yes |
| PUT | /api/events/:id | Update event | Yes |
| DELETE | /api/events/:id | Delete event | Yes |
| POST | /api/events/:id/register | Register for event | Yes |

## 🏫 School Project

This project was developed as a school assignment at Robert Gordon University. Full AI assistance was permitted.

## 📄 License

This project is for educational purposes.
