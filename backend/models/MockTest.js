import mongoose from "mongoose";

const mockTestSchema = new mongoose.Schema(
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
    subject: {
      type: String,
      required: true,
    },
    questions: [
      {
        question: {
          type: String,
          required: true,
        },
        options: [
          {
            type: String,
            required: true,
          },
        ],
        correctAnswer: {
          type: Number, // index of correct option
          required: true,
        },
        topic: {
          type: String,
          required: true,
        },
        difficulty: {
          type: String,
          enum: ["easy", "medium", "hard"],
          default: "medium",
        },
      },
    ],
    duration: {
      type: Number, // in minutes
      required: true,
    },
    totalMarks: {
      type: Number,
      required: true,
    },
    attempts: [
      {
        attemptDate: {
          type: Date,
          default: Date.now,
        },
        answers: [
          {
            questionIndex: Number,
            selectedOption: Number,
            isCorrect: Boolean,
          },
        ],
        score: Number,
        percentage: Number,
        timeTaken: Number, // in seconds
        topicsAnalysis: [
          {
            topic: String,
            correct: Number,
            total: Number,
            accuracy: Number,
          },
        ],
      },
    ],
    isPublic: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const MockTest = mongoose.model("MockTest", mockTestSchema);

export default MockTest;
