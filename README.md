Smart Expense Tracker – API and Angular UI

COMP 3033 – Web Frameworks & APIs
Project Assignment 2 – Instructor: Eduardo Jaime

Project Overview

The Smart Expense Tracker is a full-stack web application designed to help users track expenses, organize categories, and view analytical summaries. The application includes secure authentication (local and Google OAuth), protected API endpoints, dashboard analytics, and a modern Angular-based user interface.

This repository contains two main components:

smart-expense-tracker-api – Node.js/Express REST API with MongoDB, JWT authentication, and Swagger documentation.

smart-expense-tracker-ui – Angular frontend application for interacting with the API.

This project was developed for COMP 3033 Project Assignment 2 at Georgian College.

Live Deployment Links

(Replace these once deployed.)

API URL:
https://your-api-url.onrender.com

Swagger Documentation:
https://your-api-url.onrender.com/api-docs

Frontend Angular App (optional if deployed):
https://your-frontend-url.web.app

Security Token Requirement

All protected API routes require a valid JWT token in the request header:

Authorization: Bearer <token>


Tokens are issued after registering or logging in, or through Google OAuth.

API Features
Authentication

Register with email and password

Login with email and password

Google OAuth 2.0 login

JWT-based authorization

User profile endpoint

Expense Management

Create an expense

View all expenses

Update an expense

Delete an expense

Category Management

Add new categories

View categories

Edit categories

Delete categories

Dashboard Analytics

Total monthly expenses

Category-wise analytics

Aggregated datasets for visual charts

Additional Features

Input validation

Error handling middleware

Swagger documentation

Environment-based configurations

Technologies Used
Backend

Node.js

Express.js

MongoDB Atlas

Mongoose

Passport.js (Google OAuth)

JSON Web Tokens (JWT)

bcrypt.js

dotenv

Swagger UI

Frontend

Angular

Angular Material

Chart.js

Reactive Forms

Route Guards

HTTP Services

Project Structure
smartexpensetracker/
│
├── smart-expense-tracker-api/
│   ├── app.js
│   ├── bin/www
│   ├── config/
│   │   ├── db.js
│   │   ├── passport.js
│   │   └── swagger.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Expense.js
│   │   └── Category.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── expenses.js
│   │   ├── categories.js
│   │   └── dashboard.js
│   ├── package.json
│   └── README.md
│
└── smart-expense-tracker-ui/
    ├── src/app/
    │   ├── core/
    │   ├── features/
    │   ├── guards/
    │   ├── services/
    │   └── app.routes.ts
    ├── angular.json
    ├── package.json
    └── README.md

How to Run the Project Locally
1. Clone the repository
git clone https://github.com/vanshgits/smartexpensetracker.git
cd smartexpensetracker

Backend (API) Setup
Step 1: Navigate to the API folder
cd smart-expense-tracker-api

Step 2: Install dependencies
npm install

Step 3: Create a .env file
MONGO_URI=<your_mongo_atlas_connection_string>
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:4200
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3000/auth/google/callback

Step 4: Start the backend
npm run dev


The API runs at:

http://localhost:3000


Swagger documentation:

http://localhost:3000/api-docs

Frontend (Angular UI) Setup
Step 1: Navigate to the UI folder
cd ../smart-expense-tracker-ui

Step 2: Install dependencies
npm install

Step 3: Run Angular
ng serve


The UI runs at:

http://localhost:4200

Example API Usage (Postman)
Login request
POST /auth/login
{
  "email": "test@example.com",
  "password": "123456"
}

Create Expense
POST /expenses
Authorization: Bearer <token>

{
  "title": "Groceries",
  "amount": 25.75,
  "category": "Food",
  "date": "2025-12-05"
}

Deployment Instructions (Render or Azure)

Push the repository to GitHub.

Create a new service on Render or Azure.

Add the required environment variables.

Install dependencies automatically.

Use this start command:

node ./bin/www


After deployment, update:

Live API URL

Swagger URL

Instructor Token (Required for Submission)

(Replace this with a real token generated from your deployed API.)

<insert_token_here>

Credits

Developed by: Vanshit Amin
Course: COMP 3033 – Web Frameworks & APIs
Instructor: Eduardo Jaime
Institution: Georgian College