const Enrollment = require('../models/Enrollment');
const Student = require('../models/Student');

// Get all enrollments
exports.getAllEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate({
        path: 'courseId',
        match: { creator: req.user }
      })
      .populate('studentId')
      .populate('completedLessons');
    // Filter out enrollments where courseId is null (not created by user)
    const filtered = enrollments.filter(e => e.courseId !== null);
    res.json(filtered);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get enrollments by student
exports.getEnrollmentsByStudent = async (req, res) => {
  try {
    if (req.params.studentId !== req.user) {
      return res.status(403).json({ error: 'Access denied' });
    }
    const enrollments = await Enrollment.find({ studentId: req.params.studentId })
      .populate('courseId')
      .populate('completedLessons');
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get enrollments by course
exports.getEnrollmentsByCourse = async (req, res) => {
  try {
    const Course = require('../models/Course');
    const course = await Course.findById(req.params.courseId);
    if (!course || course.creator.toString() !== req.user) {
      return res.status(403).json({ error: 'Access denied' });
    }
    const enrollments = await Enrollment.find({ courseId: req.params.courseId })
      .populate('studentId');
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create enrollment
exports.createEnrollment = async (req, res) => {
  try {
    const newEnrollment = new Enrollment(req.body);
    const saved = await newEnrollment.save();

    // Add to student's enrolledCourses
    await Student.findByIdAndUpdate(
      req.body.studentId,
      { $push: { enrolledCourses: req.body.courseId } },
      { new: true }
    );

    const populated = await saved.populate('studentId').populate('courseId');
    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update enrollment
exports.updateEnrollment = async (req, res) => {
  try {
    const updated = await Enrollment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('studentId').populate('courseId').populate('completedLessons');
    if (!updated) {
      return res.status(404).json({ error: 'Enrollment not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Mark lesson as completed
exports.markLessonCompleted = async (req, res) => {
  try {
    const { enrollmentId, lessonId } = req.body;
    const updated = await Enrollment.findByIdAndUpdate(
      enrollmentId,
      { $push: { completedLessons: lessonId } },
      { new: true }
    ).populate('studentId').populate('courseId').populate('completedLessons');
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete enrollment
exports.deleteEnrollment = async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id);
    if (!enrollment) {
      return res.status(404).json({ error: 'Enrollment not found' });
    }

    // Remove from student's enrolledCourses
    await Student.findByIdAndUpdate(
      enrollment.studentId,
      { $pull: { enrolledCourses: enrollment.courseId } }
    );

    await Enrollment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Enrollment deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
