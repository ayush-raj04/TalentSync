# TalentSync 🚀
### Smart Hiring & Referral Management Platform

TalentSync is a full-stack recruitment management platform designed to bring candidates, recruiters, and administrators together in one place. It provides role-based workflows for job management, applications, candidate tracking, interview scheduling, and recruitment administration.

<p align="center">
  <a href="https://talentsync-ch00.onrender.com"><strong>🌐 Live Demo</strong></a>
  &nbsp;•&nbsp;
  <a href="https://github.com/ayush-raj04/TalentSync"><strong>Frontend Repository</strong></a>
  &nbsp;•&nbsp;
  <a href="https://github.com/ayush-raj04/TalentSync-backend"><strong>Backend Repository</strong></a>
</p>

---

## ✨ Overview

TalentSync helps organize the recruitment lifecycle through dedicated dashboards and access levels for:

- **Candidates** — browse available jobs, apply, manage resumes, track applications, and view interview details.
- **Recruiters** — post and manage jobs, review applicants, update application statuses, and schedule interviews.
- **Administrators** — manage users, review recruiter applications, oversee job postings, and access recruitment administration dashboards.

## 🧩 Key Features

### 🔐 Authentication & Access Control
- User signup and login
- JWT-based authentication
- Role-based authorization for Admin, Recruiter, and Candidate
- Password reset workflow

### 💼 Job Management
- Browse available job postings
- Recruiters can create and manage job listings
- View job details and company information
- Admin-level job oversight

### 📄 Applications & Resumes
- Candidates can apply for jobs
- Track application status
- Upload and manage resumes
- Recruiters can review applicants and access submitted resumes

### 📅 Interview Management
- Recruiters can schedule interviews for applicants
- Dedicated recruiter and candidate interview views
- Interview start and completion workflow

### 🛠️ Administration
- User management
- Recruiter application review and approval workflow
- Job and application oversight
- Admin dashboards and notifications

## 🧑‍💻 Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, JavaScript |
| Styling & UI | Tailwind CSS, shadcn/ui, Lucide React |
| HTTP Client | Axios |
| Routing | React Router |
| Backend | Java 17, Spring Boot 3.3 |
| Security | Spring Security, JWT, BCrypt |
| Persistence | Spring Data JPA, Hibernate |
| Database | PostgreSQL |
| Build Tool | Maven |
| Deployment | Render (Static Site + Docker Web Service) |

## 🏗️ Architecture

```text
                 ┌─────────────────────────┐
                 │     React Frontend      │
                 │   React + Vite + Axios  │
                 └────────────┬────────────┘
                              │ REST API
                              │ JWT
                 ┌────────────▼────────────┐
                 │    Spring Boot API      │
                 │ Controllers / Services │
                 │ Spring Security / JWT  │
                 └────────────┬────────────┘
                              │ JPA / Hibernate
                 ┌────────────▼────────────┐
                 │      PostgreSQL         │
                 └─────────────────────────┘
```

## 🔗 Live Deployment

| Component | Link |
|---|---|
| Frontend | [TalentSync Live](https://talentsync-ch00.onrender.com) |
| Backend API | [TalentSync Backend](https://talentsync-backend-7ppg.onrender.com) |

> **Deployment note:** The application is hosted on Render's free instance. The backend may take additional time to respond after a period of inactivity while the service starts.

## 📁 Repositories

- **Frontend:** [ayush-raj04/TalentSync](https://github.com/ayush-raj04/TalentSync)
- **Backend:** [ayush-raj04/TalentSync-backend](https://github.com/ayush-raj04/TalentSync-backend)

## ⚙️ Run Locally

### Prerequisites
- Node.js and npm
- Java 17
- Maven
- PostgreSQL

### 1. Clone the repositories

```bash
git clone https://github.com/ayush-raj04/TalentSync.git
git clone https://github.com/ayush-raj04/TalentSync-backend.git
```

### 2. Configure the backend

1. Open the backend project.
2. Configure your PostgreSQL connection and other required environment settings in the backend configuration.
3. Start the Spring Boot application:

```bash
mvn spring-boot:run
```

The backend is configured to run on port `8081` in the local development setup.

### 3. Configure and start the frontend

1. Open the frontend project.
2. Install dependencies:

```bash
npm install
```

3. Start the Vite development server:

```bash
npm run dev
```

4. Open the local URL shown by Vite (commonly `http://localhost:5173`).

> Keep credentials, JWT secrets, database passwords, and mail settings out of source control. Configure them locally or through your deployment environment.

## 🗺️ Future Improvements

- Stronger password validation and user-facing form feedback
- Expanded automated testing for API and role-based workflows
- Improved deployment monitoring and error handling
- Additional recruitment analytics and reporting

## 👨‍💻 Author

**Ayush Raj**

- GitHub: [@ayush-raj04](https://github.com/ayush-raj04)

---

<p align="center">
  <strong>TalentSync — Bringing the hiring journey together.</strong>
</p>
