
# MentorHub — Full-Stack Mentorship Platform

**Bookings • Payments • Referral System • Admin Analytics**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Live Frontend](https://img.shields.io/badge/Live%20Frontend-Online-brightgreen)](https://mentorhub-platform-frontend2.onrender.com)
[![Backend API](https://img.shields.io/badge/Backend%20API-Wake%20Server-blue)](https://mentorhub-platformbackend.onrender.com)
[![GitHub Stars](https://img.shields.io/github/stars/CodeLeoX16/MentorHub-platform?style=social)](https://github.com/CodeLeoX16/MentorHub-platform/stargazers)

**MentorHub** is a production-style, full-stack mentorship platform that connects mentors and mentees through a seamless booking and payment experience.

It provides secure authentication, role-based access control, Razorpay payment integration, referral management, automated email notifications, and an admin dashboard with financial analytics and CSV reporting.

## 🚀 Project Overview

- **Live Application:** [Open MentorHub](https://mentorhub-platform-frontend2.onrender.com)
- **Backend API:** [Wake / Ping Backend Server](https://mentorhub-platformbackend.onrender.com)
- **Technical Documentation:** [View Project Specifications (PDF)](https://drive.google.com/file/d/11MIoWRR3ekD4V28_qsQ_bKb40Lv884St/view?usp=drive_link)
- **GitHub Repository:** [MentorHub-platform](https://github.com/CodeLeoX16/MentorHub-platform)

> **Note:** The backend is hosted on Render's free tier and may spin down after inactivity. Before testing login, OTP verification, or bookings, open the Backend API link to wake the server.

---

## ✨ Key Highlights

- 🔐 **Secure Authentication:** JWT-based access and refresh token flow.
- 👥 **Role-Based Access Control:** Separate permissions for students, mentors, viewers, analysts, and admins.
- 💳 **Payment Integration:** Razorpay-powered booking and payment confirmation.
- 📅 **Booking Management:** Seamless mentorship session booking workflow.
- 🔗 **Referral System:** Shareable referral links with referral-aware student registration.
- 📊 **Admin Analytics:** Financial summaries, transaction aggregation, and dashboard statistics.
- 📥 **CSV Export:** Admin-only transaction and financial report downloads.
- 📧 **Automated Emails:** OTP, booking confirmations, and meeting details.
- 🔄 **Email Fallback:** Nodemailer SMTP with automatic Brevo HTTP API fallback when SMTP ports are blocked.
- ☁️ **Cloud Integrations:** Optional Cloudinary uploads and Zoom meeting integration.

---

## 📸 Project Preview

### 1. Landing Page

![MentorHub Landing Page](https://github.com/user-attachments/assets/4e0c80ee-7b8c-48eb-bf32-8babf70491dc)

### 2. Mentor Dashboard — Services

![Mentor Dashboard Services](https://github.com/user-attachments/assets/b18c2d2c-f66a-4b75-9685-c6a84f21e395)

### 3. Payment Modal — UPI QR and Payment Options

![Payment Modal](https://github.com/user-attachments/assets/e5360644-b66d-44fc-9757-d5899374a40f)

### 4. Payment Confirmation Emails

Both the student and mentor receive automated email notifications after successful booking confirmation.

<p align="center">
  <img src="https://github.com/user-attachments/assets/7de24b2e-0d06-4f56-a679-648e1c96d28c" width="45%" alt="Student Booking Confirmation Email" />
  <img src="https://github.com/user-attachments/assets/6130626f-2b0f-4f01-94f4-9899728dd7a4" width="45%" alt="Mentor Booking Confirmation Email" />
</p>

### 5. Admin Dashboard

<p align="center">
  <img src="https://github.com/user-attachments/assets/d07e0c61-6d12-4d30-8d6a-9d8d8577bda8" width="100%" alt="MentorHub Admin Dashboard" />
</p>

---

## 📑 Table of Contents

- [Why MentorHub?](#-why-mentorhub)
- [Core Features](#-core-features)
- [System Architecture](#-system-architecture)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Overview](#-api-overview)
- [Admin Scripts](#-admin-scripts)
- [Notable Files](#-notable-files)
- [Security Considerations](#-security-considerations)
- [Testing and CI](#-testing-and-ci)
- [Troubleshooting](#-troubleshooting)
- [Future Improvements](#-future-improvements)
- [License](#-license)

---

## 💡 Why MentorHub?

Finding the right guidance at the right time can make a significant difference in someone's career.

Students often struggle to find experienced mentors who can guide them through coding, interview preparation, technical learning, and career planning.

**MentorHub** aims to simplify this process by providing a centralized platform where:

- Students can discover mentors and book mentorship sessions.
- Mentors can manage their profiles, services, and availability.
- Students can securely pay for mentorship sessions.
- Both parties receive automated booking and meeting notifications.
- Administrators can monitor transactions and platform activity.

The goal is to make mentorship more accessible, organized, and effective.

---

## 🚀 Core Features

### 🔐 Authentication and Authorization
- Student and mentor registration.
- OTP-based email verification.
- Secure login using JWT authentication.
- Access and refresh token management.
- Protected routes and role-based authorization.

### 👨‍🏫 Mentor and Student Management
- Separate mentor and student accounts.
- Profile and skills management.
- Mentor services and availability.
- Role-aware dashboard interfaces.

### 📅 Booking Management
- Booking initiation and confirmation.
- Integrated payment workflow.
- Booking-related email notifications.
- Meeting details shared through confirmation emails.

### 💳 Payment Integration
- Razorpay payment gateway integration.
- UPI QR and payment options.
- Payment confirmation workflow.
- Transaction records for successful bookings.

### 🔗 Referral System
- Dedicated Refer & Earn page.
- Unique shareable referral links.
- Referral-aware student registration.
- HashRouter-compatible referral URLs.

Example:

```text
/#/refer-earn
/#/signup/student?ref=REFERRAL_CODE
```

### 📊 Admin Dashboard and Financial Analytics
- Admin-only dashboard access.
- Transaction summary and aggregation.
- Financial statistics and dashboard totals.
- CSV export for financial reports.
- Role-based access to reporting endpoints.

### 📧 Automated Email Notifications
- OTP verification emails.
- Student booking confirmation emails.
- Mentor booking notification emails.
- SMTP delivery using Nodemailer.
- Automatic Brevo HTTP API fallback when SMTP ports are blocked in production.

### ☁️ Additional Integrations
- Cloudinary for media uploads.
- Zoom API for meeting integration.
- Multer for file handling.

---

## 🏗️ System Architecture

MentorHub follows a client-server architecture with separate frontend and backend applications.

### Frontend — React
- React-based user interface.
- React Router with HashRouter.
- Axios for API communication.
- Zustand for state management.
- React Hook Form for form handling.
- Ant Design and Tailwind CSS for UI components.
- Role-aware navigation and dashboard rendering.

### Backend — Node.js and Express
- RESTful API architecture.
- Express.js route and controller structure.
- MongoDB with Mongoose.
- JWT access and refresh token handling.
- RBAC middleware for protected resources.
- Joi for request validation.
- Razorpay payment integration.
- Nodemailer SMTP and Brevo HTTP API fallback.
- Transaction aggregation and CSV export services.

### Payment and Booking Workflow

```text
Student
   |
   v
Select Mentor / Service
   |
   v
Initiate Booking
   |
   v
Razorpay Payment
   |
   v
Payment Confirmation
   |
   v
Create Transaction Record
   |
   v
Send Email Notifications
   |
   v
Booking Confirmation
```

### Admin Analytics Workflow

```text
Admin Login
    |
    v
Role Verification (RBAC)
    |
    v
Admin Dashboard
    |
    v
Transaction Summary API
    |
    v
MongoDB Aggregation
    |
    v
Financial Analytics
    |
    v
CSV Report Export
```

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | UI development |
| React Router | Routing and HashRouter |
| Ant Design | UI components |
| Tailwind CSS | Styling |
| Axios | HTTP requests |
| Zustand | State management |
| React Hook Form | Form management |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| Joi | Request validation |
| Razorpay | Payment gateway |
| Nodemailer | Email notifications |
| Brevo API | Email fallback |
| Multer | File uploads |
| Cloudinary | Cloud media storage |
| Zoom API | Meeting integration |

### Development and Deployment

- Git and GitHub
- npm
- Render
- MongoDB Atlas
- REST APIs

---

## 📁 Project Structure

```text
MentorHub-platform/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   │   └── v1/
│   │       └── transaction.route.js
│   │
│   ├── scripts/
│   │   ├── seedAdmin.js
│   │   └── setUserRole.js
│   │
│   ├── services/
│   │   └── email.service.js
│   │
│   ├── template/
│   │   ├── confirmation.ejs
│   │   ├── confirmation_mentor.ejs
│   │   └── otp.ejs
│   │
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── page/
│   │   │   └── dashboard/
│   │   │       └── admin.jsx
│   │   ├── routes/
│   │   ├── store/
│   │   └── App.js
│   │
│   └── package.json
│
├── LICENSE
└── README.md
```

---

## ⚙️ Getting Started

Follow these steps to run MentorHub locally.

### Prerequisites

Make sure you have installed:

- Node.js >= 16
- npm
- MongoDB or MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/CodeLeoX16/MentorHub-platform.git

cd MentorHub-platform
```

### 2. Backend Setup

```bash
cd backend

npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Configure the required environment variables inside `backend/.env`.

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
```

Configure the frontend environment variables in your local environment file if required.

Example:

```env
REACT_APP_BASE_URL=http://localhost:5000
REACT_APP_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Start the frontend:

```bash
npm start
```

### 4. Open the Application

```text
Frontend: http://localhost:3000
Backend:  http://localhost:5000
```

**Note:** Replace the local ports with the values configured in your application.

---

## 🔑 Environment Variables

Never commit actual `.env` files or expose API secrets in your repository.

### Backend Environment Variables

Create `backend/.env`:

```env
PORT=5000

# Database
DB_URL=your_mongodb_connection_string

# Email - SMTP
SMTP_HOST=your_smtp_host
SMTP_PORT=your_smtp_port
SMTP_USERNAME=your_smtp_username
SMTP_PASSWORD=your_smtp_password
EMAIL_FROM=your_sender_email

# Brevo HTTP API Fallback
BREVO_API_KEY=your_brevo_api_key
BREVO_SENDER_EMAIL=your_verified_sender_email
BREVO_SENDER_NAME=MentorHub

# Razorpay
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# JWT Authentication
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
JWT_VERIFICATION_SECRET=your_verification_secret

JWT_ACCESS_EXPIRATION_MINUTES=your_access_expiration
JWT_REFRESH_EXPIRATION_DAYS=your_refresh_expiration

# Optional: Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Optional: Zoom
ZOOM_CLIENT_ID=your_zoom_client_id
ZOOM_CLIENT_SECRET=your_zoom_client_secret
```

### Frontend Environment Variables

Create `frontend/.env` if required:

```env
REACT_APP_BASE_URL=http://localhost:5000
REACT_APP_RAZORPAY_KEY_ID=your_razorpay_key_id
```

For production, configure the frontend base URL and Razorpay public key in your hosting provider's environment settings.

---

## 🔌 API Overview

The following are selected API endpoints.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/v1/auth/signup` | Register a new user |
| POST | `/v1/auth/signin` | Authenticate a user |
| POST | `/v1/auth/refresh-token` | Rotate refresh token |

### Transaction and Reporting APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/v1/transaction/summary` | Retrieve transaction analytics |
| GET | `/v1/transaction/export` | Export financial reports as CSV |

**Authorization:** Transaction reporting endpoints are role-protected. CSV export is admin-only.

### Booking APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/v1/booking/initiate` | Initiate booking and payment |
| POST | `/v1/booking/confirm` | Confirm payment and create transaction |

**Note:** API paths are relative to the configured backend base URL. Authentication, authorization, and request validation apply according to the respective endpoint.

---

## 👑 Admin Scripts

MentorHub includes scripts for administrative account management.

### 1. Seed an Admin Account

```bash
cd backend

npm run seed-admin
```

### 2. Promote an Existing User to Admin

```bash
cd backend

node scripts/setUserRole.js <email> admin
```

Example:

```bash
node scripts/setUserRole.js your-email@example.com admin
```

**Security Note:** Only authorized administrators should be able to execute role-management operations.

---

## 📌 Notable Files

| File | Description |
|---|---|
| `backend/.env.example` | Environment variable template |
| `backend/services/email.service.js` | SMTP and Brevo email fallback service |
| `backend/scripts/seedAdmin.js` | Admin account seeding |
| `backend/scripts/setUserRole.js` | User role management |
| `backend/routes/v1/transaction.route.js` | Transaction reporting endpoints |
| `frontend/src/page/dashboard/admin.jsx` | Admin dashboard interface |

---

## 🔒 Security Considerations

Before deploying the application publicly, consider the following security practices:

- Never commit `.env` files or expose API secrets.
- Rotate credentials immediately if they have been exposed.
- Use environment variables provided by your hosting platform.
- Implement strict CORS origin allowlisting.
- Use Helmet for HTTP security headers.
- Apply rate limiting using `express-rate-limit`.
- Validate incoming requests using Joi.
- Protect sensitive routes using authentication and RBAC middleware.
- Keep access and refresh token secrets secure.
- Verify payment confirmations on the backend.
- Restrict administrative operations to authorized users.
- Use secure session and token-handling practices.

If secrets were previously committed, rotate them and remove them from Git history using tools such as BFG Repo-Cleaner or `git filter-repo`.

---

## 🧪 Testing and CI

Planned engineering improvements:

- Unit tests for services and controllers.
- Integration tests for authentication and booking workflows.
- Payment workflow testing.
- API validation and authorization tests.
- GitHub Actions for automated linting and testing.
- Continuous integration for pull requests.

---

## 🐛 Troubleshooting

| Issue | Possible Solution |
|---|---|
| Backend is sleeping | Open the Backend API URL to wake the Render service |
| Login or OTP fails | Verify backend availability and email environment variables |
| Emails are not sent | Check SMTP credentials and Brevo API fallback configuration |
| Referral links return 404 | Use HashRouter-compatible `/#/` URLs |
| Payment fails | Verify Razorpay keys and backend payment configuration |
| Admin dashboard is not visible | Verify the authenticated user's role and refresh the session |
| First request takes too long | Wait for the Render free-tier backend to start |

### Important Production URLs

- **Frontend:** https://mentorhub-platform-frontend2.onrender.com
- **Backend:** https://mentorhub-platformbackend.onrender.com

---

## 🗺️ Future Improvements

- [ ] OpenAPI / Swagger API documentation.
- [ ] Unit and integration testing.
- [ ] GitHub Actions CI/CD pipeline.
- [ ] Audit logs and soft-delete functionality.
- [ ] Bulk CSV import.
- [ ] Improved mentor scheduling experience.
- [ ] Enhanced Zoom meeting integration.
- [ ] Additional analytics and reporting capabilities.

---

## 🤝 Contributing

Contributions, suggestions, and feedback are welcome!

If you would like to improve MentorHub:

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the [MIT License](./LICENSE).

---

## 👨‍💻 Developer

**Somnath Bhunia**

B.Tech — Computer Science and Engineering (Data Science)

- GitHub: [@CodeLeoX16](https://github.com/CodeLeoX16)
- Portfolio: [Visit Portfolio](https://codeleox16somnath.netlify.app)
- Project: [MentorHub](https://github.com/CodeLeoX16/MentorHub-platform)

---

<p align="center">
  <b>Built with ❤️ to make mentorship more accessible.</b>
  <br />
  <i>Learn • Connect • Grow</i>
</p>
