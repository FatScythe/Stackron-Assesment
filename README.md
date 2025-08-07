# E-Commerce Backend API

A simplified backend service for managing products and a shopping cart, built with NestJS and SQLite.

## 🛠 Tech Stack

- **NestJS** (Node.js Framework)
- **TypeORM** (SQLite)
- **SQLite** (In-memory or file-based)
- **TypeScript**
- **Jest** (for testing)

🧱 API Endpoints

> 📦 Products

### Method Endpoint Description

### POST /products Create a product

### GET /products List all products

### GET /products/:id Product details

### PATCH /products/:id Update a product

> 🛒 Cart

### Method Endpoint Description

### POST /cart Add to cart

### GET /cart List cart items (by userId)

> ✅ Design Decisions

### Used Object.assign() with productId to avoid extra DB calls in cart.

### Used eager: true in @ManyToOne for quick loading of product in cart.

### Used DTOs and class-validator for payload validation.

⚖️ Trade-offs

### No authentication implemented — userId is passed directly for simplicity.

### Basic error handling — focus is on structure and correctness.

> 📁 Structure
> src/
> ├── products/
> ├── cart/
> |-- typeorm/
> ├── app.module.ts

## 🔧 Setup

```bash
# Install dependencies
npm install

# Seed data to db
npx ts-node src/seed.ts # OR ts-node src/seed.ts


# Start development server
npm run start:dev

# Run test
npm run test
```

### FOR POSTMAN Collection

##### See ./Stackron Assessment.postman_collection.json
