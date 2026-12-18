# MiniStore – Mini Product Listing

A simple product management application built as part of the Delta InfoSoft internship assignment. It allows users to view products, add new products, and filter products using search, category, and price.

## Features

- Display products from a PostgreSQL database.
- Add new products without refreshing the page.
- Search products by name or category.
- Filter products by category.
- Filter products using minimum and maximum prices.
- Reset all filters.
- API validation for product creation.
- Loading skeleton and error handling.
- Responsive interface for mobile and desktop.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** JavaScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Validation:** Zod
- **State Management:** Zustand

## Prerequisites

- Node.js
- npm
- PostgreSQL

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ministore
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a reference.

Add your PostgreSQL connection string.

Never commit your actual `.env` file.

### 4. Set up the database

Create a PostgreSQL database named `ministore`.

Run the Prisma migrations using the migration setup included in the project.

### 5. Seed sample products

Run the SQL script:

```bash
psql -U postgres -d ministore -h localhost -f database/seed.sql
```

The script provides sample product records for testing.

### 6. Start the development server

```bash
npm run dev
```

Open http://localhost:3000.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve all products |
| POST | `/api/products` | Create a new product |

The POST endpoint validates product data and returns appropriate HTTP status codes for successful and invalid requests.

## Database

PostgreSQL is used as the database, with Prisma handling database operations.

The products table contains:

- `id`
- `name`
- `category`
- `price`
- `created_at`

## State Management

Zustand manages the product list and filter state, including search text, selected category, and price range.

When a product is successfully created, the Zustand store updates immediately so the new product appears without a full page reload.

## Future Improvements

With more time, I would add product editing and deletion functionality. I would also improve form validation and user feedback, add automated API tests, and introduce pagination for larger product lists.

## Current Limitations

- Product editing and deletion are not implemented.
- Authentication is not included.
- Automated tests are not included.
