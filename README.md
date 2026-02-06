# 💰 Expense Tracker - Full Stack MERN Application

A beautiful, full-stack expense tracking application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## 📁 Project Structure

```
Expense Tracker Mobile Version/
├── backend/                 # Backend server code
│   ├── models/             # Database models (User, Expense)
│   │   ├── User.js
│   │   └── Expense.js
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
│
├── frontend/              # Frontend client code
│   ├── images/           # All image assets
│   │   ├── spending.png
│   │   ├── wave.png
│   │   ├── rupee.png
│   │   └── ... (more images)
│   ├── Home.html         # Login page
│   ├── Home.css          # Login page styles
│   ├── Tracker.html      # Expense tracker page
│   ├── Tracker.css       # Tracker page styles
│   ├── Tracker.js        # Tracker functionality
│   └── config.js         # API configuration
│
└── README.md             # This file
```

## ✨ Features

- ✅ User login system
- ✅ Add income and expense transactions
- ✅ Real-time balance calculation
- ✅ View transaction history
- ✅ Delete transactions
- ✅ Data persistence (MongoDB)
- ✅ Responsive design
- ✅ Beautiful UI with Bootstrap

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas account)

### Installation

1. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment Variables**
   - Open `backend/.env`
   - Update `MONGODB_URI` with your MongoDB connection string

3. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Server runs on: `http://localhost:5000`

4. **Open the Frontend**
   - Navigate to the `frontend` folder
   - Open `Home.html` in your browser

## 🎯 How to Use

1. Open `Home.html` in your browser
2. Enter your name and click "Login"
3. Add your income and expenses
4. View your balance and transaction history
5. Delete transactions by clicking the trash icon

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Cors** - Cross-origin resource sharing
- **Dotenv** -Environment variable management

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling
- **JavaScript (ES6)** - Functionality
- **Bootstrap 5** - UI framework
- **Fetch API** - HTTP requests

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/api/login` | User login |
| GET | `/api/expenses` | Get all expenses |
| POST | `/api/expenses` | Add new expense |
| DELETE | `/api/expenses/:id` | Delete expense |

## 🔮 Future Enhancements (Coming Soon)

- 🔐 Password-based authentication
- 👤 User-specific expense filtering
- 📊 Charts and analytics
- 📱 Mobile app version
- 🌙 Dark mode
- 📤 Export to CSV

## 👨‍💻 Development

Built with 💙 using the MERN stack.

## 📄 License

This project is open source and available under the MIT License.
