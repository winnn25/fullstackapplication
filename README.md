# Neurogine – Full-Stack Product Inventory Management System

## 📌 Project Overview
Neurogine is a full-stack web application designed to manage and showcase a company’s digital product offerings in a structured and user-friendly manner. The system demonstrates practical full-stack development using a modern React frontend, a secure Java Spring Boot backend, and a relational MySQL database.

This project highlights real-world implementation of authentication, CRUD operations, RESTful APIs, and frontend–backend separation.

---

## 🛠 Tech Stack
**Frontend**
- React
- JavaScript (ES6+)
- HTML5 & CSS3

**Backend**
- Java Spring Boot
- RESTful API architecture

**Database**
- MySQL (XAMPP)
- Relational schema (Categories ↔ Products)

---

## 🏗 System Architecture
- Frontend and backend are fully separated
- Frontend communicates with backend via REST APIs
- Backend handles authentication, business logic, and database access
- MySQL stores users, categories, and product data

---

## 🔐 Backend Features (Spring Boot)
- User authentication (Register & Login)
- Secure session handling
- CRUD operations for:
  - Categories
  - Products
- Relational database design:
  - Products linked to Categories
- Product price and stock management
- Clean REST endpoints for data operations
- Scalable and maintainable code structure

---

## 🎨 Frontend Features (React)
- Modern dashboard with Neurogine branding and company overview
- Navigation bar:
  - Dashboard
  - Categories
  - Products
  - About
  - Logout
- Categories page:
  - Displays all categories with images and descriptions
- Products page:
  - Grid-based product display
  - Search functionality
  - Add product with required fields
  - Edit and 🗑 delete product options
- Real-time UI updates synced with backend
- Responsive and clean UI for usability

---

## ⭐ Key Highlights
- Full frontend–backend separation
- Real-time data synchronization with database
- Business-oriented design based on real product inventory use cases
- Clean, structured, and scalable codebase
- Demonstrates practical full-stack development skills

---

## 🗃 Database Setup
The database is named **`neurogine_db`** and contains the following tables:
- `users`
- `category`
- `product`

A SQL dump file is provided to recreate the database schema.
> ⚠️ Note: Database credentials are stored in environment variables and are not committed to the repository.

