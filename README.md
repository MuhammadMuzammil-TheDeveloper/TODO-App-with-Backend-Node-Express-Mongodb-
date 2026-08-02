# TODO App with Backend (Node, Express, MongoDB)

A full-stack Task/TODO management application with user authentication and CRUD todo operations. The backend is a REST API built with **Node.js, Express, and MongoDB (Mongoose)**, and the frontend is built with **vanilla HTML, CSS, and JavaScript** (no frameworks).

## Features

- 🔐 User Sign Up & Login (password hashing with bcrypt)
- ✅ Create, Read, Update, and Delete todos
- 📌 Priority and due date for each todo
- 👤 Per-user todos (todos are linked to the logged-in user's ID)
- 🖥️ Simple dashboard UI with an edit modal for updating todos
- 🎨 Splash screen → Login/Signup → Dashboard flow

## Tech Stack

**Backend**
- Node.js
- Express
- MongoDB with Mongoose
- bcrypt (password hashing)
- cors

**Frontend**
- HTML5
- CSS3
- Vanilla JavaScript (Fetch API, localStorage for session handling)

## Project Structure

```
.
├── backend/
│   ├── app.js                 # Express server, MongoDB connection, and all API routes
│   ├── models/
│   │   ├── stdSchema.js       # User schema (fullName, email, password)
│   │   └── todo.js            # Todo schema (title, desc, priority, dueDate, uId)
│   └── .gitignore
├── frontend/
│   ├── index.html             # Splash screen, redirects to login
│   ├── pages/
│   │   ├── login.html
│   │   ├── signup.html
│   │   └── dashboard.html
│   ├── app/
│   │   ├── auth.js            # Login / signup logic (calls backend API)
│   │   └── dashboard.js       # Todo CRUD logic for the dashboard
│   └── style/
│       ├── style.css
│       └── dashboard.css
└── README.md
```

## API Endpoints

| Method | Endpoint            | Description                          |
|--------|----------------------|---------------------------------------|
| POST   | `/singUp`            | Register a new user                   |
| POST   | `/login`             | Log in an existing user               |
| GET    | `/single-user/:id`   | Get a single user's details by ID     |
| POST   | `/todo`              | Create a new todo                     |
| GET    | `/todo/:uId`         | Get all todos for a specific user     |
| PUT    | `/todo/:uId`         | Update a todo by its ID               |
| DELETE | `/todo/:id`          | Delete a todo by its ID               |

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- A MongoDB connection string (local MongoDB or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster)

### 1. Clone the repository
```bash
git clone https://github.com/MuhammadMuzammil-TheDeveloper/TODO-App-with-Backend-Node-Express-Mongodb-.git
cd TODO-App-with-Backend-Node-Express-Mongodb-/backend
```

### 2. Install backend dependencies
This repo doesn't currently include a `package.json`, so initialize one and install the packages used in `app.js`:
```bash
npm init -y
npm install express mongoose bcrypt cors
```
Add `"type": "module"` to the generated `package.json` so the `import` syntax used in `app.js` works.

### 3. Configure your database connection
`app.js` currently has a MongoDB connection string hardcoded directly in the file. Before running the project (and especially before pushing any changes), move it into an environment variable so credentials aren't committed to the repo:

```js
// app.js
import "dotenv/config";
const URI = process.env.MONGO_URI;
```

Create a `.env` file in `backend/` (and make sure it's added to `.gitignore`):
```
MONGO_URI=your_mongodb_connection_string
```
Install dotenv: `npm install dotenv`

### 4. Run the backend server
```bash
node app.js
```
The server starts on `http://localhost:5000`.

### 5. Run the frontend
The frontend is static — no build step required. Simply open `frontend/index.html` in your browser, or serve the `frontend` folder with a tool like the VS Code "Live Server" extension so relative paths resolve correctly.

> Note: `frontend/app/auth.js` and `frontend/app/dashboard.js` point to `http://localhost:5000/` as the API base URL — update this if you deploy the backend elsewhere.

## How It Works

1. On load, `index.html` shows a splash screen, then redirects to `pages/login.html`.
2. A new user signs up via `pages/signup.html`, which hits `POST /singUp`. Passwords are hashed with bcrypt before being stored.
3. On login (`POST /login`), the server validates credentials and returns the user's details; the frontend stores the user's ID in `localStorage`.
4. `pages/dashboard.html` uses the stored user ID to fetch the user's profile (`GET /single-user/:id`) and their todos (`GET /todo/:uId`).
5. From the dashboard, users can add, edit, and delete todos, each of which is scoped to their user ID.

## Known Limitations / Suggested Improvements

- No `package.json` is currently committed — add one so `npm install` works out of the box.
- The MongoDB connection string is hardcoded in `app.js` — move it to an environment variable (see setup steps above).
- Passwords are hashed, but there's no session/JWT-based authentication yet — user identity is currently tracked only via `localStorage`, which is not secure for production use.
- No input validation library (e.g., Joi/Zod) is used on the backend yet.

## Author

**Muhammad Muzammil**
- GitHub: [@MuhammadMuzammil-TheDeveloper](https://github.com/MuhammadMuzammil-TheDeveloper)
- LinkedIn: [muhammad-muzammil-7562bb316](https://linkedin.com/in/muhammad-muzammil-7562bb316)

## License

This project is open source. Feel free to use it for learning purposes.
