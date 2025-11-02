# 💰 Expense Tracker Backend

## 🎯 Overview

This backend provides a complete RESTful API for managing personal expenses with user authentication, CRUD operations, and comprehensive reporting features. Built with modern best practices including input validation, error handling, and modular architecture.

### Key Highlights

- ✅ **10 API Endpoints** - Complete CRUD + Reports
- ✅ **Firebase Authentication** - Secure user management
- ✅ **MongoDB Database** - Flexible data storage
- ✅ **Input Validation** - express-validator integration
- ✅ **Error Handling** - Custom middleware
- ✅ **Modular Architecture** - Clean code structure
- ✅ **Postman Collection** - Ready for testing
- ✅ **Production Ready** - Deployment ready

---

## ✨ Features

### Authentication
- User registration with Firebase
- Secure login with token generation
- Token-based authentication
- Protected routes

### Expense Management
- Create new expenses
- View all expenses (with filtering & sorting)
- View single expense details
- Update existing expenses
- Delete expenses
- User-specific data isolation

### Reporting
- Monthly expense summaries
- Category-wise breakdowns
- MongoDB aggregation pipeline
- Flexible date range queries

### Security & Quality
- Firebase token verification
- Input validation on all endpoints
- Global error handling
- Environment variable protection
- Clean, documented code

---

## 🛠️ Tech Stack

### Core Technologies
- **Runtime:** Node.js (v14+)
- **Framework:** Express.js 4.18.2
- **Database:** MongoDB with Mongoose 8.0.0
- **Authentication:** Firebase Admin SDK 12.0.0

### Utilities & Middleware
- **Validation:** express-validator 7.0.1
- **Environment:** dotenv 16.3.1
- **CORS:** cors 2.8.5
- **Development:** nodemon 3.0.1

---

## 📁 Project Structure

```
ExpenseTrackerBackend/
├── src/
│   ├── server.js                    
│   ├── config/
│   │   └── database.js              
│   ├── controllers/
│   │   ├── authController.js        
│   │   ├── expenseController.js     
│   │   └── reportController.js      
│   ├── models/
│   │   └── Expense.js               
│   ├── routes/
│   │   ├── authRoutes.js            
│   │   ├── expenseRoutes.js         
│   │   └── reportRoutes.js          
│   ├── middleware/
│   │   ├── authMiddleware.js        
│   │   ├── errorHandler.js          
│   │   └── validator.js             
│   └── firebase/
│       └── firebaseAdmin.js         
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Firebase project with Authentication enabled
- Postman (for testing)



## 📡 API Endpoints

### Authentication Endpoints

| Endpoint | Method | Description | Auth Required |
|----------|--------|-------------|---------------|
| `/api/register` | POST | Register new user | ❌ |
| `/api/login` | POST | Login and get token | ❌ |
| `/api/logout` | POST | Logout user | ✅ |


## 📮 API Examples

### Register User
```bash
POST /api/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "uid": "firebase-user-id"
}
```

### Create Expense
```bash
POST /api/expenses
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Lunch",
  "amount": 250,
  "category": "Food",
  "date": "2025-10-12"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Expense added successfully",
  "id": "expense-id",
  "data": {
    "id": "expense-id",
    "title": "Lunch",
    "amount": 250,
    "category": "Food",
    "date": "2025-10-12T00:00:00.000Z"
  }
}
```

### Monthly Report
```bash
GET /api/reports/monthly?month=10&year=2025

```

**Response:**
```json
{
  "success": true,
  "month": 10,
  "year": 2025,
  "total": 2750,
  "categories": {
    "Food": 2000,
    "Travel": 500,
    "Entertainment": 250
  }
}
```

---

## 🧪 Testing

### Using Postman (Recommended)

1. **Import Collection**
   - Open Postman
   - Click "Import"
   - Select `postman_collection.json`

2. **Configure Variables**
   - Click on collection → Variables
   - Set `baseUrl` to `http://localhost:5000`
   - Save

3. **Test Flow**
   - Register User → Login → Create Expense → Get Expenses → Reports

### Using cURL

```bash
# Health Check
curl http://localhost:5000/health

# Register
curl -X POST http://localhost:5000/api/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'


### Environment Setup

1. **MongoDB Atlas** (Recommended for production)
   - Get connection string
   - Update `MONGO_URI` in production environment

2. **Firebase Setup**
   - Ensure Firebase project is configured
   - Add production domain to authorized domains
   - Keep credentials secure





## 📚 Documentation

### API Documentation
- Complete API reference with examples
- Request/response formats
- Error codes and handling
- Authentication flow

### Code Documentation
- Inline comments throughout codebase
- Function documentation
- Clear variable naming
- Modular structure

---

## 🔒 Security

- Firebase Authentication for user management
- Token-based API authentication
- Input validation on all endpoints
- Environment variables for sensitive data
- Error handling without data leaks
- User data isolation

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---


| Code | Description |
|------|-------------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input or validation error |
| 401 | Unauthorized - Missing or invalid authentication token |
| 404 | Not Found - Resource doesn't exist |
| 500 | Internal Server Error - Server-side error |


**Happy Coding!** 🚀

Built with using Node.js, Express.js, MongoDB, and Firebase
