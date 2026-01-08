# Job Portal Application

This is a full-stack Job Portal application built with React (Vite) and Node.js (Express).

## Projects Structure

The project is divided into two main parts:

- **frontend**: React application using Vite.
- **backend**: Node.js Express application communicating with a MySQL database.

## Tech Stack

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **Routing**: React Router DOM

### Backend
- **Framework**: Express.js
- **Database Driver**: MySQL2
- **File Uploads**: Multer
- **CORS**: Enabled via `cors` middleware

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- MySQL Database

### Installation

1. **Clone the repository** (if applicable)

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

   *Note: Ensure your MySQL database is running and configured.*

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```

## Running the Application

To run the application locally, you need to start both the backend and frontend servers.

### Start Backend
In the `backend` directory:
```bash
npm run dev
```
(Runs with `nodemon` for auto-reloading)

or

```bash
npm start
```

### Start Frontend
In the `frontend` directory:
```bash
npm run dev
```
The frontend will typically run on `http://localhost:5173`.

## Features
- Job Listings (implied)
- User Authentication (implied)
- File Uploads (Resume/CV) - supported by `multer` in backend
