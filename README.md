# Expense.io - Personal Expense Tracker

A production-ready, fully responsive MERN stack application for tracking income and expenses, designed to support sustainable economic growth (SDG Goal 8).

## Features
- **Secure Authentication**: JWT-based login/register with bcrypt hashing.
- **Interactive Dashboard**: Financial summaries and recent transaction tracking.
- **Full CRUD Management**: Add, edit, delete, and filter transactions.
- **Data Visualization**: Dynamic Pie, Bar, and Line charts using Chart.js.
- **Excel Export**: Download financial data in `.xlsx` format.
- **Responsive Design**: Mobile-first UI built with Tailwind CSS.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Chart.js, Lucide Icons, Axios.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose).
- **Security**: JWT, bcrypt, Helmet.

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB Atlas account or local MongoDB

### Backend Setup
1. Navigate to `/backend`.
2. Install dependencies: `npm install`.
3. Create a `.env` file and add your `MONGO_URI` and `JWT_SECRET`.
4. (Optional) Seed data: `node seed.js`.
5. Start server: `npm start` or `npm run dev`.

### Frontend Setup
1. Navigate to `/frontend`.
2. Install dependencies: `npm install`.
3. Start dev server: `npm run dev`.

## Deployment Guide

### Backend (Render/Heroku)
1. Push the `backend` folder to a new GitHub repo or use a monorepo.
2. Connect to Render.com.
3. Set environment variables in Render dashboard.
4. Build command: `npm install`.
5. Start command: `node server.js`.

### Frontend (Netlify/Vercel)
1. Push `frontend` folder to GitHub.
2. Connect to Netlify/Vercel.
3. Set build command: `npm run build`.
4. Set output directory: `dist`.

### Database (MongoDB Atlas)
1. Create a cluster.
2. Whitelist your IP (or 0.0.0.0/0).
3. Copy the connection string to your `.env`.
