import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Planner from "./models/Planner.js";
import Progress from "./models/Progress.js";
import Flashcard from "./models/Flashcard.js";
import MockTest from "./models/MockTest.js";
import StudyPlan from "./models/StudyPlan.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Check if demo user already exists
    let demoUser = await User.findOne({ email: "demo@studysync.com" });

    if (demoUser) {
      console.log("⚠️  Demo user already exists. Cleaning old data...");
      // Clean up existing demo user's data
      await Planner.deleteMany({ user: demoUser._id });
      await Progress.deleteMany({ user: demoUser._id });
      await Flashcard.deleteMany({ user: demoUser._id });
      await MockTest.deleteMany({ user: demoUser._id });
      await StudyPlan.deleteMany({ user: demoUser._id });
    } else {
      // Create demo user
      demoUser = await User.create({
        name: "Demo User",
        email: "demo@studysync.com",
        password: "demo123",
        preferences: {
          studyHoursPerDay: 5,
          studyMode: "visual",
          focusAreas: ["Mathematics", "Physics", "Chemistry"],
        },
      });
      console.log("✅ Created demo user");
    }

    // Create progress data for the last 7 days
    const progressData = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      progressData.push({
        user: demoUser._id,
        date: date,
        studyMinutes: Math.floor(Math.random() * 120) + 60, // 60-180 minutes
        tasksCompleted: Math.floor(Math.random() * 5) + 3, // 3-8 tasks
        focusScore: Math.floor(Math.random() * 30) + 70, // 70-100
        subjects: [
          { name: "Mathematics", minutes: Math.floor(Math.random() * 60) + 30 },
          { name: "Physics", minutes: Math.floor(Math.random() * 60) + 20 },
          { name: "Chemistry", minutes: Math.floor(Math.random() * 40) + 15 },
        ],
      });
    }

    await Progress.insertMany(progressData);
    console.log("✅ Created 7 days of progress data");

    // Create planner entries for today and tomorrow
    const plannerData = [
      {
        user: demoUser._id,
        date: new Date(),
        tasks: [
          {
            title: "Complete Math Chapter 5",
            subject: "Mathematics",
            completed: true,
            priority: "high",
          },
          {
            title: "Physics Practice Problems",
            subject: "Physics",
            completed: true,
            priority: "medium",
          },
          {
            title: "Chemistry Lab Report",
            subject: "Chemistry",
            completed: false,
            priority: "high",
          },
          {
            title: "Review Biology Notes",
            subject: "Biology",
            completed: false,
            priority: "low",
          },
        ],
      },
      {
        user: demoUser._id,
        date: new Date(today.getTime() + 24 * 60 * 60 * 1000),
        tasks: [
          {
            title: "Math Mock Test",
            subject: "Mathematics",
            completed: false,
            priority: "high",
          },
          {
            title: "Physics Revision",
            subject: "Physics",
            completed: false,
            priority: "medium",
          },
          {
            title: "Chemistry Formula Practice",
            subject: "Chemistry",
            completed: false,
            priority: "medium",
          },
        ],
      },
    ];

    await Planner.insertMany(plannerData);
    console.log("✅ Created planner entries");

    // Create flashcards
    const flashcardSets = [
      {
        user: demoUser._id,
        subject: "Mathematics",
        topic: "Calculus - Derivatives",
        cards: [
          {
            question: "What is the derivative of x²?",
            answer: "2x",
            difficulty: "easy",
          },
          {
            question: "What is the chain rule?",
            answer: "If y = f(g(x)), then dy/dx = f'(g(x)) × g'(x)",
            difficulty: "medium",
          },
          {
            question: "What is the derivative of sin(x)?",
            answer: "cos(x)",
            difficulty: "easy",
          },
        ],
        aiGenerated: false,
      },
      {
        user: demoUser._id,
        subject: "Physics",
        topic: "Mechanics - Newton's Laws",
        cards: [
          {
            question: "State Newton's First Law",
            answer:
              "An object at rest stays at rest, and an object in motion stays in motion unless acted upon by an external force.",
            difficulty: "easy",
          },
          {
            question: "What is the formula for Newton's Second Law?",
            answer: "F = ma (Force = mass × acceleration)",
            difficulty: "medium",
          },
        ],
        aiGenerated: false,
      },
    ];

    await Flashcard.insertMany(flashcardSets);
    console.log("✅ Created flashcard sets");

    // Create mock tests
    const mockTests = [
      {
        user: demoUser._id,
        title: "Mathematics - Algebra Quiz",
        subject: "Mathematics",
        questions: [
          {
            question: "Solve for x: 2x + 5 = 15",
            options: ["5", "10", "15", "20"],
            correctAnswer: 0,
            topic: "Algebra",
            difficulty: "easy",
          },
          {
            question: "What is the value of (a + b)²?",
            options: ["a² + b²", "a² + 2ab + b²", "a² - b²", "2a + 2b"],
            correctAnswer: 1,
            topic: "Algebra",
            difficulty: "medium",
          },
          {
            question: "Simplify: 3x + 2x",
            options: ["5x", "5x²", "6x", "x⁵"],
            correctAnswer: 0,
            topic: "Algebra",
            difficulty: "easy",
          },
        ],
        duration: 30,
        totalMarks: 5,
        attempts: [
          {
            attemptDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            answers: [
              { questionIndex: 0, selectedOption: 0, isCorrect: true },
              { questionIndex: 1, selectedOption: 1, isCorrect: true },
              { questionIndex: 2, selectedOption: 0, isCorrect: true },
            ],
            score: 5,
            percentage: 100,
            timeTaken: 900,
          },
        ],
      },
      {
        user: demoUser._id,
        title: "Physics - Motion Quiz",
        subject: "Physics",
        questions: [
          {
            question: "What is the SI unit of force?",
            options: ["Joule", "Newton", "Watt", "Pascal"],
            correctAnswer: 1,
            topic: "Units and Measurements",
            difficulty: "easy",
          },
          {
            question: "Acceleration is the rate of change of?",
            options: ["Position", "Velocity", "Force", "Energy"],
            correctAnswer: 1,
            topic: "Motion",
            difficulty: "medium",
          },
        ],
        duration: 20,
        totalMarks: 2,
        attempts: [
          {
            attemptDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
            answers: [
              { questionIndex: 0, selectedOption: 1, isCorrect: true },
              { questionIndex: 1, selectedOption: 0, isCorrect: false },
            ],
            score: 1,
            percentage: 50,
            timeTaken: 600,
          },
        ],
      },
    ];

    await MockTest.insertMany(mockTests);
    console.log("✅ Created mock tests with attempts");

    // Create study plan
    const examDate = new Date();
    examDate.setDate(examDate.getDate() + 30); // Exam in 30 days

    const studyPlan = {
      user: demoUser._id,
      title: "JEE Mains Preparation",
      syllabus: "Mathematics, Physics, Chemistry",
      examDate: examDate,
      weakTopics: [
        { topic: "Calculus", difficultyLevel: 7 },
        { topic: "Thermodynamics", difficultyLevel: 8 },
        { topic: "Organic Chemistry", difficultyLevel: 9 },
      ],
      dailySchedule: Array.from({ length: 30 }, (_, i) => ({
        day: i + 1,
        date: new Date(today.getTime() + i * 24 * 60 * 60 * 1000),
        topics:
          i % 3 === 0
            ? ["Mathematics"]
            : i % 3 === 1
            ? ["Physics"]
            : ["Chemistry"],
        hours: 5,
        intensity: i % 7 === 6 ? "light" : "moderate",
      })),
      totalDays: 30,
      hoursPerDay: 5,
    };

    await StudyPlan.create(studyPlan);
    console.log("✅ Created study plan");

    console.log("\n🎉 Database seeded successfully!");
    console.log("\n📝 Demo User Credentials:");
    console.log("   Email: demo@studysync.com");
    console.log("   Password: demo123");
    console.log("\n✨ Sample data includes:");
    console.log("   - 7 days of progress tracking");
    console.log("   - Daily planner with tasks");
    console.log("   - 2 flashcard sets");
    console.log("   - 2 mock tests with attempts");
    console.log("   - 30-day study plan");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
