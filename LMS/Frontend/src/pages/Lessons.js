import React, { useState, useEffect } from 'react';
import { lessonAPI, courseAPI } from '../api';
import './Lessons.css';

function Lessons() {
  const [lessons, setLessons] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '',
    content: '',
    videoUrl: '',
    courseId: '',
    order: '',
    duration: '',
  });
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetchCourses();
    fetchLessons();
  }, []);

  const fetchCourses = async () => {
    try {
      const { data } = await courseAPI.getAll();
      setCourses(data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const fetchLessons = async () => {
    setLoading(true);
    try {
      const { data } = await lessonAPI.getAll();
      setLessons(data);
    } catch (error) {
      console.error('Error fetching lessons:', error);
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
        await lessonAPI.update(editing, form);
        setEditing(null);
      } else {
        await lessonAPI.create(form);
      }
      setForm({
        title: '',
        content: '',
        videoUrl: '',
        courseId: '',
        order: '',
        duration: '',
      });
      fetchLessons();
    } catch (error) {
      console.error('Error saving lesson:', error);
    }
  };

  const handleEdit = (lesson) => {
    setForm(lesson);
    setEditing(lesson._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await lessonAPI.delete(id);
        fetchLessons();
      } catch (error) {
        console.error('Error deleting lesson:', error);
      }
    }
  };

  return (
    <div className="lessons-container">
      <h1>Lessons Management</h1>

      <form onSubmit={handleSubmit} className="lesson-form">
        <input
          type="text"
          name="title"
          placeholder="Lesson Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="content"
          placeholder="Lesson Content"
          value={form.content}
          onChange={handleChange}
          required
        />
        <input
          type="url"
          name="videoUrl"
          placeholder="Video URL"
          value={form.videoUrl}
          onChange={handleChange}
        />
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
        <input
          type="number"
          name="order"
          placeholder="Lesson Order"
          value={form.order}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="duration"
          placeholder="Duration (minutes)"
          value={form.duration}
          onChange={handleChange}
          required
        />
        <button type="submit">{editing ? 'Update Lesson' : 'Create Lesson'}</button>
        {editing && (
          <button type="button" onClick={() => {
            setEditing(null);
            setForm({
              title: '',
              content: '',
              videoUrl: '',
              courseId: '',
              order: '',
              duration: '',
            });
          }}>
            Cancel
          </button>
        )}
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="lessons-table">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Course</th>
                <th>Order</th>
                <th>Duration (min)</th>
                <th>Video URL</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {lessons.length === 0 ? (
                <tr>
                  <td colSpan="6">No lessons found</td>
                </tr>
              ) : (
                lessons.map((lesson) => (
                  <tr key={lesson._id}>
                    <td>{lesson.title}</td>
                    <td>{lesson.courseId?.title || 'N/A'}</td>
                    <td>{lesson.order}</td>
                    <td>{lesson.duration}</td>
                    <td>{lesson.videoUrl ? '✓' : '-'}</td>
                    <td>
                      <button className="edit-btn" onClick={() => handleEdit(lesson)}>
                        Edit
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(lesson._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Lessons;
