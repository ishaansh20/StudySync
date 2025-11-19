import Flashcard from "../models/Flashcard.js";

/**
 * @desc    Get all flashcards for user
 * @route   GET /api/flashcards
 * @access  Private
 */
export const getFlashcards = async (req, res) => {
  try {
    const { subject, topic } = req.query;

    let query = { user: req.user._id };

    if (subject) query.subject = subject;
    if (topic) query.topic = topic;

    const flashcards = await Flashcard.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: flashcards.length,
      data: flashcards,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching flashcards",
      error: error.message,
    });
  }
};

/**
 * @desc    Create flashcard manually
 * @route   POST /api/flashcards
 * @access  Private
 */
export const createFlashcard = async (req, res) => {
  try {
    const { subject, topic, cards, tags } = req.body;

    if (!subject || !topic || !cards || !Array.isArray(cards)) {
      return res.status(400).json({
        success: false,
        message: "Please provide subject, topic, and cards array",
      });
    }

    const flashcard = await Flashcard.create({
      user: req.user._id,
      subject,
      topic,
      cards,
      tags: tags || [],
      aiGenerated: false,
    });

    res.status(201).json({
      success: true,
      message: "Flashcard created successfully",
      data: flashcard,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating flashcard",
      error: error.message,
    });
  }
};

/**
 * @desc    Update flashcard
 * @route   PUT /api/flashcards/:id
 * @access  Private
 */
export const updateFlashcard = async (req, res) => {
  try {
    let flashcard = await Flashcard.findById(req.params.id);

    if (!flashcard) {
      return res.status(404).json({
        success: false,
        message: "Flashcard not found",
      });
    }

    // Check ownership
    if (flashcard.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this flashcard",
      });
    }

    flashcard = await Flashcard.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Flashcard updated successfully",
      data: flashcard,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating flashcard",
      error: error.message,
    });
  }
};

/**
 * @desc    Delete flashcard
 * @route   DELETE /api/flashcards/:id
 * @access  Private
 */
export const deleteFlashcard = async (req, res) => {
  try {
    const flashcard = await Flashcard.findById(req.params.id);

    if (!flashcard) {
      return res.status(404).json({
        success: false,
        message: "Flashcard not found",
      });
    }

    // Check ownership
    if (flashcard.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this flashcard",
      });
    }

    await flashcard.deleteOne();

    res.status(200).json({
      success: true,
      message: "Flashcard deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting flashcard",
      error: error.message,
    });
  }
};
