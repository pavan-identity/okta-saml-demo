# 🔐 Okta SAML Demo Application

Enterprise Single Sign-On (SSO) demonstration using **SAML 2.0**, **Okta**, **Node.js**, **Express**, and **Passport-SAML**.

This project showcases how enterprise applications authenticate users using the SAML protocol with Okta as the Identity Provider (IdP).

---

## 🌐 Live Demo

**Application URL**

https://okta-saml-demo.onrender.com

---

### Login Page

Login using Okta SAML Authentication.

### Dashboard

Displays authenticated user information retrieved from the SAML assertion.

---

## 🚀 Features

- SAML 2.0 Authentication
- Okta as Identity Provider (IdP)
- Service Provider (SP) Implementation
- Secure Single Sign-On (SSO)
- Passport-SAML Integration
- Express Session Management
- Live User Profile Display
- Logout Functionality
- Responsive UI
- Render Deployment

---

## 🛠️ Technology Stack

- Node.js
- Express.js
- Passport-SAML
- express-session
- HTML5
- CSS3
- JavaScript
- Okta
- Render

---

## 📁 Project Structure

```
okta-saml-demo/
│
├── app.js
├── package.json
├── index.html
├── home.html
└── README.md
```

---

## 🔄 Authentication Flow

```
                 +----------------------+
                 |      User Browser    |
                 +----------+-----------+
                            |
                            |
                            ▼
              SAML Demo Application
          (Node.js + Express + Passport)
                            |
                            |
                            ▼
                   Redirect to Okta
                            |
                            |
                            ▼
               Okta Identity Provider
                            |
         User Authentication + MFA
                            |
                            ▼
                SAML Response (POST)
                            |
                            ▼
              Passport-SAML Validation
                            |
                            ▼
              Express Session Created
                            |
                            ▼
                 User Dashboard
```

---

## 🔐 SAML Authentication Flow

1. User opens the application.
2. User clicks **Login with Okta**.
3. Application redirects the user to Okta.
4. User authenticates using Okta.
5. Okta sends a signed SAML Assertion.
6. Passport-SAML validates the assertion.
7. User session is created.
8. Dashboard displays user information.

---

## 👤 User Information Displayed

- Username
- Email
- First Name
- Last Name
- Authentication Method
- Identity Provider

---

## ⚙️ Okta Configuration

### Sign-On URL

```
https://your-app.onrender.com/login/callback
```

### Audience URI (SP Entity ID)

```
https://your-app.onrender.com
```

### Name ID Format

```
EmailAddress
```

### Application Username

```
Email
```

---

## 📦 Installation

Clone the repository

```bash
git clone https://github.com/pavan-identity/okta-saml-demo.git
```

Navigate to the project

```bash
cd okta-saml-demo
```

Install dependencies

```bash
npm install
```

Run the application

```bash
npm start
```

---

## 🌍 Deployment

The application is deployed using **Render**.

Build Command

```bash
npm install
```

Start Command

```bash
npm start
```

---

## 🎯 Learning Objectives

This project demonstrates:

- SAML 2.0 Authentication
- Service Provider (SP)
- Identity Provider (IdP)
- Single Sign-On (SSO)
- SAML Assertions
- Session Management
- Enterprise Authentication
- Passport-SAML Integration

---

## 📚 Useful Concepts

- SAML 2.0
- Identity Provider (IdP)
- Service Provider (SP)
- Single Sign-On (SSO)
- SAML Assertion
- Metadata Exchange
- Session Management
- Digital Signature Validation

---

## 👨‍💻 Author

**Pavan Kumar**

IAM Consultant

GitHub:
https://github.com/pavan-identity

LinkedIn:
https://www.linkedin.com/in/pavan-iam-consultant/

---

## ⭐ If you found this project useful

Please consider giving this repository a ⭐ on GitHub.

---

© 2026 Pavan Kumar | IAM Portfolio Project
