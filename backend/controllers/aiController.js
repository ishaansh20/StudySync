import aiService from "../services/aiService.js";
import {
  extractTextFromPDF,
  cleanExtractedText,
} from "../services/pdfService.js";
import Flashcard from "../models/Flashcard.js";
import StudyPlan from "../models/StudyPlan.js";
import fs from "fs";

/**
 * @desc    Analyze student weakness from test results
 * @route   POST /api/ai/weakness-detector
 * @access  Private
 */
export const analyzeWeakness = async (req, res) => {
  try {
    const { scores, topics, totalQuestions } = req.body;

    // Validate input
    if (!scores || !topics || !totalQuestions) {
      return res.status(400).json({
        success: false,
        message: "Please provide scores, topics, and totalQuestions",
      });
    }

    if (
      scores.length !== topics.length ||
      scores.length !== totalQuestions.length
    ) {
      return res.status(400).json({
        success: false,
        message: "Arrays must have equal length",
      });
    }

    // Call AI service
    const analysis = await aiService.analyzeWeakness({
      scores,
      topics,
      totalQuestions,
    });

    res.status(200).json({
      success: true,
      message: "Weakness analysis completed",
      data: analysis,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error analyzing weakness",
      error: error.message,
    });
  }
};

/**
 * @desc    Generate personalized study plan
 * @route   POST /api/ai/study-plan
 * @access  Private
 */
export const generateStudyPlan = async (req, res) => {
  try {
    const { title, syllabus, examDate, weakTopics, hoursPerDay } = req.body;

    // Validate input
    if (!title || !syllabus || !examDate || !hoursPerDay) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // Get user preferences
    const userPreferences = req.user.preferences;

    // Call AI service
    const planData = await aiService.generateStudyPlan({
      syllabus,
      weakTopics,
      examDate,
      hoursPerDay,
      studentPreferences: userPreferences,
    });

    // Save study plan to database
    const studyPlan = await StudyPlan.create({
      user: req.user._id,
      title,
      syllabus,
      examDate,
      weakTopics: weakTopics || [],
      dailySchedule: planData.dailySchedule,
      totalDays: planData.totalDays,
      hoursPerDay,
    });

    res.status(201).json({
      success: true,
      message: "Study plan generated successfully",
      data: {
        studyPlan,
        additionalInfo: {
          weeklyGoals: planData.weeklyGoals,
          revisionDays: planData.revisionDays,
          tips: planData.tips,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error generating study plan",
      error: error.message,
    });
  }
};

/**
 * @desc    Generate flashcards from uploaded PDF
 * @route   POST /api/ai/generate-flashcards
 * @access  Private
 */
export const generateFlashcards = async (req, res) => {
  try {
    const { subject, topic } = req.body;

    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file",
      });
    }

    // Validate input
    if (!subject || !topic) {
      return res.status(400).json({
        success: false,
        message: "Please provide subject and topic",
      });
    }

    // Extract text from PDF
    const extractedText = await extractTextFromPDF(req.file.path);
    const cleanedText = cleanExtractedText(extractedText);

    // Generate flashcards using AI
    const flashcardData = await aiService.generateFlashcards(
      cleanedText,
      subject,
      topic
    );

    // Save to database
    const flashcard = await Flashcard.create({
      user: req.user._id,
      subject,
      topic,
      cards: flashcardData.cards,
      aiGenerated: true,
      sourceFile: req.file.filename,
    });

    // Delete uploaded file after processing
    fs.unlinkSync(req.file.path);

    res.status(201).json({
      success: true,
      message: "Flashcards generated successfully",
      data: {
        flashcard,
        totalCards: flashcardData.cards.length,
      },
    });
  } catch (error) {
    // Clean up file if error occurs
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      success: false,
      message: "Error generating flashcards",
      error: error.message,
    });
  }
};

/**
 * @desc    Generate mock test questions
 * @route   POST /api/ai/generate-mock-test
 * @access  Private
 */
export const generateMockTest = async (req, res) => {
  try {
    const { subject, topics, numberOfQuestions, difficulty } = req.body;

    if (!subject || !topics || !Array.isArray(topics)) {
      return res.status(400).json({
        success: false,
        message: "Please provide subject and topics array",
      });
    }

    const testData = await aiService.generateMockTest({
      subject,
      topics,
      numberOfQuestions: numberOfQuestions || 10,
      difficulty: difficulty || "medium",
    });

    res.status(200).json({
      success: true,
      message: "Mock test generated successfully",
      data: testData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error generating mock test",
      error: error.message,
    });
  }
};
