import mongoose from "mongoose";

const studyPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    syllabus: {
      type: String,
      required: true,
    },
    examDate: {
      type: Date,
      required: true,
    },
    weakTopics: [
      {
        topic: String,
        difficultyLevel: {
          type: Number,
          min: 1,
          max: 10,
        },
      },
    ],
    dailySchedule: [
      {
        day: Number, // Day number from start
        date: Date,
        topics: [String],
        hours: Number,
        intensity: {
          type: String,
          enum: ["light", "moderate", "intensive"],
        },
      },
    ],
    totalDays: {
      type: Number,
      required: true,
    },
    hoursPerDay: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "completed", "paused"],
      default: "active",
    },
    progress: {
      completedDays: {
        type: Number,
        default: 0,
      },
      completedTopics: {
        type: [String],
        default: [],
      },
      percentComplete: {
        type: Number,
        default: 0,
      },
    },
  },
  {
    timestamps: true,
  }
);

const StudyPlan = mongoose.model("StudyPlan", studyPlanSchema);

export default StudyPlan;
