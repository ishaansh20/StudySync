import mongoose from "mongoose";

const flashcardSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    topic: {
      type: String,
      required: true,
    },
    cards: [
      {
        question: {
          type: String,
          required: true,
        },
        answer: {
          type: String,
          required: true,
        },
        difficulty: {
          type: String,
          enum: ["easy", "medium", "hard"],
          default: "medium",
        },
        mastered: {
          type: Boolean,
          default: false,
        },
        reviewCount: {
          type: Number,
          default: 0,
        },
        lastReviewed: {
          type: Date,
        },
      },
    ],
    aiGenerated: {
      type: Boolean,
      default: false,
    },
    sourceFile: {
      type: String, // filename if generated from PDF
      default: "",
    },
    tags: [String],
  },
  {
    timestamps: true,
  }
);

// Index for search
flashcardSchema.index({ user: 1, subject: 1, topic: 1 });

const Flashcard = mongoose.model("Flashcard", flashcardSchema);

export default Flashcard;
