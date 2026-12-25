# Employee and Project Collaboration

An enterprise-grade, full-stack Employee and Project Collaboration built with the **MERN** stack (MongoDB, Express.js, React 19, Node.js). It empowers organizations to efficiently plan, manage, and monitor complex project lifecycles through a hierarchical workflow: **Projects ➔ Milestones ➔ Sprints ➔ Tasks**.

---

## Features

### Authentication & Access Control
- **JWT-Based Authentication**: Secure access token and refresh token flow stored via HTTP-only cookies and headers.
- **Role-Based Authorization**: System roles supporting Admin, Project Manager, Employee, and Client capabilities.
- **Automated Seeding**: Default administrator account automatically initialized on initial backend boot.

###  Hierarchical Project Lifecycle
- **Multi-Level Architecture**: Organize work sequentially from **Projects** down to **Milestones**, **Sprints**, and granular **Tasks**.
- **Progress & Stage Tracking**: Dynamic calculation of project completion metrics (Planning, Development, Testing, Completed).
- **Client & Team Assignments**: Link clients to dedicated projects and assign multi-disciplinary employee teams.

###  Task Overview & Kanban Workflow
- **Task Execution**: Assign task priorities (`Low`, `Medium`, `High`, `Urgent`) and track status ( `In Progress`, `In Review`, `Completed`).
- **Time & Effort Estimation**: Input estimated effort, set start/due dates, tag tasks, and track activity logs.
- **Collaborative Comments**: In-task activity feed and team discussion comments.

###  Client & Employee Management
- **Employee Directory**: Full management of employee records, departments, designations, and system roles.
- **Client Directory**: Track client contacts, company affiliations, and linked project histories.

---

## Technology Stack

### **Frontend**
- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) + React Redux
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **HTTP Client**: [Axios](https://axios-http.com/)

### **Backend**
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js v5](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose v9](https://mongoosejs.com/)
- **Authentication**: `jsonwebtoken`, `bcrypt`
- **Security & Utilities**: `cors`, `cookie-parser`, `dotenv`


## ⚙️ Installation & Setup

### **Prerequisites**
- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**
- **MongoDB** (Local instance running at `mongodb://localhost:27017` or MongoDB Atlas URI)

---

### **1. Backend Setup**

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create or inspect the `.env` file in the `backend/` root directory:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/EPMS10

   ACCESS_TOKEN_SECRET=your_jwt_access_secret
   ACCESS_TOKEN_EXPIRE=15m
   REFRESH_TOKEN_SECRET=your_jwt_refresh_secret
   REFRESH_TOKEN_EXPIRE=7d

   ADMIN_NAME=Admin
   ADMIN_EMAIL=admin@gmail.com
   ADMIN_PASSWORD=Admin@123

   NODE_ENV=development
   ```

4. Start the backend server:
   - **Development mode** (with hot reload via Nodemon):
     ```bash
     npm run dev
     ```
   - **Production mode**:
     ```bash
     npm start
     ```
   *The server will run on `http://localhost:3000` and automatically seed the default admin user if one doesn't exist.*

---

### **2. Frontend Setup**

1. Open a new terminal tab and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

---

## Default Administrator Credentials

Upon starting the backend for the first time, the system seeds a default administrator using values from your `.env` file:

- **Email**: `admin@gmail.com`
- **Password**: `Admin@123`
