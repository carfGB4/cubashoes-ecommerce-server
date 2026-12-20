CubaShoes API is the backend service for the CubaShoes ecommerce platform. It exposes a REST API for managing the public product catalog, customer orders, administrative inventory, authentication, and application metadata.

The service is developed with Node.js, Express, and TypeScript, with PostgreSQL as the persistence layer and pg for database access. Clerk authentication and role metadata are used to identify customers and restrict administrative operations. Multer handles product image uploads, while CORS, environment configuration, input validation, request parsing, centralized error handling, and repository-level database access keep the application organized and predictable.

The API provides dedicated routes for products, customer orders, administrative products and orders, health checks, and catalog metadata. Development uses tsx with automatic restarts, and production builds compile the complete TypeScript source into JavaScript inside the dist directory.

