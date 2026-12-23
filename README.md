
# EcoTrack – Smart Waste Management System

**Track Waste, Protect Nature.**

## 1. Project Overview

EcoTrack is a MERN Stack web application that helps citizens report garbage-filled areas and allows administrators to manage waste collection requests.

## 2. Technologies Used

- MongoDB Atlas – Database
- Express.js – Backend framework
- React.js – Frontend
- Node.js – Runtime environment
- JWT – Authentication
- bcryptjs – Password hashing
- Axios – API communication
- Render – Backend deployment
- Vercel – Frontend deployment

## 3. Main Features

### Citizen
- Register and login.
- Submit garbage reports.
- View personal reports.
- Track report status.
- Edit or delete reports before processing starts.

### Admin
- Secure admin login.
- View all citizen reports.
- Filter reports by status.
- View report counts.
- Update report status.
- Delete reports.

## 4. Report Status

- Reported
- In Progress
- Collected

Citizens cannot edit or delete reports after processing starts.

## 5. Live Application Links

- **Frontend:** https://ecotrack-frontend-umber.vercel.app/
- **Backend:** https://ecotrack-backend-az22.onrender.com
- **GitHub:** https://github.com/dhanamyoga5-lab/BinBridge

## 6. Project Structure

```text
BinBridge/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## 7. Installation and Setup

Clone the repository:

```bash
git clone https://github.com/dhanamyoga5-lab/BinBridge.git
cd BinBridge
```

Install and start the backend:

```bash
cd server
npm install
npm run dev
```

Create a `.env` file inside the server folder with:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Install and start the frontend in another terminal:

```bash
cd client
npm install
npm run dev
```

Create a frontend `.env` file if needed:

```env
VITE_API_URL=http://localhost:5000/api
```

## 8. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/users/register` | Citizen registration |
| POST | `/api/users/login` | User login |
| POST | `/api/reports` | Submit a report |
| GET | `/api/reports/my-reports` | View citizen reports |
| GET | `/api/reports` | Admin views all reports |
| PUT | `/api/reports/my-reports/:id` | Edit citizen report |
| PUT | `/api/reports/:id/status` | Admin updates status |
| DELETE | `/api/reports/:id` | Delete report |

Protected endpoints require authentication and the appropriate user role.

## 9. Testing

The deployed application was tested successfully for:

- Citizen registration and login.
- Admin login.
- Garbage report submission.
- Admin report management.
- Report status updates.
- Citizen status tracking.
- Citizen edit/delete restrictions.
- Admin report deletion.
- Report counts and status filters.

## 10. Conclusion

EcoTrack provides a simple digital platform for reporting and managing waste collection requests. It connects citizens and administrators and supports more efficient waste management.
