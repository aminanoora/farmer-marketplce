# Farmer Marketplace - Project Report

## Project Title
Farmer Marketplace – A Web Platform Connecting Farmers and Consumers

## Project Overview

Farmer Marketplace is a full-stack web application developed to connect farmers directly with consumers. The platform removes intermediaries and enables farmers to sell their products directly while allowing consumers to purchase fresh agricultural products at reasonable prices.

The application provides different user roles including Consumer, Farmer, and Admin, each having their own dashboard and functionalities.

---

# Objectives

- Connect farmers directly with consumers.
- Enable online buying and selling of agricultural products.
- Increase farmers' income by eliminating middlemen.
- Provide a secure authentication system.
- Maintain separate dashboards for different user roles.

---

# Technologies Used

## Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Context API

## Backend

- Node.js
- Express.js
- JWT Authentication
- bcrypt Password Hashing

## Database

- PostgreSQL
- Firebase (optional cloud integration)

## Development Tools

- VS Code
- Git
- GitHub
- Postman
- npm

---

# Project Architecture

Frontend

React Components
↓

React Router

↓

Context API

↓

API Services

↓

Express Backend

↓

PostgreSQL Database

---

# Features

## Consumer

- User Registration
- User Login
- View Products
- Search Products
- Product Details
- Add to Cart
- Wishlist
- Checkout
- Order History
- Profile Management

---

## Farmer

- Farmer Registration
- Dashboard
- Add Products
- Edit Products
- Delete Products
- View Orders
- Analytics
- Profile Management

---

## Admin

- Admin Login
- Dashboard
- User Management
- Farmer Management
- Product Management
- Platform Monitoring

---

# Authentication

Implemented using

- JWT Tokens
- bcrypt Password Hashing
- Protected Routes
- Role-Based Access Control

Roles

- Consumer
- Farmer
- Admin

---

# Database

Main Users Table

| Column | Type |
|----------|----------|
| id | SERIAL |
| full_name | VARCHAR(100) |
| email | VARCHAR(100) |
| password | VARCHAR(255) |
| role | VARCHAR(20) |
| created_at | TIMESTAMP |

Future Tables

- Products
- Orders
- Cart
- Wishlist
- Categories
- Payments

---

# Security

- Password Hashing
- JWT Authentication
- Helmet Security Headers
- CORS Protection
- Input Validation
- SQL Injection Prevention
- Environment Variables

---

# Performance Improvements

- React Lazy Loading
- Code Splitting
- Context API
- Memoization
- Optimized Components
- Responsive Design

---

# Folder Structure
