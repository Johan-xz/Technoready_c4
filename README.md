¡Claro que sí! Agregar la estructura del proyecto al `README.md` es una excelente práctica. Ayuda a cualquier persona que vea el código a entender rápidamente dónde encontrar cada cosa.

He insertado la sección "Project Structure" justo después de "Tech Stack".

---

Aquí está el `README.md` completo con la nueva sección:

# Tattler - Restaurant Directory REST API

This project is a robust backend REST API for **Tattler**, a modern restaurant directory application. It is designed to provide personalized user experiences by serving dynamic, up-to-date data.

The API is built with a focus on scalability and performance, leveraging a non-relational database to handle complex data structures and advanced queries, such as geospatial searches.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Author](#author)

## Features

-   **Create and List Restaurants:** Core functionality to manage the restaurant directory.
-   **Advanced Filtering:** Filter restaurants by various fields like city or cuisine type.
-   **Geospatial Search:** Find restaurants within a specific radius from a given longitude and latitude (e.g., "near me" functionality).
-   **Complex Aggregations:** Get curated lists, such as the top-rated restaurants for a specific cuisine, using MongoDB's Aggregation Pipeline.
-   **Secure Environment:** Manages sensitive information like database credentials using environment variables.

## Tech Stack

-   **Backend:** Node.js, Express.js
-   **Database:** MongoDB (with Mongoose ODM)
-   **Environment Management:** Dotenv
-   **Development Tools:** Nodemon
-   **API Testing:** Postman
-   **Version Control:** Git, GitHub

## Project Structure

The project follows a modular architecture based on the principle of **separation of concerns** to ensure the code is maintainable and scalable.

```
tattler-api/
├── .env                  # Environment variables (DB_URI, PORT)
├── .gitignore            # Files ignored by Git
├── package.json          # Project dependencies and scripts
├── server.js             # Application entry point and server setup
└── src/
    ├── config/
    │   └── database.js   # MongoDB connection logic
    ├── controllers/
    │   └── restaurantController.js # Business logic for each route
    ├── models/
    │   └── restaurantModel.js    # Mongoose data schema and model
    └── routes/
        └── restaurantRoutes.js   # API endpoint definitions
```

## Prerequisites

Before you begin, ensure you have the following installed on your local machine:
-   [Node.js](https://nodejs.org/en/) (v18.x or later)
-   [npm](https://www.npmjs.com/) (comes with Node.js)
-   [Git](https://git-scm.com/)
-   A **MongoDB Atlas connection string (URI)**. You can get a free one from the [MongoDB Atlas website](https://www.mongodb.com/cloud/atlas/register).

## Getting Started

Follow these steps to get the project up and running on your local machine.

**1. Clone the repository**
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

**2. Install dependencies**
```bash
npm install
```

**3. Create the environment file**
Create a file named `.env` in the root of the project and add the following variables. Replace the placeholder with your actual MongoDB Atlas connection string.

```env
# .env.example
PORT=5000
MONGO_URI=mongodb+srv://your_user:your_password@your_cluster.mongodb.net/your_database?retryWrites=true&w=majority
```

**4. Run the application**
Start the server in development mode. Nodemon will automatically restart the server whenever you save a file.

```bash
npm run dev
```
You should see the following messages in your terminal, confirming that the server is running and connected to the database:
```
MongoDB Connected: <your_cluster_host>
Tattler server running on port 5000
```

## API Endpoints

All endpoints are available under the base URL: `http://localhost:5000/api/restaurants`

#### 1. Create a Restaurant
-   **Method:** `POST`
-   **URL:** `/`
-   **Body (raw/json):**
    ```json
    {
      "name": "Steakhouse Grill",
      "openingDays": "Thursday to Sunday",
      "schedule": "19:00-23:00",
      "cellphone": "-6553",
      "priceRank": "$$$",
      "address": {
        "street": "505 Grill Avenue",
        "city": "Chicago",
        "postalCode": "IL 60601"
      },
      "location": {
        "type": "Point",
        "coordinates": [-87.6553, 41.9484]
      },
      "cookingType": "American",
      "qualification": "4.4/5 (Google Maps)"
    }
    ```

#### 2. Get All Restaurants (with Filters)
-   **Method:** `GET`
-   **URL:** `/`
-   **Query Parameters (Optional):**
    -   `city`: Filter by city name (e.g., `?city=Chicago`)
    -   `cookingType`: Filter by cuisine (e.g., `?cookingType=American`)

#### 3. Get Restaurants Near Me (Geospatial Search)
-   **Method:** `GET`
-   **URL:** `/nearme`
-   **Query Parameters (Required):**
    -   `lng`: Longitude (e.g., `-87.65`)
    -   `lat`: Latitude (e.g., `41.94`)
    -   `distance`: Radius in kilometers (e.g., `5`)
-   **Example URL:** `/nearme?lng=-87.65&lat=41.94&distance=5`

#### 4. Get Top-Rated Restaurants (Aggregation)
-   **Method:** `GET`
-   **URL:** `/top-rated`
-   **Query Parameters (Required):**
    -   `cookingType`: Filter by cuisine to find the top-rated ones.
-   **Example URL:** `/top-rated?cookingType=American`

## Author

Crafted with ❤️ by **Johan Alejandro Gloria González**