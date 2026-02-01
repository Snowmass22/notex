# Personal Notes App

A simple web application built with Node.js, Express, and MongoDB that allows users to create, manage, and interact with personal notes/posts.

## Features

- **User Authentication**: Secure Signup, Login, and Logout functionality using JWT and bcrypt.
- **Create Posts**: Users can create new posts with content.
- **Edit Posts**: Users can update the content of their existing posts.
- **Delete Posts**: Users can remove their posts.
- **Like Posts**: Users can toggle likes on posts.
- **Responsive UI**: Styled using Tailwind CSS via CDN.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose
- **Frontend**: EJS (Embedded JavaScript templates), Tailwind CSS
- **Authentication**: JSON Web Tokens (JWT), Cookie Parser

## Prerequisites

Before running this project, ensure you have the following installed:
- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally or a cloud URI)

## Installation & Setup

1. **Clone the repository** (if applicable) or navigate to the project folder.

2. **Install Dependencies**:
   Open your terminal in the project directory and run:
   ```bash
   npm install
   ```

3. **Environment Variables (Optional)**:
   The application uses default values, but you can configure them by creating a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/miniproject
   JWT_SECRET=secretkey
   ```

4. **Run the Application**:
   ```bash
   npm start
   ```
   The server will start on port 3000 (or the port specified in your environment).

5. **Access the App**:
   Open your browser and go to: `http://localhost:3000`
