import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

function Home() {
  return (
      <div className="home-container">
      
      <div className="hero-section">
        <h1>Learning Management System</h1>
        <p>Manage courses, lessons, students, and enrollments with ease</p>
      </div>

      <div className="features-section">
        <div className="feature-card">
          <Link to={'/courses'} className='dis'>
          <h3 className='courcess'>📚 Courses</h3>
        </Link>
          <p>Create and manage courses with detailed information about instructors, categories, and levels.</p>
        </div>
        <div className="feature-card">
            <Link to={'/lessons'} className='dis'>
          <h3 >📖 Lessons</h3>
          </Link>
          <p>Organize lessons within courses with video content and detailed learning materials.</p>
        </div>

        <div className="feature-card">
             <Link to={'/students'} className='dis'>
          <h3>👥 Students</h3>
          </Link>
          <p>Register and manage student information and track their enrollments.</p>
        </div>

        <div className="feature-card">
                  <Link to={'/enrolments'} className='dis'>
          <h3>✓ Enrollments</h3>
          </Link>
          <p>Manage student enrollments in courses and track learning progress.</p>
        </div>
      </div>

      <div className="info-section">
        <h2>How It Works</h2>
        <ol>
          <li>Create courses with all the necessary details</li>
          <li>Add lessons to your courses with video content</li>
          <li>Register students in the system</li>
          <li>Enroll students to courses and track their progress</li>
        </ol>
      </div>
    </div>
  );
}

export default Home;
