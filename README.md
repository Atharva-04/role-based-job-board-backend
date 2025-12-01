# 📌 Role-Based Job Board Backend

A backend API where recruiters can post/manage jobs and candidates can browse and apply.  
Built as part of backend development & role-based access learning.

---

## 🚀 Tech Stack

| Tool | Purpose |
|------|---------|
| Node.js + Express | REST API |
| PostgreSQL | Database Layer |
| JWT Auth (Planned) | Authentication |
| dotenv | Environment Config |
| Nodemon | Dev Automation |

---

## 🛠 Installation

```sh
git clone <repo-url>
cd role-based-job-board-backend
npm install

🔧 Run
npm run dev


Visit:
👉 http://localhost:5000/


📍 API Routes

| Method | Route            | Description                             |
| ------ | ---------------- | --------------------------------------- |
| POST   | `/auth/register` | Register user                           |
| POST   | `/auth/login`    | Login user + generate token             |
| GET    | `/jobs`          | Fetch jobs                              |
| POST   | `/jobs`          | Post new job (Recruiter only — planned) |


📂 Project Structure
src/
 ├─ config/
 ├─ middleware/
 ├─ models/
 ├─ routes/
 │    ├─ authRoutes.js
 │    └─ jobRoutes.js
 └─ server.js


🚧 Features in Progress

JWT auth

Role restrictions (Recruiter vs Candidate)

Swagger documentation

Apply-to-job workflow

✨ More improvements planned soon.

---

If you want, I can also generate a `README.md` file automatically in your project folder — just say the word 😎
