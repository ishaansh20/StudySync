import Progress from "../models/Progress.js";

/**
 * @desc    Get progress data
 * @route   GET /api/progress?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
 * @access  Private
 */
export const getProgress = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let query = { user: req.user._id };

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const progressData = await Progress.find(query).sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: progressData.length,
      data: progressData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching progress",
      error: error.message,
    });
  }
};

/**
 * @desc    Update daily progress
 * @route   POST /api/progress
 * @access  Private
 */
export const updateProgress = async (req, res) => {
  try {
    const { date, studyStats, subjectWise } = req.body;

    if (!date) {
      return res.status(400).json({
        success: false,
        message: "Please provide date",
      });
    }

    const targetDate = new Date(date);

    // Find existing progress for the date
    let progress = await Progress.findOne({
      user: req.user._id,
      date: {
        $gte: new Date(targetDate.setHours(0, 0, 0, 0)),
        $lt: new Date(targetDate.setHours(23, 59, 59, 999)),
      },
    });

    if (progress) {
      // Update existing progress
      if (studyStats) {
        progress.studyStats = {
          ...progress.studyStats,
          ...studyStats,
        };
      }
      if (subjectWise) {
        progress.subjectWise = subjectWise;
      }

      await progress.save();
    } else {
      // Create new progress
      progress = await Progress.create({
        user: req.user._id,
        date,
        studyStats: studyStats || {},
        subjectWise: subjectWise || [],
      });
    }

    res.status(200).json({
      success: true,
      message: "Progress updated successfully",
      data: progress,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating progress",
      error: error.message,
    });
  }
};

/**
 * @desc    Get weekly statistics
 * @route   GET /api/progress/weekly-stats
 * @access  Private
 */
export const getWeeklyStats = async (req, res) => {
  try {
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

    const progressData = await Progress.find({
      user: req.user._id,
      date: {
        $gte: weekAgo,
        $lte: today,
      },
    }).sort({ date: 1 });

    // Calculate totals
    const totalMinutes = progressData.reduce(
      (sum, p) => sum + (p.studyStats.totalMinutes || 0),
      0
    );
    const totalTasks = progressData.reduce(
      (sum, p) => sum + (p.studyStats.tasksCompleted || 0),
      0
    );
    const totalPomodoros = progressData.reduce(
      (sum, p) => sum + (p.studyStats.pomodoroSessions || 0),
      0
    );

    res.status(200).json({
      success: true,
      data: {
        dailyProgress: progressData,
        summary: {
          totalMinutes,
          totalTasks,
          totalPomodoros,
          averageMinutesPerDay: Math.round(totalMinutes / 7),
          daysActive: progressData.length,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching weekly stats",
      error: error.message,
    });
  }
};
