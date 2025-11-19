import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    studyStats: {
      totalMinutes: {
        type: Number,
        default: 0,
      },
      tasksCompleted: {
        type: Number,
        default: 0,
      },
      tasksTotal: {
        type: Number,
        default: 0,
      },
      pomodoroSessions: {
        type: Number,
        default: 0,
      },
      flashcardsReviewed: {
        type: Number,
        default: 0,
      },
    },
    subjectWise: [
      {
        subject: String,
        minutes: Number,
        topics: [String],
      },
    ],
    weeklyStreak: {
      type: Number,
      default: 0,
    },
    achievements: [
      {
        title: String,
        icon: String,
        earnedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
progressSchema.index({ user: 1, date: 1 });

const Progress = mongoose.model("Progress", progressSchema);

export default Progress;
