import MockTest from "../models/MockTest.js";

/**
 * @desc    Get all mock tests
 * @route   GET /api/mock-tests
 * @access  Private
 */
export const getMockTests = async (req, res) => {
  try {
    const { subject } = req.query;

    let query = { user: req.user._id };
    if (subject) query.subject = subject;

    const mockTests = await MockTest.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: mockTests.length,
      data: mockTests,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching mock tests",
      error: error.message,
    });
  }
};

/**
 * @desc    Create new mock test
 * @route   POST /api/mock-tests
 * @access  Private
 */
export const createMockTest = async (req, res) => {
  try {
    const { title, subject, questions, duration, totalMarks } = req.body;

    if (!title || !subject || !questions || !duration || !totalMarks) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    const mockTest = await MockTest.create({
      user: req.user._id,
      title,
      subject,
      questions,
      duration,
      totalMarks,
    });

    res.status(201).json({
      success: true,
      message: "Mock test created successfully",
      data: mockTest,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating mock test",
      error: error.message,
    });
  }
};

/**
 * @desc    Submit mock test answers
 * @route   POST /api/mock-tests/:id/submit
 * @access  Private
 */
export const submitMockTest = async (req, res) => {
  try {
    const { answers, timeTaken } = req.body;

    const mockTest = await MockTest.findById(req.params.id);

    if (!mockTest) {
      return res.status(404).json({
        success: false,
        message: "Mock test not found",
      });
    }

    // Calculate score
    let score = 0;
    const processedAnswers = [];
    const topicsMap = new Map();

    mockTest.questions.forEach((question, index) => {
      const userAnswer = answers[index];
      const isCorrect = userAnswer === question.correctAnswer;

      if (isCorrect) score++;

      processedAnswers.push({
        questionIndex: index,
        selectedOption: userAnswer,
        isCorrect,
      });

      // Track topic-wise performance
      const topic = question.topic;
      if (!topicsMap.has(topic)) {
        topicsMap.set(topic, { correct: 0, total: 0 });
      }
      const topicStats = topicsMap.get(topic);
      topicStats.total++;
      if (isCorrect) topicStats.correct++;
    });

    // Convert topics map to array
    const topicsAnalysis = Array.from(topicsMap.entries()).map(
      ([topic, stats]) => ({
        topic,
        correct: stats.correct,
        total: stats.total,
        accuracy: Math.round((stats.correct / stats.total) * 100),
      })
    );

    const percentage = Math.round((score / mockTest.questions.length) * 100);

    // Add attempt to mock test
    mockTest.attempts.push({
      answers: processedAnswers,
      score,
      percentage,
      timeTaken,
      topicsAnalysis,
    });

    await mockTest.save();

    res.status(200).json({
      success: true,
      message: "Test submitted successfully",
      data: {
        score,
        totalQuestions: mockTest.questions.length,
        percentage,
        topicsAnalysis,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error submitting test",
      error: error.message,
    });
  }
};

/**
 * @desc    Get mock test details
 * @route   GET /api/mock-tests/:id
 * @access  Private
 */
export const getMockTestById = async (req, res) => {
  try {
    const mockTest = await MockTest.findById(req.params.id);

    if (!mockTest) {
      return res.status(404).json({
        success: false,
        message: "Mock test not found",
      });
    }

    res.status(200).json({
      success: true,
      data: mockTest,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching mock test",
      error: error.message,
    });
  }
};
