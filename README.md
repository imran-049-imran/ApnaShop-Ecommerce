<div align="center">


#  ApnaShop — Full Stack E-Commerce Platform

[![Java](https://img.shields.io/badge/Java_17-%23ED8B00.svg?style=for-the-badge&logo=openjdk&logoColor=white)](https://www.java.com/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot_3-%236DB33F.svg?style=for-the-badge&logo=spring&logoColor=white)](https://spring.io/projects/spring-boot)
[![Spring Security](https://img.shields.io/badge/Spring_Security-6DB33F?style=for-the-badge&logo=springsecurity&logoColor=white)](https://spring.io/projects/spring-security)
[![React](https://img.shields.io/badge/React-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)](https://reactjs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens)](https://jwt.io/)
[![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)](https://swagger.io/)
[![MIT License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

**A production-ready, full-stack e-commerce application featuring JWT authentication, role-based access control (USER/ADMIN), complete product & order management, and a clean layered backend architecture.**

[🎥 Live Demo](https://www.youtube.com/watch?v=TIWXkLmngxw) · [📂 Backend Repo](https://github.com/imran-049-imran/ApnaShop) · [📂 Frontend Repo](#) · [🐛 Report Bug](#)

</div>

---

## 📌 Project Overview

**ApnaShop** is a comprehensive, industry-standard e-commerce platform demonstrating end-to-end full-stack engineering. It features a **React.js** SPA frontend, a **Spring Boot 3** REST API backend secured with **JWT + Spring Security**, and a normalized **MySQL** relational database — built following the **Controller → Service → Repository** layered architecture with the **DTO pattern** for clean data separation.

> 🎥 **Watch the full demo:** [https://www.youtube.com/watch?v=TIWXkLmngxw](https://www.youtube.com/watch?v=TIWXkLmngxw)

---

## ✨ Key Features

### 👤 User Module
| Feature | Description |
|---|---|
| 🔐 Authentication | Secure JWT-based registration & login with token refresh |
| 🛍️ Product Browsing | Browse and filter products by category |
| 🛒 Cart Management | Add, update quantity, and remove items in real-time |
| 📦 Order Placement | Full checkout flow with order confirmation |
| 📋 Order History | View all past orders with status tracking |

### 🛠️ Admin Module
| Feature | Description |
|---|---|
| 📦 Product Management | Add, update, and delete products with categories |
| 🗂️ Category Management | Create and manage product categories |
| 📊 Order Dashboard | View and manage all orders across users |
| 🔄 Order Status Control | Update order status end-to-end |
| 🔒 Role-Based Access | Secure ADMIN endpoints with Spring Security RBAC |

---

## 🏗️ System Architecture

```
┌──────────────────────┐       REST API (JSON)        ┌─────────────────────────┐
│                      │ ◄───────────────────────────► │                         │
│   React.js SPA       │    Authorization: Bearer JWT  │   Spring Boot 3 API     │
│   (Frontend)         │                               │   (Backend)             │
│                      │                               │                         │
│  ├── AuthContext      │                               │  ├── AuthController     │
│  ├── ProductService  │                               │  ├── ProductController  │
│  ├── OrderService    │                               │  ├── OrderController    │
│  └── ProtectedRoute  │                               │  └── CartController     │
└──────────────────────┘                               └────────────┬────────────┘
                                                                    │ Spring Data JPA
                                                                    │ Hibernate ORM
                                                                    ▼
                                                       ┌─────────────────────────┐
                                                       │      MySQL Database      │
                                                       │                         │
                                                       │  users │ roles          │
                                                       │  products │ categories  │
                                                       │  cart │ orders          │
                                                       └─────────────────────────┘
```

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| Java 17 + Spring Boot 3 | Core application framework |
| Spring Web (MVC) | REST API layer & request routing |
| Spring Security + JWT | Authentication & role-based authorization |
| Spring Data JPA + Hibernate | ORM & database interaction |
| MySQL | Relational database (normalized schema) |
| Lombok | Boilerplate reduction |
| Bean Validation | Input validation & error handling |
| Swagger / OpenAPI | Auto-generated API documentation |
| Maven | Build & dependency management |

### Frontend
| Technology | Purpose |
|---|---|
| React.js | Component-based SPA framework |
| React Router | Client-side navigation & protected routes |
| Axios | HTTP client with interceptors for JWT headers |
| Context API | Global auth state management |
| HTML5 / CSS3 / JavaScript | UI structure, styling, and logic |

---

## 📁 Project Structure

<details>
<summary><b>📂 Backend — Spring Boot</b></summary>

```
E-Commerce/
├── src/main/java/com/apnashop/ecommerce/
│   ├── EcommerceApplication.java
│   │
│   ├── config/
│   │   ├── SecurityConfig.java       # Spring Security & CORS config
│   │   ├── JwtConfig.java            # JWT token configuration
│   │   └── SwaggerConfig.java        # OpenAPI documentation config
│   │
│   ├── controller/
│   │   ├── AuthController.java       # POST /api/auth/register, /login
│   │   ├── UserController.java       # GET /api/users/...
│   │   ├── ProductController.java    # CRUD /api/products/...
│   │   ├── OrderController.java      # POST/GET /api/orders/...
│   │   └── CartController.java       # POST/GET /api/cart/...
│   │
│   ├── dto/
│   │   ├── request/
│   │   │   ├── LoginRequest.java
│   │   │   ├── RegisterRequest.java
│   │   │   └── ProductRequest.java
│   │   └── response/
│   │       ├── JwtResponse.java
│   │       ├── ProductResponse.java
│   │       └── OrderResponse.java
│   │
│   ├── entity/
│   │   ├── User.java / Role.java
│   │   ├── Product.java / Category.java
│   │   ├── Cart.java / Order.java
│   │
│   ├── repository/                   # Spring Data JPA interfaces
│   ├── service/                      # Service interfaces
│   ├── serviceImpl/                  # Business logic implementations
│   │
│   ├── exception/
│   │   ├── GlobalExceptionHandler.java   # @ControllerAdvice
│   │   ├── ResourceNotFoundException.java
│   │   └── UnauthorizedException.java
│   │
│   └── util/
│       ├── JwtUtil.java              # Token generation & validation
│       └── ApiResponse.java          # Standardized API wrapper
│
├── src/main/resources/
│   ├── application.properties
│   ├── application-dev.properties
│   ├── application-prod.properties
│   └── data.sql
└── pom.xml
```
</details>

<details>
<summary><b>📂 Frontend — React.js</b></summary>

```
Frontend/
├── public/
│   ├── index.html
│   └── favicon.ico
│
└── src/
    ├── api/
    │   ├── axiosConfig.js            # Axios instance with JWT interceptors
    │   └── authApi.js
    │
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── ProductCard.jsx
    │   └── ProtectedRoute.jsx        # Role-based route guard
    │
    ├── pages/
    │   ├── Home.jsx / Login.jsx / Register.jsx
    │   ├── Cart.jsx / Orders.jsx
    │   └── AdminDashboard.jsx
    │
    ├── context/
    │   └── AuthContext.jsx           # Global auth state & JWT storage
    │
    ├── services/
    │   ├── authService.js
    │   ├── productService.js
    │   └── orderService.js
    │
    ├── utils/
    │   └── authHelper.js
    ├── App.js
    ├── index.js
    └── routes.js
```
</details>

---

## 📡 API Endpoints

### 🔐 Auth
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | ❌ Public | Register new user |
| `POST` | `/api/auth/login` | ❌ Public | Login & receive JWT token |

### 🛍️ Products
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/products/all` | ❌ Public | Get all products |
| `GET` | `/api/products/{id}` | ❌ Public | Get product by ID |
| `POST` | `/api/products/add` | ✅ ADMIN | Add new product |
| `PUT` | `/api/products/update/{id}` | ✅ ADMIN | Update product |
| `DELETE` | `/api/products/delete/{id}` | ✅ ADMIN | Delete product |

### 🛒 Cart
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/cart/` | ✅ USER | Get user's cart |
| `POST` | `/api/cart/add` | ✅ USER | Add item to cart |
| `PUT` | `/api/cart/update/{id}` | ✅ USER | Update cart item quantity |
| `DELETE` | `/api/cart/remove/{id}` | ✅ USER | Remove item from cart |

### 📦 Orders
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/orders/place` | ✅ USER | Place a new order |
| `GET` | `/api/orders/user/{id}` | ✅ USER | Get user's order history |
| `GET` | `/api/orders/all` | ✅ ADMIN | Get all orders |
| `PUT` | `/api/orders/update/{id}` | ✅ ADMIN | Update order status |

> 📘 Full API documentation available via **Swagger UI** at `http://localhost:8080/swagger-ui.html`

---

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8+
- Maven 3.8+

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/imran-049-imran/ApnaShop.git
cd ApnaShop
```

### 2️⃣ Backend Setup (Spring Boot)

```bash
cd E-Commerce
```

Configure your database in `src/main/resources/application.properties`:

```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/apnashop_db
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# JWT
jwt.secret=your_jwt_secret_key_here
jwt.expiration=86400000

# Swagger
springdoc.api-docs.path=/api-docs
springdoc.swagger-ui.path=/swagger-ui.html
```

Run the backend:

```bash
mvn spring-boot:run
```
> ✅ Backend runs on: `http://localhost:8080`  
> 📘 Swagger UI: `http://localhost:8080/swagger-ui.html`

### 3️⃣ Frontend Setup (React)

```bash
cd Frontend
npm install
npm start
```
> ✅ Frontend runs on: `http://localhost:3000`

---

## 🔮 Roadmap & Future Enhancements

- [ ] 💳 Payment gateway integration (Razorpay / Stripe)
- [ ] 🔍 Product search, filtering & sorting
- [ ] ⭐ Product ratings & reviews system
- [ ] 🐳 Docker + Docker Compose for containerized deployment
- [ ] ☁️ AWS deployment (EC2 + RDS + S3 for images)
- [ ] 🔔 Email notifications on order placement
- [ ] 📱 Mobile-responsive UI improvements

---

## 📄 License

This project is open-source and available under the **[MIT License](LICENSE)**.

---

<div align="center">

**Developed with ❤️ by [Imran Attar](https://github.com/imran-049-imran)**

[![Portfolio](https://img.shields.io/badge/🌐_Portfolio-000000?style=for-the-badge)](https://portfolio-six-swart-3no4uryqxb.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/Connect_on_LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/imran-attar-703637373)

*ApnaShop — Shop Smart, Shop ApnaShop 🛒*

</div>
