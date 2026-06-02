<div align="center">

# 🎯 Craptitude

**A modern, distraction-free aptitude assessment platform for focused preparation.**

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](#)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-F2F4F9?style=for-the-badge&logo=spring-boot)](https://spring.io/projects/spring-boot)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](#)
[![MySQL](https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

[Live Demo](#) · [Report Bug](#) · [Request Feature](#)

</div>

---

## 📖 Project Overview

**Craptitude** is a comprehensive full-stack aptitude preparation platform designed to help users prepare for quantitative, logical, verbal, and data interpretation assessments. 

Built with a clean, highly professional UI similar to modern enterprise examination platforms, it minimizes distractions and maximizes focus. It provides real-time analytics, topic-wise practice, and timed exam modes to simulate real testing environments.

### 💡 The Problem it Solves
Most aptitude platforms are cluttered with ads, unnecessary animations, and confusing navigation. Craptitude solves this by offering a zero-distraction, highly performant environment tailored strictly for learning, self-assessment, and performance tracking.

### 🎯 Target Users
- Students preparing for campus placements
- Professionals studying for competitive exams
- Anyone looking to improve their quantitative and logical reasoning skills

---

## 🚀 Live Demo

> **Frontend Deployment:** [https://craptitude.vercel.app](#) *(Placeholder)* <br>
> **Backend Deployment:** [https://craptitude-api.onrender.com](#) *(Placeholder)*

### 📸 Screenshots
*(Add screenshots here once deployed)*

| Dashboard Overview | Assessment Mode |
| :---: | :---: |
| <img src="https://via.placeholder.com/600x350/0f172a/ffffff?text=Dashboard+Analytics" alt="Dashboard" /> | <img src="https://via.placeholder.com/600x350/0f172a/ffffff?text=Timed+Assessment" alt="Assessment" /> |

| Practice Session | Result Analysis |
| :---: | :---: |
| <img src="https://via.placeholder.com/600x350/0f172a/ffffff?text=Topic-wise+Practice" alt="Practice" /> | <img src="https://via.placeholder.com/600x350/0f172a/ffffff?text=Detailed+Scorecard" alt="Results" /> |

---

## ✨ Key Features

- 🔐 **Secure Authentication:** JWT-based stateless authentication system.
- 🧠 **Dynamic Question Bank:** Covers Quantitative, Logical, Verbal, and Data Interpretation.
- 📚 **Practice Mode:** Topic-wise learning with instant feedback and detailed explanations.
- ⏱️ **Assessment Mode:** Full-screen, timed examinations with auto-submit functionality.
- 📊 **Performance Analytics:** Visual dashboard tracking accuracy trends and topic strengths.
- 📑 **Detailed Result Reviews:** Question-by-question breakdown of past attempts.
- 🎨 **Exam-Focused UI:** Dark/slate theme optimized for long reading sessions without eye strain.

---

## 💻 Tech Stack

### Frontend
- **Framework:** React.js (Vite)
- **Styling:** Tailwind CSS v4
- **Routing:** React Router v6
- **Data Visualization:** Recharts
- **Icons:** Lucide React
- **API Client:** Axios

### Backend
- **Framework:** Spring Boot 3.2 (Java 17)
- **Security:** Spring Security 6.2 + JWT
- **ORM:** Spring Data JPA (Hibernate)
- **Build Tool:** Maven

### Database & Cloud
- **Database:** MySQL 8
- **Frontend Hosting:** Vercel
- **Backend Hosting:** Render
- **DB Hosting:** Railway

---

## 🏗️ Architecture Overview

The system follows a scalable **Client-Server Architecture**:
1. The **React SPA** handles routing, state, and UI, communicating asynchronously with the backend.
2. The **Spring Boot REST API** secures endpoints using a custom JWT filter chain.
3. A strict **DTO (Data Transfer Object)** pattern ensures internal DB entities never leak to the client.
4. **Global Exception Handling** guarantees standard JSON error envelopes for graceful frontend UI feedback.

```mermaid
graph TD
    Client[React SPA Client] -->|HTTPS REST API| API[Spring Boot Application]
    API -->|JWT Validation| Security[Spring Security Filter Chain]
    Security --> Controller[REST Controllers]
    Controller --> Service[Business Logic Layer]
    Service --> Repository[Spring Data JPA]
    Repository --> DB[(MySQL Database)]
```

---

## 📂 Folder Structure

<details>
<summary>Click to expand directory tree</summary>

```text
Craptitude/
├── backend/
│   ├── src/main/java/com/craptitude/
│   │   ├── config/          # Security & CORS configuration
│   │   ├── controller/      # REST API Endpoints
│   │   ├── dto/             # Request & Response DTOs
│   │   ├── entity/          # JPA Entities (User, Question, etc.)
│   │   ├── exception/       # Global error handling
│   │   ├── repository/      # Database interfaces
│   │   ├── security/        # JWT utilities & filters
│   │   └── service/         # Business logic
│   └── src/main/resources/
│       ├── application.properties
│       └── data.sql         # Seed data script
└── frontend/
    ├── src/
    │   ├── api/             # Axios instances and API services
    │   ├── components/      # Reusable UI components
    │   ├── context/         # AuthProvider & Context
    │   ├── hooks/           # Custom hooks (e.g., useTimer)
    │   ├── pages/           # Route components (Auth, Dashboard, etc.)
    │   └── utils/           # Helper functions
    ├── tailwind.config.js
    └── vite.config.js
```
</details>

---

## ⚙️ Installation & Local Setup

### Prerequisites
- Node.js (v18+)
- Java 17 (JDK)
- MySQL (v8.0+)
- Maven

### 1. Database Setup
Ensure MySQL is running locally and execute:
```sql
CREATE DATABASE craptitude;
```

### 2. Backend Setup
```bash
# Clone the repository
git clone https://github.com/yourusername/craptitude.git
cd craptitude/backend

# Run the Spring Boot application (will auto-seed 100 questions)
./mvnw spring-boot:run
```
*(Default DB credentials can be edited in `backend/src/main/resources/application.properties`)*

### 3. Frontend Setup
```bash
# Open a new terminal and navigate to frontend
cd ../frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```
Ensure your `.env` contains:
```env
VITE_API_BASE_URL=http://localhost:8080/api
```
```bash
# Start the development server
npm run dev
```
Visit `http://localhost:5173` in your browser.

---

## 🔌 API Endpoints

<details>
<summary>Authentication Endpoints</summary>

| Method | Route | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Authenticate user & return JWT |
</details>

<details>
<summary>Question & Test Endpoints</summary>

| Method | Route | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/questions` | Fetch paginated practice questions | 🔒 Yes |
| `GET` | `/api/tests` | Fetch available assessments | 🔒 Yes |
</details>

<details>
<summary>Assessment Endpoints</summary>

| Method | Route | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/attempts/{testId}/start` | Start a test timer | 🔒 Yes |
| `PUT` | `/api/attempts/{id}/answer` | Auto-save individual answer | 🔒 Yes |
| `POST` | `/api/attempts/{id}/submit` | Complete and grade test | 🔒 Yes |
| `GET` | `/api/results/{attemptId}` | Retrieve scorecard & review | 🔒 Yes |
</details>

<details>
<summary>Analytics Endpoints</summary>

| Method | Route | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/dashboard/stats` | Fetch performance graphs | 🔒 Yes |
</details>

---

## ⚡ Performance & Optimizations

- **Stateless Authentication:** Prevents server memory bloat via JWT validation.
- **DTO Pattern:** Reduces JSON payload sizes and hides sensitive internal entity states (like hashed passwords).
- **Index Optimization:** Database tables designed with foreign key constraints and optimized indexes for fast result aggregation.
- **Frontend State Management:** Utilized contextual state passing and optimized Recharts rendering to prevent unnecessary DOM repaints during timer countdowns.

---

## 🚢 Deployment

1. **Database:** Hosted on [Railway](https://railway.app) for zero-downtime MySQL managed instances.
2. **Backend:** Deployed as a Web Service on [Render](https://render.com), utilizing the `SPRING_DATASOURCE_URL` environment variables.
3. **Frontend:** Deployed globally on the Edge via [Vercel](https://vercel.com) using standard Vite build pipelines.

---

## 🗺️ Future Roadmap

- [ ] **Admin Panel:** Visual dashboard to CRUD questions and tests.
- [ ] **Bulk Upload:** Question upload portal via CSV/Excel.
- [ ] **Social Features:** Global leaderboards and competitive percentile rankings.
- [ ] **AI Integration:** Machine Learning recommendations for weak topic targeting.
- [ ] **Mock Tests:** Dedicated UI simulating real patterns of top-tier companies (TCS NQT, Amazon, etc.).

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👨‍💻 Author

**Your Name**
- 💼 LinkedIn: [linkedin.com/in/yourprofile](#)
- 🐙 GitHub: [@yourusername](https://github.com/yourusername)
- 🌐 Portfolio: [yourportfolio.com](#)

---

<div align="center">
  <b>If you like this project, don't forget to give it a ⭐!</b>
</div>
