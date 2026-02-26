# Identity and Access Management (IAM) System

This project is a MERN stack application designed to manage user identities, roles, and permissions as per the provided user stories. It consists of a backend (server) built with Node.js, Express, and MongoDB, and a frontend (client) built with React.

## Project Structure

- `server/`: Contains the backend application (Node.js/Express).
- `client/`: Contains the frontend application (React).

## Getting Started

### Backend Setup (server/)

1.  **Navigate to the server directory**:
    ```bash
    cd server
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```
3.  **Create a `.env` file**: Copy the content from `.env.example` to a new file named `.env` in the `server/` directory and update the `MONGO_URI` and `JWT_SECRET` as needed.
    ```
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/iam_db # Replace with your MongoDB connection string
    JWT_SECRET=supersecretjwtkey
    ```
4.  **Run the development server**:
    ```bash
    npm run server
    # or
    yarn server
    ```
    The server will run on `http://localhost:5000` (or your specified PORT).

### Frontend Setup (client/)

1.  **Navigate to the client directory**:
    ```bash
    cd client
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```
3.  **Run the development server**:
    ```bash
    npm start
    # or
    yarn start
    ```
    The client application will open in your browser, typically at `http://localhost:3000`.

## User Stories Covered (Initial Structure)

-   **Create and manage user accounts**: The `User` model is set up with `username`, `fullName`, `email`, `password`, and `roles`. Basic routes are created in `server/routes/users.js`.
-   **Define and manage roles**: The `Role` model is set up with `name`, `description`, and `permissions`. Basic routes are created in `server/routes/roles.js`.
-   **Assign roles to users**: The `User` model includes a reference to `roles`.

## Next Steps

-   Implement user registration and login logic in `server/routes/auth.js`.
-   Develop API endpoints for user and role management in `server/routes/users.js` and `server/routes/roles.js`.
-   Start building the React components for user authentication, administration, and self-service features.