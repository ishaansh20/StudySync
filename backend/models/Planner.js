import mongoose from "mongoose";

const plannerSchema = new mongoose.Schema(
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
    tasks: [
      {
        title: {
          type: String,
          required: true,
        },
        subject: {
          type: String,
          required: true,
        },
        duration: {
          type: Number, // in minutes
          default: 30,
        },
        priority: {
          type: String,
          enum: ["low", "medium", "high"],
          default: "medium",
        },
        completed: {
          type: Boolean,
          default: false,
        },
        timeSlot: {
          start: String, // e.g., "09:00"
          end: String, // e.g., "10:00"
        },
        notes: {
          type: String,
          default: "",
        },
      },
    ],
    aiGenerated: {
      type: Boolean,
      default: false,
    },
    studyPlanId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudyPlan",
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
plannerSchema.index({ user: 1, date: 1 });

const Planner = mongoose.model("Planner", plannerSchema);

export default Planner;
