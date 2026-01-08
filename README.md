# CRUD To-Do List Application

A complete CRUD To-Do List application built with Vanilla JavaScript, Node.js, Express, and MongoDB. This project demonstrates API-based CRUD operations using JavaScript for interview purposes.

## Features

- **Create**: Add new todo items
- **Read**: View all todo items
- **Update**: Edit existing todo items and mark as completed
- **Delete**: Remove todo items
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: Proper error messages and loading states

## Tech Stack

- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **API Communication**: Fetch API
- **CORS**: Cross-origin resource sharing enabled

## Project Structure

```
backend/
├── server.js                 # Main server file
├── models/
│   └── Todo.js              # Todo model with Mongoose schema
├── routes/
│   └── todos.js             # API routes
└── controllers/
    └── todoController.js    # Controller functions for CRUD operations

frontend/
├── index.html               # Main HTML file
├── style.css               # Styling
└── script.js               # Frontend JavaScript logic
```

## API Endpoints

| Method | Endpoint         | Description           |
|--------|------------------|-----------------------|
| GET    | /api/todos       | Get all todos         |
| POST   | /api/todos       | Create a new todo     |
| PUT    | /api/todos/:id   | Update a todo         |
| DELETE | /api/todos/:id   | Delete a todo         |

## Data Model

```javascript
{
  title: String,      // Required
  completed: Boolean, // Default: false
  createdAt: Date     // Default: Date.now
}
```

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env` file in the root directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/tododb
   PORT=5000
   ```

3. **Run the Application**:
   ```bash
   # For development
   npm run dev
   
   # For production
   npm start
   ```

4. **Access the Application**:
   - Frontend: http://localhost:5000
   - API: http://localhost:5000/api/todos

## How the CRUD Flow Works

### Frontend-Backend Communication

1. **Create (POST)**: JavaScript fetch() sends new todo data to `/api/todos`
2. **Read (GET)**: JavaScript fetch() retrieves all todos from `/api/todos`
3. **Update (PUT)**: JavaScript fetch() sends updated data to `/api/todos/:id`
4. **Delete (DELETE)**: JavaScript fetch() removes todo at `/api/todos/:id`

### JavaScript Fetch API Implementation

The frontend uses the fetch() API for all HTTP requests:

```javascript
// Example GET request
fetch('/api/todos')
  .then(response => response.json())
  .then(data => console.log(data));

// Example POST request
fetch('/api/todos', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ title: 'New Task' })
});
```

### Frontend-Backend-Database Flow

1. **Frontend**: User interacts with UI
2. **Fetch API**: JavaScript sends HTTP request to backend
3. **Backend**: Express.js receives request and processes it
4. **Database**: Mongoose interacts with MongoDB
5. **Response**: Backend sends JSON response back to frontend
6. **DOM Update**: JavaScript updates UI with new data

## How to Use

1. **Add a Todo**: Type in the input field and click "Add Task" or press Enter
2. **Mark as Completed**: Click the checkbox next to a todo
3. **Edit a Todo**: Click the "Edit" button or double-click the todo text
4. **Delete a Todo**: Click the "Delete" button
5. **View Todos**: All todos are displayed in the list

## Interview Explanation Script

### 1-minute Overview

"This is a complete CRUD To-Do List application built with Vanilla JavaScript. It demonstrates how to create, read, update, and delete data using JavaScript fetch API to communicate with a Node.js backend. The backend uses Express.js and MongoDB with Mongoose for data persistence. The frontend is built with pure JavaScript, HTML, and CSS, with no frameworks. The application follows REST API principles and handles loading states, error states, and dynamic UI updates. It's a great demonstration of full-stack JavaScript development without any frameworks."

### Key Points for Interview

1. **API Communication**: Using fetch() for HTTP requests
2. **CRUD Operations**: Complete create, read, update, delete functionality
3. **Error Handling**: Proper error states and user feedback
4. **Security**: HTML escaping to prevent XSS
5. **User Experience**: Loading indicators and responsive design
6. **Code Organization**: Separation of concerns with controllers, models, and routes

## Differences: JS CRUD vs React CRUD

| Aspect | Vanilla JavaScript | React |
|--------|-------------------|-------|
| DOM Manipulation | Direct DOM methods | Virtual DOM |
| State Management | Manual variable tracking | Built-in state hooks |
| Component Reuse | Functions with DOM manipulation | Reusable components |
| Learning Curve | Lower | Higher |
| Bundle Size | Smaller | Larger |
| Performance | Direct DOM updates | Optimized re-renders |

## Possible Improvements

1. **Authentication**: Add user authentication and authorization
2. **Pagination**: Implement pagination for large todo lists
3. **Search/Filter**: Add search and filter functionality
4. **Deployment**: Deploy to cloud platforms like Heroku or Vercel
5. **Testing**: Add unit and integration tests
6. **Validation**: Enhanced input validation
7. **Caching**: Implement caching strategies
8. **Real-time Updates**: Add WebSocket support for real-time updates

## Postman Testing

The project includes a Postman collection file (`postman_collection.json`) that can be imported to test all API endpoints:

1. Import the collection in Postman
2. Set the environment variable `todoId` for update/delete operations
3. Test all endpoints: GET, POST, PUT, DELETE

## Environment Variables

- `MONGODB_URI`: MongoDB connection string (default: mongodb://localhost:27017/tododb)
- `PORT`: Server port (default: 5000)

## Error Handling

The application handles various error scenarios:

- Network errors during API calls
- Validation errors for invalid input
- Database errors
- User-friendly error messages with automatic dismissal

## Security Features

- Input sanitization and HTML escaping to prevent XSS
- Proper validation of data before saving to database
- CORS enabled for secure cross-origin requests

## Running in Development

Use nodemon for automatic restart during development:

```bash
npm run dev
```

## Running in Production

```bash
npm start
```

---

This application demonstrates a complete understanding of JavaScript CRUD operations, API communication, and full-stack development principles suitable for interview purposes.