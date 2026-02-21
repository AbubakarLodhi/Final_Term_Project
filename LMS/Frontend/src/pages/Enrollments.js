import React, { useState, useEffect } from 'react';
import { enrollmentAPI, studentAPI, courseAPI } from '../api';
import './Enrollments.css';

function Enrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    studentId: '',
    courseId: '',
  });

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [enrollmentsData, studentsData, coursesData] = await Promise.all([
        enrollmentAPI.getAll(),
        studentAPI.getAll(),
        courseAPI.getAll(),
      ]);
      setEnrollments(enrollmentsData.data);
      setStudents(studentsData.data);
      setCourses(coursesData.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await enrollmentAPI.create(form);
      setForm({ studentId: '', courseId: '' });
      fetchAll();
    } catch (error) {
      console.error('Error creating enrollment:', error);
    }
  };

//   const handleMarkCompleted = async (enrollmentId, lessonId) => {
//     try {
//       await enrollmentAPI.markCompleted({
//         enrollmentId,
//         lessonId,
//       });
//       fetchAll();
//     } catch (error) {
//       console.error('Error marking lesson completed:', error);
//     }
//   };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await enrollmentAPI.delete(id);
        fetchAll();
      } catch (error) {
        console.error('Error deleting enrollment:', error);
      }
    }
  };

  return (
    <div className="enrollments-container">
      <h1>Enrollments Management</h1>

      <form onSubmit={handleSubmit} className="enrollment-form">
        <select
          name="studentId"
          value={form.studentId}
          onChange={handleChange}
          required
        >
          <option value="">Select Student</option>
          {students.map((student) => (
            <option key={student._id} value={student._id}>
              {student.name}
            </option>
          ))}
        </select>
        <select
          name="courseId"
          value={form.courseId}
          onChange={handleChange}
          required
        >
          <option value="">Select Course</option>
          {courses.map((course) => (
            <option key={course._id} value={course._id}>
              {course.title}
            </option>
          ))}
        </select>
        <button type="submit">Enroll Student</button>
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="enrollments-list">
          {enrollments.length === 0 ? (
            <p>No enrollments found</p>
          ) : (
            enrollments.map((enrollment) => (
              <div key={enrollment._id} className="enrollment-card">
                <h3>
                  {enrollment.studentId?.name} → {enrollment.courseId?.title}
                </h3>
                <p>
                  <strong>Progress:</strong> {enrollment.progress}%
                </p>
                <p>
                  <strong>Completed Lessons:</strong>{' '}
                  {enrollment.completedLessons?.length || 0}
                </p>
                <p>
                  <strong>Enrolled:</strong>{' '}
                  {new Date(enrollment.enrolledAt).toLocaleDateString()}
                </p>
                <div className="enrollment-actions">
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(enrollment._id)}
                  >
                    Remove Enrollment
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Enrollments;
