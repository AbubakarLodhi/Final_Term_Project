import React, { useState, useEffect } from 'react';
import { courseAPI } from '../api';
import './Courses.css';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    instructor: '',
    category: '',
    duration: '',
    level: 'Beginner',
    price: '',
  });
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const { data } = await courseAPI.getAll();
      setCourses(data);
    } catch (error) {
      console.error('Error fetching courses:', error);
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
      if (editing) {
        await courseAPI.update(editing, form);
        setEditing(null);
      } else {
        await courseAPI.create(form);
      }
      setForm({
        title: '',
        description: '',
        instructor: '',
        category: '',
        duration: '',
        level: 'Beginner',
        price: '',
      });
      fetchCourses();
    } catch (error) {
      console.error('Error saving course:', error);
    }
  };

  const handleEdit = (course) => {
    setForm(course);
    setEditing(course._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await courseAPI.delete(id);
        fetchCourses();
      } catch (error) {
        console.error('Error deleting course:', error);
      }
    }
  };

  return (
    <div className="courses-container">
      <h1>Courses Management</h1>

      <form onSubmit={handleSubmit} className="course-form">
        <input
          type="text"
          name="title"
          placeholder="Course Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="instructor"
          placeholder="Instructor Name"
          value={form.instructor}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="duration"
          placeholder="Duration (hours)"
          value={form.duration}
          onChange={handleChange}
          required
        />
        <select name="level" value={form.level} onChange={handleChange}>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />
        <button type="submit">{editing ? 'Update Course' : 'Create Course'}</button>
        {editing && (
          <button type="button" onClick={() => {
            setEditing(null);
            setForm({
              title: '',
              description: '',
              instructor: '',
              category: '',
              duration: '',
              level: 'Beginner',
              price: '',
            });
          }}>
            Cancel
          </button>
        )}
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="courses-list">
          {courses.length === 0 ? (
            <p>No courses found</p>
          ) : (
            courses.map((course) => (
              <div key={course._id} className="course-card">
                <h3>{course.title}</h3>
                <p><strong>Instructor:</strong> {course.instructor}</p>
                <p><strong>Category:</strong> {course.category}</p>
                <p><strong>Level:</strong> {course.level}</p>
                <p><strong>Duration:</strong> {course.duration} hours</p>
                <p><strong>Price:</strong> ${course.price}</p>
                <p>{course.description}</p>
                <div className="course-actions">
                  <button className="edit-btn" onClick={() => handleEdit(course)}>
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(course._id)}>
                    Delete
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

export default Courses;
