# Music Geek - Music Albums Management Application

A full-stack application for managing music albums, built with **Next.js**, **NestJS**, **GraphQL** and **PostgreSQL**.

## 🚀 Technologies

-   **Backend**: NestJS, GraphQL (Code-First approach), TypeORM
-   **Database**: PostgreSQL (Dockerized)
-   **Frontend**: Next.js (App Router), Apollo Client, Tailwind CSS
-   **Styling**: Premium Glassmorphism Design

## 📋 Prerequisites

-   **Node.js** (v18+)
-   **Docker** (for the database)
-   **npm**

## 🛠️ Setup & Installation

### 1. Start the Database
**Option A: Docker Compose**
```bash
docker-compose up -d
```

**Option B: Manual Docker Run**
```bash
docker run --name music_db -e POSTGRES_PASSWORD=<postgres_password> -e POSTGRES_USER=<postgres_user> -e POSTGRES_DB=music_db -p 5432:5432 -d postgres:alpine
```


### 2. Setup Backend
Navigate to the backend directory, install dependencies, and start the server.
```bash
cd backend
npm install
npm run start
```
*The Backend API will be available at [http://localhost:3000/graphql](http://localhost:3000/graphql).*

### 3. Setup Frontend
Open a new terminal, navigate to the frontend directory, and start the application.
```bash
cd frontend
npm install
npm run start -- -p 3001
```
*The Frontend Dashboard will be available at [http://localhost:3001](http://localhost:3001).*

---

## 🎮 Features

-   **Premium UI**: Dark mode with glassmorphism effects for a modern look.
-   **Add Music**: Create new album records with Name, Singer, and Year.
-   **Search**: Real-time client-side search to filter albums.
-   **Update**: Edit existing album details.
-   **Delete**: Remove albums from the database.


## 📡 API Reference (GraphQL)

The backend exposes a GraphQL API with the following operations:

### Queries
-   `getMusics`: Retrieve all music records.
-   `getMusic(id: Int!)`: Retrieve a specific record by ID.

### Mutations
-   `createMusic(createMusicInput: ...)`: Add a new record.
-   `updateMusic(updateMusicInput: ...)`: Update an existing record.
-   `removeMusic(id: Int!)`: Delete a record.

