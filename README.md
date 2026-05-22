# E-Commerce Backend API (Freelance Delivery)

> A robust and scalable RESTful API built as a freelance project,
> designed to handle full e-commerce operations including
> authentication, product management, cart handling, and secure online
> payments.

This project was developed with a focus on clean architecture,
performance, and real-world usability, and includes additional custom
enhancements beyond the original requirements.

---

## 🚀 Live API Documentation

Explore all endpoints interactively:

👉 https://documenter.getpostman.com/view/44453212/2sBXqDsiVB

---

## 🧠 Project Overview

This backend system provides:

- Secure user authentication & authorization (JWT)
- Full CRUD operations for all resources
- Advanced product filtering, searching & pagination
- Shopping cart & wishlist system
- Order management & checkout flow
- Stripe payment integration (Checkout + Webhooks)
- Image upload & processing (Multer + Sharp)
- Clean and modular architecture

---

## ⚙️ Tech Stack

Technology Usage

---

Node.js Runtime environment
Express 5 Backend framework
MongoDB Database
Mongoose ODM
JWT Authentication
Stripe Payment processing
Multer + Sharp File uploads & optimization
Express Validator Validation

---

## 📂 Project Structure

    Back-end/
    ├── config/
    ├── controllers/
    ├── middlewares/
    ├── models/
    ├── routes/
    ├── uploads/
    ├── utils/
    ├── config.env
    ├── server.js

---

## 🛠️ Features Implemented

### 🔐 Authentication System

- Signup / Login
- Password reset via email
- Protected routes with JWT
- Role-based authorization

---

### 🛍️ E-Commerce Core

- Categories & Subcategories
- Brands
- Products
- Reviews system

---

### 🛒 User Features

- Cart management
- Wishlist
- Addresses

---

### 💳 Payments

- Stripe Checkout Sessions
- Stripe Webhooks for order confirmation

---

### 📊 Advanced Query System

Custom ApiFeatures utility supports:

- Pagination
- Sorting
- Field selection
- Search (keyword)
- Filtering (gte, lte)

---

## 📌 Custom Enhancements (Beyond Requirements)

✔️ Clean code architecture (separation of concerns)\
✔️ Centralized error handling system\
✔️ Reusable utilities (ApiFeatures, ApiError, etc.)\
✔️ Image optimization using Sharp\
✔️ Secure environment configuration\
✔️ Scalable folder structure ready for production

---

## ▶️ Getting Started

```bash
npm install
npm run start:dev
```

---

## 🌍 Base URL

    http://localhost:8000/api/v1

---

## 🔑 Environment Variables

    PORT=8000
    DB_URI=your_database_url

    JWT_SECRET_KEY=your_secret
    JWT_EXPIRE_TIME=7d

    EMAIL_USER=your_email
    EMAIL_PASSWORD=your_password

    STRIPE_SECRET_KEY=your_key
    STRIPE_WEBHOOK_SECRET=your_webhook_secret

---

## 📦 API Modules

- Auth
- Users
- Products
- Cart
- Orders

---
