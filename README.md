# Web-based Attendance System

A comprehensive Web-based Attendance System built on the **MERN Stack** (MongoDB, Express, React, Node.js) that allows employees to **Check-In and Check-Out** at a specific shop location using **GPS verification and an interactive selfie camera**.

---

## 🎯 Task Objective & Compliance
The system strictly adheres to the given evaluation criteria:
1. **GPS Validation:** Captures `navigator.geolocation` live. Allows attendance ONLY if the user is `≤ 100 meters` from the target coordinates: `Latitude: 9.9312, Longitude: 76.2673`.
2. **Camera Capture:** Utilizes `navigator.mediaDevices.getUserMedia()` to take and save an immutable selfie to the backend `/uploads` folder on every check-in/out.
3. **Daily Tracking:** Prevents multiple check-ins and check-outs on the same day via database-level checks.
4. **Clean Code & UI:** Modular project structure containing minified Arrow functional logic coupled with a dense, glassmorphism-themed responsive UI.

---

## 📂 Project Structure Overview

```text
attendance-system/
├── backend/                  # Node.js + Express API
│   ├── models/
│   │   └── Attendance.js     # Mongoose schema for attendance records
│   ├── routes/
│   │   └── attendance.js     # Express routes + Haversine distance tracking logic
│   ├── uploads/              # Local storage for captured selfie images (.jpg)
│   ├── .env                  # Environment Variables (MongoDB URI & Port)
│   └── server.js             # Express app entry point & DB Connection initialization
│
└── frontend/                 # React.js application
    ├── src/
    │   ├── components/
    │   │   └── Navbar.jsx    # Sticky responsive navigation bar with Logout config
    │   ├── pages/
    │   │   ├── Login.jsx     # User ID entry gateway
    │   │   ├── Dashboard.jsx # GPS calculating, Camera rendering, Map integrating hub
    │   │   └── History.jsx   # Data table rendering user's Attendance logs (+ selfies)
    │   ├── utils/
    │   │   └── api.js        # Axios instance configured to ping the backend API
    │   ├── App.jsx           # React Router initialization & Auth State wrapper
    │   ├── main.jsx          # React DOM mounting initialization
    │   └── index.css         # Glassmorphism aesthetic and dense layout design system
    ├── index.html            # Vite HTML template
    └── vite.config.js        # Vite bundler configuration
```

---

## 📦 Core Technologies & Modules Used

### Backend Context (`/backend`)
* **`express`**: The core API framework used to receive HTTP Requests and serve the local `/uploads/` static directory strings.
* **`mongoose`**: An Object Data Modeling (ODM) library acting as a direct bridge to MongoDB Atlas. Defines exactly how `lat`, `lng`, `distance`, `imageUrl`, and tracking `type` string properties are structured and stored!
* **`multer`**: Middleware hooked directly onto the Express Check-In/Check-Out endpoints `/attendance/checkin`. Intercepts incoming HTTP Form-Data requests mapped as `image`, caches the file data blob from the frontend payload, assigns it a uniquely timestamped `Date.now()` prefix, and saves it iteratively as `.jpg` into the `uploads/` dir.
* **`dotenv`**: Protects the root app by pulling sensitive configuration clusters (`MONGODB_URI`, `PORT`) natively at runtime so keys aren't pushed visually to GitHub.
* **`cors`**: A core security wrapper permitting the `localhost:5173` React application to communicate safely with the `localhost:3000` Express endpoints via HTTP.

### Frontend Context (`/frontend`)
* **`react` & `react-dom`**: Powers the UI state structure through components and hooks such as `useState`, `useEffect` (for mounting the GPS Listener), and `useRef` (for attaching the live camera stream DOM canvas safely).
* **`react-router-dom`**: Handles all UI navigations. Controls the protected nature of URLs (forces navigating to `/` login if local memory has no generated employee ID).
* **`axios`**: Advanced HTTP wrapper utilized within `/utils/api.js`. Configured securely to append the User ID, location variables, and the `Blob File` containing the user's selfie into dynamic `multipart/form-data` payloads!
* **`vite`**: A lightning-fast, stripped-down development build tool overriding standard Create-React-App logic, significantly improving hot-reload load times.

---

## 🛢️ Database Design

The schema acts on a single comprehensive document definition per attendance ping defined in `Models/Attendance.js`.

**Schema Fields:**
- `userId` (String) - Distinct worker identification (required).
- `type` (Enum String) - Restricted explicitly strictly exclusively to either `'check-in'` or `'check-out'`.
- `latitude` / `longitude` (Number) - Floating precision values denoting exact placement at ping time.
- `distance` (Number) - Explicit snapshot evaluated via Haversine logic, explicitly preserving the distance (in meters) the worker was calculated directly from the shop.
- `imageUrl` (String) - Formatted URL pointing back to the Multer-mapped asset stream.
- `date` (String) - System YYYY-MM-DD parsing string mapping for ultra-fast validation queries preventing multiple day check-ins.
- *(Implicit)* `createdAt` & `updatedAt` TimeStamps generated per record automatically by MongoDB.

---

## 🚀 How to Run Locally

### 1. Configure The Database
Ensure you navigate to the backend folder (`cd backend`) and open the `.env` file. You must inject your MongoDB string here for it to connect properly. Example:
```env
PORT=3000
MONGODB_URI=mongodb+srv://admin:my-password@cluster0.abcde.mongodb.net/attendanceDb?retryWrites=true&w=majority
```

### 2. Start the Backend API
Open your terminal inside the `backend` folder.
```bash
cd backend
npm install
npm run dev
```
The console will verify connection via `DB connected` printing!

### 3. Start the Frontend App
Open a *new* terminal split inside the `frontend` folder.
```bash
cd frontend
npm install
npm run dev
```

The application is now running. Visit `http://localhost:5173/` in your browser. Note: ensure to click **"Allow"** on both Location (GPS) and Camera Permissions via your browser settings when checking in!
