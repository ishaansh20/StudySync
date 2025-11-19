import Planner from "../models/Planner.js";

/**
 * @desc    Get planner for specific date
 * @route   GET /api/planner?date=YYYY-MM-DD
 * @access  Private
 */
export const getPlanner = async (req, res) => {
  try {
    const { date } = req.query;

    let query = { user: req.user._id };

    if (date) {
      const targetDate = new Date(date);
      query.date = {
        $gte: new Date(targetDate.setHours(0, 0, 0, 0)),
        $lt: new Date(targetDate.setHours(23, 59, 59, 999)),
      };
    }

    const planners = await Planner.find(query).sort({ date: -1 }).limit(30);

    res.status(200).json({
      success: true,
      count: planners.length,
      data: planners,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching planner",
      error: error.message,
    });
  }
};

/**
 * @desc    Create new planner
 * @route   POST /api/planner
 * @access  Private
 */
export const createPlanner = async (req, res) => {
  try {
    const { date, tasks } = req.body;

    if (!date || !tasks || !Array.isArray(tasks)) {
      return res.status(400).json({
        success: false,
        message: "Please provide date and tasks array",
      });
    }

    const planner = await Planner.create({
      user: req.user._id,
      date,
      tasks,
    });

    res.status(201).json({
      success: true,
      message: "Planner created successfully",
      data: planner,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating planner",
      error: error.message,
    });
  }
};

/**
 * @desc    Update planner
 * @route   PUT /api/planner/:id
 * @access  Private
 */
export const updatePlanner = async (req, res) => {
  try {
    let planner = await Planner.findById(req.params.id);

    if (!planner) {
      return res.status(404).json({
        success: false,
        message: "Planner not found",
      });
    }

    // Check ownership
    if (planner.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this planner",
      });
    }

    planner = await Planner.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Planner updated successfully",
      data: planner,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating planner",
      error: error.message,
    });
  }
};

/**
 * @desc    Delete planner
 * @route   DELETE /api/planner/:id
 * @access  Private
 */
export const deletePlanner = async (req, res) => {
  try {
    const planner = await Planner.findById(req.params.id);

    if (!planner) {
      return res.status(404).json({
        success: false,
        message: "Planner not found",
      });
    }

    // Check ownership
    if (planner.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this planner",
      });
    }

    await planner.deleteOne();

    res.status(200).json({
      success: true,
      message: "Planner deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting planner",
      error: error.message,
    });
  }
};
