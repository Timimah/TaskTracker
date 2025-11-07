# TaskTracker Lite ✅  
A minimal full-stack task management application built using **Django REST Framework** (backend) and **React + Zustand + TailwindCSS** (frontend). The app allows users to register, log in, create tasks, mark tasks as completed, and manage access roles using Django Groups.

---

## 🚀 Tech Stack

### **Backend**
- Django
- Django REST Framework (DRF)
- Django Groups for Role-Based Access
- PostgreSQL / SQLite (any supported DB)
- drf-yasg (Swagger API Docs)

### **Frontend**
- React (Vite setup)
- Zustand (State Management)
- Tailwind CSS (Styling)
- Axios (HTTP Requests)
- React Router

---

## ✨ Features

| Feature | Description |
|--------|-------------|
| User Registration & Login | Users can sign up, log in, and maintain authenticated sessions |
| Token-Based Authentication | JWT / Session Authentication supported |
| Create & Manage Tasks | Users can add, update and delete only their own tasks |
| Role System | Users can be assigned **Member** or **Manager** roles |
| Manager Privileges | Manager can see all tasks and promote other users |
| Swagger API Testing | `/swagger/` provides interactive API testing |
| Modern Frontend UI | Responsive, fast and minimal UI with Tailwind |

---

## 🗂️ Project Structure

```plaintext
TaskTracker/
│
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── myproject/
│   ├── users/               # Custom User App + API
│   │   └── migrations/
│   └── tasks/               # Optional extra app
│  
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── api/             # Axios instance & API functions
        ├── store/           # Zustand global state
        ├── pages/           # Route pages (Login, Dashboard, Admin)
        └── components/      # Reusable UI components
```
---

## 🔐 User Roles

| Role | Description |
|------|-------------|
| **Member** | Can create/view/edit/delete only their own tasks |
| **Manager** | Can view all tasks and promote users |

Roles are assigned using Django Admin → **Groups**.

---

## 📌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/users/` | Register a new user |
| `POST` | `/api/token/` | Log in + get auth token |
| `GET` | `/api/tasks/` | List tasks (filtered to user unless Manager) |
| `POST` | `/api/tasks/` | Create a new task |
| `PATCH` | `/api/tasks/{id}/` | Update task |
| `DELETE` | `/api/tasks/{id}/` | Delete task |
| `POST` | `/api/users/{id}/promote/` | (Manager) Promote user to Manager |

---

## 🛠️ Setup & Installation

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
### Open Swagger at:
```
# http://localhost:8000/swagger/
```
### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
### Open the app in browser:
```
http://localhost:5173/
```
