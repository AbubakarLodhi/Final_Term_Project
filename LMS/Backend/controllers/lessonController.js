const Lesson = require('../models/Lesson');

// Get all lessons
exports.getAllLessons = async (req, res) => {
  try {
    const lessons = await Lesson.find({ creator: req.user });
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get lessons by course ID
exports.getLessonsByCourse = async (req, res) => {
  try {
    const lessons = await Lesson.find({ courseId: req.params.courseId, creator: req.user }).sort('order');
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single lesson
exports.getLessonById = async (req, res) => {
  try {
    const lesson = await Lesson.findOne({ _id: req.params.id, creator: req.user }).populate('courseId');
    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }
    res.json(lesson);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create lesson
exports.createLesson = async (req, res) => {
  try {
    const newLesson = new Lesson({
      ...req.body,
      creator: req.user,
    });
    const saved = await newLesson.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update lesson
exports.updateLesson = async (req, res) => {
  try {
    const updated = await Lesson.findOneAndUpdate(
      { _id: req.params.id, creator: req.user },
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ error: 'Lesson not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete lesson
exports.deleteLesson = async (req, res) => {
  try {
    const deleted = await Lesson.findOneAndDelete({ _id: req.params.id, creator: req.user });
    if (!deleted) {
      return res.status(404).json({ error: 'Lesson not found' });
    }
    res.json({ message: 'Lesson deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
