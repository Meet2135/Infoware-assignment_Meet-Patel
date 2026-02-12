# Order Management System (OMS) API

A modular, scalable backend API for a B2B order management platform. Built with Node.js, TypeScript, PostgreSQL, and Prisma.

## Features
- **User Roles**: Buyer, Supplier, Admin (RBAC).
- **Product Management**: Suppliers create products with Base UOM (KG, LITRE).
- **Order Processing**: Buyers place orders with **Dynamic UOM Conversion** (e.g., Buy 500 GM of a KG product).
- **Stock Management**: Transactional inventory deduction.
- **Order Lifecycle**: Status transitions (Pending -> Approved -> Fulfilled) with Admin controls.
- **Analytics**: Admin dashboard for sales and order stats.
- **Logging**: Winston logger for order activities.
- **Frontend**: React + Vite dashboard for all roles.

## Tech Stack
- **Runtime**: Node.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Framework**: Express.js
- **Docs**: Swagger UI

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- Docker & Docker Compose

### Installation
1.  **Clone the repository** (if applicable) or navigate to root.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Configure Environment**:
    - The `.env` file is pre-configured for local Docker usage.
    - `DATABASE_URL=postgresql://postgres:postgres@localhost:5432/oms_db?schema=public`

### Database Setup
1.  **Start PostgreSQL**:
    ```bash
    docker-compose up -d
    ```
2.  **Run Migrations**:
    ```bash
    npx prisma migrate dev --name init
    ```
    *Note: If you encounter issues, run `npx prisma db push`.*

### Running the App
- **Backend (API)**:
    ```bash
    npm run dev
    ```
    *Runs on http://localhost:3000*

- **Frontend (React)**:
    Open a new terminal:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    *Runs on http://localhost:5173*

- **Tests**:
    ```bash
    npm test
    ```

## API Documentation
Once the server is running, access the **Swagger UI** at:
> `http://localhost:3000/api-docs`

## Architecture Overview
- **`src/controllers`**: Business logic.
- **`src/routes`**: API route definitions.
- **`src/models`**: Database schema (Prisma).
- **`src/utils`**: Helpers (Logger, UOM Converter).
- **`tests/`**: Unit tests for critical logic.
- **`frontend/`**: React + Vite application.
