# LMS Website - MERN Stack

A Learning Management System (LMS) built with the MERN stack (MongoDB, Express, React, Node.js) featuring full CRUD operations without user authentication.

## Features

### Courses Management
- Create, read, update, and delete courses
- Course details: title, description, instructor, category, duration, level, price
- Display all courses in a responsive grid layout

### Lessons Management
- Create, read, update, and delete lessons
- Attach lessons to courses
- Include video URLs and lesson content
- Organize lessons by order

### Students Management
- Register new students
- Store student information (name, email, phone)
- Track enrolled courses for each student
- Edit and delete student records

### Enrollments Management
- Enroll students in courses
- Track enrollment progress
- Mark lessons as completed
- View enrollment history

## Backend Setup

### Requirements
- Node.js and npm
- MongoDB (running locally or Atlas)

### Installation

```bash
cd Backend
npm install
```

### Environment Variables
Create a `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/lms
PORT=5000
```

### Start Backend Server
```bash
npm start      # Production
npm run dev    # Development with nodemon
```

The backend will run on `http://localhost:5000`

### API Endpoints

#### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create new course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

#### Lessons
- `GET /api/lessons` - Get all lessons
- `GET /api/lessons/course/:courseId` - Get lessons by course
- `GET /api/lessons/:id` - Get lesson by ID
- `POST /api/lessons` - Create new lesson
- `PUT /api/lessons/:id` - Update lesson
- `DELETE /api/lessons/:id` - Delete lesson

#### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

#### Enrollments
- `GET /api/enrollments` - Get all enrollments
- `GET /api/enrollments/student/:studentId` - Get student enrollments
- `GET /api/enrollments/course/:courseId` - Get course enrollments
- `POST /api/enrollments` - Create enrollment
- `POST /api/enrollments/mark-completed` - Mark lesson as completed
- `PUT /api/enrollments/:id` - Update enrollment
- `DELETE /api/enrollments/:id` - Delete enrollment

## Frontend Setup

### Requirements
- Node.js and npm
- React 18+

### Installation

```bash
cd Frontend
npm install
```

### Start Frontend Server
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Project Structure

```
LMS/
├── Backend/
│   ├── models/
│   │   ├── Course.js
│   │   ├── Lesson.js
│   │   ├── Student.js
│   │   └── Enrollment.js
│   ├── controllers/
│   │   ├── courseController.js
│   │   ├── lessonController.js
│   │   ├── studentController.js
│   │   └── enrollmentController.js
│   ├── routes/
│   │   ├── courses.js
│   │   ├── lessons.js
│   │   ├── students.js
│   │   └── enrollments.js
│   ├── server.js
│   ├── .env
│   └── package.json
└── Frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Courses.js
    │   │   ├── Lessons.js
    │   │   ├── Students.js
    │   │   └── Enrollments.js
    │   ├── api.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## Usage

1. **Start MongoDB** - Make sure MongoDB is running
2. **Start Backend** - Run `npm start` in the Backend folder
3. **Start Frontend** - Run `npm start` in the Frontend folder
4. **Access the App** - Open `http://localhost:3000` in your browser

## CRUD Operations

All resources support full CRUD operations:

- **CREATE**: Add new courses, lessons, students, and enrollments through forms
- **READ**: View all records in tables/cards with pagination support
- **UPDATE**: Edit existing records with inline edit functionality
- **DELETE**: Remove records with confirmation dialogs

## No Authentication

This LMS system does not include user authentication. All CRUD operations are publicly available without login requirements.

## Technologies Used

### Backend
- Express.js - Web framework
- MongoDB - Database
- Mongoose - ODM for MongoDB
- CORS - Cross-origin resource sharing
- Dotenv - Environment variables

### Frontend
- React - UI library
- React Router - Navigation
- Axios - HTTP client
- CSS3 - Styling

## Future Enhancements

- User authentication and authorization
- Role-based access control (Admin, Instructor, Student)
- Video streaming and storage
- Advanced course filtering and search
- Student progress tracking with charts
- Email notifications
- Mobile app version

## License

MIT License - Feel free to use this project for learning and development purposes.
