# 🎫 Event Registration System — MERN Stack

> **Experiment 6 · Full Stack Development · SE Computer Engineering**
> Fr. Conceicao Rodrigues College of Engineering

A full-stack Event Registration application built with the **MERN** stack (MongoDB, Express.js, React, Node.js).

---

## 📁 Project Structure

```
event-registration/
├── backend/
│   ├── config/
│   │   └── db.js                # MongoDB connection
│   ├── middleware/
│   │   └── errorHandler.js      # Global error handler
│   ├── models/
│   │   └── Registration.js      # Mongoose schema
│   ├── routes/
│   │   └── registrations.js     # CRUD API routes
│   ├── .env.example             # Environment template
│   ├── package.json
│   └── server.js                # Express entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── RegistrationForm.jsx
│   │   │   └── RegistrationList.jsx
│   │   ├── hooks/
│   │   │   └── useRegistrations.js
│   │   ├── services/
│   │   │   └── registrationService.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

| Tool | Version | Download |
|------|---------|----------|
| Node.js | v18+ | https://nodejs.org |
| npm | v9+ | (comes with Node) |
| MongoDB Atlas account | — | https://cloud.mongodb.com |
| VS Code | any | https://code.visualstudio.com |

---

## 🗄️ Step-by-Step: Connect MongoDB Atlas

> Follow these steps carefully before running the project.

### Step 1 — Create a MongoDB Atlas Account

1. Go to **https://cloud.mongodb.com**
2. Click **"Try Free"** → Sign up with Google or email
3. Choose the **Free (M0)** tier when prompted

---

### Step 2 — Create a Cluster

1. After login, click **"Build a Database"**
2. Select **M0 FREE** (shared cluster)
3. Choose a cloud provider (AWS recommended) and the region **closest to you**
   - India users: select **Mumbai (ap-south-1)**
4. Give your cluster a name (e.g. `event-registration-cluster`)
5. Click **"Create"** — this takes ~2 minutes

---

### Step 3 — Create a Database User

> This user/password goes in your connection string — NOT your Atlas login.

1. In the left sidebar click **"Database Access"**
2. Click **"Add New Database User"**
3. Authentication method: **Password**
4. Set a username: e.g. `appuser`
5. Set a strong password (no `@` or `/` — they break URI strings)
   - ✅ Good: `MyPass123`
   - ❌ Bad:  `My@Pass/123`
6. Under "Database User Privileges" select **"Read and Write to Any Database"**
7. Click **"Add User"**

---

### Step 4 — Whitelist Your IP Address

> Atlas blocks all IPs by default. You must allow your IP to connect.

1. In the left sidebar click **"Network Access"**
2. Click **"Add IP Address"**
3. **For development**: click **"Allow Access From Anywhere"** → adds `0.0.0.0/0`
   - ⚠️ For production, restrict this to your server's actual IP
4. Click **"Confirm"**

---

### Step 5 — Get Your Connection String

1. Go to **"Database"** in the left sidebar
2. Click **"Connect"** on your cluster
3. Select **"Connect your application"**
4. Driver: **Node.js** | Version: **5.5 or later**
5. Copy the connection string — it looks like:
   ```
   mongodb+srv://appuser:<password>@event-registration-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with your actual password from Step 3
7. Add your database name before `?`:
   ```
   mongodb+srv://appuser:MyPass123@event-registration-cluster.xxxxx.mongodb.net/event-registration?retryWrites=true&w=majority
   ```

---

### Step 6 — Configure Backend Environment

```bash
# Navigate to the backend folder
cd event-registration/backend

# Copy the example env file
cp .env.example .env
```

Open `.env` and fill in your values:

```env
MONGO_URI=mongodb+srv://appuser:MyPass123@event-registration-cluster.xxxxx.mongodb.net/event-registration?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
```

> ⚠️ **IMPORTANT**: Never commit your `.env` file. It is already listed in `.gitignore`.

---

## 🛠️ Installation & Running

### Backend

```bash
# 1. Go to backend folder
cd event-registration/backend

# 2. Install dependencies
npm install

# 3. Start in development mode (auto-restarts on file changes)
npm run dev

# You should see:
# 🚀  Server running on port 5000
# ✅  MongoDB connected: event-registration-cluster.xxxxx.mongodb.net
```

### Frontend

Open a **new terminal**:

```bash
# 1. Go to frontend folder
cd event-registration/frontend

# 2. Copy env file
cp .env.example .env

# 3. Install dependencies
npm install

# 4. Start the Vite dev server
npm run dev

# You should see:
# ➜  Local:   http://localhost:5173/
```

Open **http://localhost:5173** in your browser. ✅

---

## 📡 API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| `POST` | `/registrations` | Register a user | `{ name, email, eventName, phone? }` |
| `GET` | `/registrations` | Get all registrations | — |
| `GET` | `/registrations?event=Tech` | Filter by event name | — |
| `GET` | `/registrations/:id` | Get single registration | — |
| `DELETE` | `/registrations/:id` | Cancel registration | — |
| `GET` | `/health` | Server health check | — |

### Sample Request — Register User

```http
POST http://localhost:5000/api/registrations
Content-Type: application/json

{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "eventName": "Tech Symposium 2025",
  "phone": "+91 98765 43210"
}
```

### Sample Response — Success (201)

```json
{
  "success": true,
  "message": "Successfully registered for \"Tech Symposium 2025\"",
  "data": {
    "_id": "665f1a2b3c4d5e6f7a8b9c0d",
    "name": "Priya Sharma",
    "email": "priya@example.com",
    "eventName": "Tech Symposium 2025",
    "phone": "+91 98765 43210",
    "createdAt": "2025-06-05T10:30:00.000Z",
    "updatedAt": "2025-06-05T10:30:00.000Z"
  }
}
```

### Sample Response — Duplicate Registration (409)

```json
{
  "success": false,
  "message": "Already registered: duplicate value for [email + eventName]"
}
```

### Sample Response — Validation Error (422)

```json
{
  "success": false,
  "message": "Request validation failed",
  "errors": [
    { "field": "email", "message": "Must be a valid email address" },
    { "field": "name",  "message": "Name must be 2–80 characters" }
  ]
}
```

---

## 🗃️ Database Schema

**Collection: `registrations`**

```js
{
  _id:       ObjectId,      // Auto-generated by MongoDB
  name:      String,        // Required, 2–80 chars
  email:     String,        // Required, lowercased, regex validated
  eventName: String,        // Required, max 100 chars
  phone:     String | null, // Optional, 7–15 chars
  createdAt: Date,          // Auto (timestamps: true)
  updatedAt: Date           // Auto (timestamps: true)
}
```

**Indexes:**
- `{ email: 1, eventName: 1 }` — **Unique** (prevents duplicate registration per event)
- `{ eventName: 1 }` — For fast event-based filtering

---

## 🧪 Testing with Postman

1. Download Postman: https://www.postman.com/downloads/
2. Create a new collection called **"Event Registration"**
3. Add these requests:

| Name | Method | URL |
|------|--------|-----|
| Register User | POST | `http://localhost:5000/api/registrations` |
| Get All | GET | `http://localhost:5000/api/registrations` |
| Filter by Event | GET | `http://localhost:5000/api/registrations?event=Tech` |
| Cancel Registration | DELETE | `http://localhost:5000/api/registrations/:id` |
| Health Check | GET | `http://localhost:5000/health` |

For the POST request, set Body → **raw** → **JSON**.

---

## 🌐 Pushing to GitHub

```bash
# 1. Navigate to project root
cd event-registration

# 2. Initialise git
git init

# 3. Stage all files (.gitignore will exclude node_modules and .env)
git add .

# 4. First commit
git commit -m "feat: initial MERN Event Registration System"

# 5. Create a new repo on github.com, then link it:
git remote add origin https://github.com/<your-username>/event-registration.git

# 6. Push
git branch -M main
git push -u origin main
```

> ✅ Your `.env` file is in `.gitignore` — it will NOT be pushed.
> ✅ `node_modules/` is also excluded — teammates run `npm install` to restore.

---

## 🔧 Error Handling Summary

| Scenario | HTTP Code | Handled By |
|----------|-----------|------------|
| Missing required field | 422 | express-validator |
| Invalid email format | 422 | express-validator |
| Same email + same event | 409 | MongoDB unique index → errorHandler |
| Invalid MongoDB ID in URL | 400 | Mongoose CastError → errorHandler |
| Registration not found | 404 | Route handler |
| DB connection failure | — | process.exit(1) at startup |
| Unhandled promise rejection | — | process.on('unhandledRejection') |

---

## 💡 Key Concepts Demonstrated

- ✅ Three-tier architecture (Frontend → Backend → MongoDB)
- ✅ RESTful API design with proper HTTP status codes
- ✅ Mongoose schema validation with custom validators
- ✅ Compound unique indexes at the database level
- ✅ Centralised error handling middleware
- ✅ Input sanitisation (email normalisation, trim, length limits)
- ✅ Optimistic UI updates (instant feedback before server confirms)
- ✅ Two-click delete confirmation (prevents accidental cancellations)
- ✅ Axios interceptors for consistent error messaging
- ✅ Graceful server shutdown (SIGTERM/SIGINT handling)
- ✅ Environment variable management with `.env.example`

---

## 📚 References

| Resource | URL |
|----------|-----|
| MongoDB Atlas Docs | https://www.mongodb.com/docs/atlas/ |
| Mongoose Docs | https://mongoosejs.com/docs/ |
| Express.js Docs | https://expressjs.com/ |
| React Docs | https://react.dev/ |
| Vite Docs | https://vitejs.dev/ |
| express-validator | https://express-validator.github.io/ |
| react-hot-toast | https://react-hot-toast.com/ |
