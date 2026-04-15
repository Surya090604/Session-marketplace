# Sessions Marketplace 🚀

## 📌 Overview

A full-stack web application where users can browse sessions and book them, while creators can create and manage sessions.

---

## 🛠 Tech Stack

* Frontend: React (with Tailwind CSS)
* Backend: Django + Django REST Framework
* Database: PostgreSQL
* Auth: JWT-based authentication (OAuth simulated via email)
* Infrastructure: Docker (backend + database)

---

## ⚙️ Setup Instructions

### 1. Clone repository

```bash
git clone <your-repo-url>
cd sessions-marketplace
```

---

### 2. Run using Docker

```bash
docker-compose up --build
```

---

### 3. Start frontend

```bash
cd frontend
npm install
npm start
```

---

## 🔐 Authentication

* Login via email (simulated OAuth)
* Backend issues JWT tokens
* Token stored in localStorage

---

## 👥 Roles

* **User** → Browse and book sessions
* **Creator** → Create and manage sessions

(Currently role is simulated based on email)

---

## 📦 API Endpoints

### Auth

* POST `/api/auth/oauth/`

### Sessions

* GET `/api/sessions/`
* POST `/api/sessions/`

### Bookings

* GET `/api/bookings/`
* POST `/api/bookings/`

---

## 🧪 Demo Flow

1. Login using email
2. View sessions
3. Create session (creator)
4. Book session
5. View bookings

---

## ⚠️ Notes

* OAuth is simulated using email login for simplicity.
* Project focuses on core full-stack functionality.

---

## 🚀 Future Improvements

* Real OAuth (Google/GitHub)
* Payment integration
* Image uploads (S3/MinIO)
* Role-based backend enforcement
