import axios from "axios";

/**
 * AI Service for StudySync AI
 * Handles all AI-powered features using OpenAI API
 */

class AIService {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.model = process.env.OPENAI_MODEL || "gpt-3.5-turbo";
    this.baseURL = "https://api.openai.com/v1/chat/completions";
  }

  /**
   * Make API call to OpenAI
   * @param {Array} messages - Array of message objects
   * @param {number} maxTokens - Maximum tokens in response
   * @returns {Promise<string>} - AI response
   */
  async makeAPICall(messages, maxTokens = 1500) {
    try {
      const response = await axios.post(
        this.baseURL,
        {
          model: this.model,
          messages: messages,
          max_tokens: maxTokens,
          temperature: 0.7,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${this.apiKey}`,
          },
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error(
        "❌ OpenAI API Error:",
        error.response?.data || error.message
      );
      throw new Error("Failed to get AI response");
    }
  }

  /**
   * Analyze student weakness based on test results
   * @param {Object} testResults - Test scores and topics
   * @returns {Promise<Object>} - Weakness analysis with heatmap
   */
  async analyzeWeakness(testResults) {
    try {
      const { scores, topics, totalQuestions } = testResults;

      const prompt = `You are an educational AI assistant. Analyze the following student test results and identify weak areas.

Test Results:
${topics
  .map(
    (topic, index) =>
      `${topic}: ${scores[index]}/${totalQuestions[index]} correct`
  )
  .join("\n")}

Provide a detailed analysis in JSON format with:
1. weakTopics: Array of topics with difficulty levels (1-10)
2. recommendations: Array of study recommendations
3. heatmapData: Array of objects with topic and score percentage
4. overallAssessment: Brief overall performance summary

Response should be valid JSON only.`;

      const messages = [
        {
          role: "system",
          content:
            "You are an expert educational analyst. Provide responses in valid JSON format only.",
        },
        {
          role: "user",
          content: prompt,
        },
      ];

      const response = await this.makeAPICall(messages);

      // Parse JSON response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("Invalid JSON response from AI");
      }

      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      console.error("Error in analyzeWeakness:", error);

      // Fallback analysis if AI fails
      return this.getFallbackWeaknessAnalysis(testResults);
    }
  }

  /**
   * Fallback weakness analysis (rule-based)
   */
  getFallbackWeaknessAnalysis(testResults) {
    const { scores, topics, totalQuestions } = testResults;

    const weakTopics = topics
      .map((topic, index) => {
        const percentage = (scores[index] / totalQuestions[index]) * 100;
        const difficultyLevel = Math.max(
          1,
          Math.min(10, Math.round((100 - percentage) / 10))
        );

        return {
          topic,
          difficultyLevel,
          score: scores[index],
          total: totalQuestions[index],
          percentage: Math.round(percentage),
        };
      })
      .filter((item) => item.percentage < 70)
      .sort((a, b) => a.percentage - b.percentage);

    const heatmapData = topics.map((topic, index) => ({
      topic,
      score: Math.round((scores[index] / totalQuestions[index]) * 100),
    }));

    return {
      weakTopics,
      recommendations: [
        "Focus on topics with difficulty level 7 or higher",
        "Practice more questions on weak topics",
        "Review concepts before attempting practice tests",
      ],
      heatmapData,
      overallAssessment: `Performance analysis: ${weakTopics.length} weak areas identified`,
    };
  }

  /**
   * Generate personalized study plan
   * @param {Object} inputData - Study plan parameters
   * @returns {Promise<Object>} - Detailed study plan
   */
  async generateStudyPlan(inputData) {
    try {
      const {
        syllabus,
        weakTopics = [],
        examDate,
        hoursPerDay,
        studentPreferences = {},
      } = inputData;

      // Calculate days until exam
      const today = new Date();
      const exam = new Date(examDate);
      const daysAvailable = Math.ceil((exam - today) / (1000 * 60 * 60 * 24));

      if (daysAvailable <= 0) {
        throw new Error("Exam date must be in the future");
      }

      const prompt = `You are an expert study planner. Create a detailed study plan.

Parameters:
- Syllabus: ${syllabus}
- Weak Topics: ${weakTopics.map((t) => t.topic || t).join(", ")}
- Days Available: ${daysAvailable}
- Hours per Day: ${hoursPerDay}
- Learning Style: ${studentPreferences.studyMode || "visual"}

Generate a comprehensive study plan in JSON format with:
1. dailySchedule: Array of objects for each day with:
   - day: number
   - date: ISO date string
   - topics: array of topics to cover
   - hours: number
   - intensity: 'light', 'moderate', or 'intensive'
   - tasks: array of specific tasks
2. weeklyGoals: Array of weekly objectives
3. revisionDays: Array of days reserved for revision
4. tips: Array of study tips

Focus more time on weak topics. Include regular revision. Make it realistic and achievable.
Response should be valid JSON only.`;

      const messages = [
        {
          role: "system",
          content:
            "You are an expert educational planner. Provide responses in valid JSON format only.",
        },
        {
          role: "user",
          content: prompt,
        },
      ];

      const response = await this.makeAPICall(messages, 2000);

      // Parse JSON response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("Invalid JSON response from AI");
      }

      const plan = JSON.parse(jsonMatch[0]);

      return {
        ...plan,
        totalDays: daysAvailable,
        hoursPerDay,
        generatedAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error("Error in generateStudyPlan:", error);

      // Fallback plan generation
      return this.getFallbackStudyPlan(inputData);
    }
  }

  /**
   * Fallback study plan generation (rule-based)
   */
  getFallbackStudyPlan(inputData) {
    const { syllabus, weakTopics = [], examDate, hoursPerDay } = inputData;

    const today = new Date();
    const exam = new Date(examDate);
    const daysAvailable = Math.ceil((exam - today) / (1000 * 60 * 60 * 24));

    const syllabusTopics = syllabus.split(",").map((t) => t.trim());
    const dailySchedule = [];

    for (let i = 0; i < daysAvailable; i++) {
      const currentDate = new Date(today);
      currentDate.setDate(currentDate.getDate() + i);

      const topicsForDay = syllabusTopics.slice(
        (i * 2) % syllabusTopics.length,
        (i * 2 + 2) % syllabusTopics.length || syllabusTopics.length
      );

      dailySchedule.push({
        day: i + 1,
        date: currentDate.toISOString(),
        topics: topicsForDay,
        hours: hoursPerDay,
        intensity: i % 7 === 6 ? "light" : "moderate",
        tasks: [
          `Study ${topicsForDay[0]}`,
          `Practice problems on ${topicsForDay[1] || topicsForDay[0]}`,
          "Review notes",
        ],
      });
    }

    return {
      dailySchedule,
      totalDays: daysAvailable,
      hoursPerDay,
      weeklyGoals: ["Complete assigned topics", "Practice regularly"],
      revisionDays: [7, 14, 21, daysAvailable - 1],
      tips: [
        "Study weak topics first",
        "Take regular breaks",
        "Practice with mock tests",
      ],
      generatedAt: new Date().toISOString(),
    };
  }

  /**
   * Generate flashcards from extracted text
   * @param {string} extractedText - Text from PDF/document
   * @param {string} subject - Subject name
   * @param {string} topic - Topic name
   * @returns {Promise<Object>} - Generated flashcards
   */
  async generateFlashcards(extractedText, subject, topic) {
    try {
      // Check if API key is configured
      if (!this.apiKey || this.apiKey === "your-openai-api-key-here") {
        console.log(
          "⚠️  OpenAI API key not configured. Using fallback flashcard generation."
        );
        return this.getFallbackFlashcards(extractedText, subject, topic);
      }

      if (!extractedText || extractedText.length < 50) {
        throw new Error("Insufficient content to generate flashcards");
      }

      // Limit text length to avoid token limits
      const textToProcess = extractedText.substring(0, 3000);

      const prompt = `You are an expert educator. Create educational flashcards from the following content.

Subject: ${subject}
Topic: ${topic}

Content:
${textToProcess}

Generate 10-15 high-quality flashcards in JSON format:
{
  "cards": [
    {
      "question": "Clear, specific question",
      "answer": "Concise, accurate answer",
      "difficulty": "easy" | "medium" | "hard"
    }
  ]
}

Focus on key concepts, definitions, and important facts.
Response should be valid JSON only.`;

      const messages = [
        {
          role: "system",
          content:
            "You are an expert educator creating study materials. Provide responses in valid JSON format only.",
        },
        {
          role: "user",
          content: prompt,
        },
      ];

      const response = await this.makeAPICall(messages, 2000);

      // Parse JSON response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("Invalid JSON response from AI");
      }

      const result = JSON.parse(jsonMatch[0]);

      return {
        cards: result.cards || [],
        subject,
        topic,
        generatedAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error("Error in generateFlashcards:", error);

      // Fallback flashcard generation
      return this.getFallbackFlashcards(subject, topic);
    }
  }

  /**
   * Fallback flashcard generation (rule-based, using extracted text)
   */
  getFallbackFlashcards(extractedText, subject, topic) {
    // Extract sentences from the text
    const sentences = extractedText
      .split(/[.!?]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 20 && s.length < 200);

    // Generate cards from sentences
    const cards = [];
    const maxCards = Math.min(10, sentences.length);

    for (let i = 0; i < maxCards; i++) {
      const sentence = sentences[i];
      const words = sentence.split(" ");

      if (words.length > 5) {
        // Extract key terms (words longer than 5 chars)
        const keyTerms = words.filter((w) => w.length > 5);
        const keyTerm =
          keyTerms[Math.floor(Math.random() * keyTerms.length)] || words[0];

        cards.push({
          question: `What is explained about "${keyTerm}" in ${topic}?`,
          answer: sentence,
          difficulty: i < 3 ? "easy" : i < 7 ? "medium" : "hard",
        });
      }
    }

    // Add default cards if not enough content
    if (cards.length < 5) {
      cards.push(
        {
          question: `What is the main concept of ${topic}?`,
          answer: `${topic} is a key concept in ${subject} that requires further study.`,
          difficulty: "medium",
        },
        {
          question: `Why is ${topic} important in ${subject}?`,
          answer: `${topic} forms the foundation for understanding advanced concepts.`,
          difficulty: "medium",
        },
        {
          question: `Define ${topic} in the context of ${subject}.`,
          answer: `${topic} refers to fundamental principles covered in this study material.`,
          difficulty: "easy",
        },
        {
          question: `How does ${topic} relate to other concepts in ${subject}?`,
          answer: `${topic} is interconnected with various other topics and builds upon foundational knowledge.`,
          difficulty: "hard",
        },
        {
          question: `What are the key applications of ${topic}?`,
          answer: `Understanding ${topic} helps in solving practical problems in ${subject}.`,
          difficulty: "medium",
        }
      );
    }

    return {
      cards: cards.slice(0, 10),
      subject,
      topic,
      generatedAt: new Date().toISOString(),
      note: "Flashcards generated from PDF content. OpenAI API not configured.",
    };
  }

  /**
   * Generate mock test questions
   * @param {Object} params - Test parameters
   * @returns {Promise<Object>} - Generated questions
   */
  async generateMockTest(params) {
    try {
      const {
        subject,
        topics,
        numberOfQuestions = 10,
        difficulty = "medium",
      } = params;

      const prompt = `You are an expert educator. Create a mock test with multiple-choice questions.

Subject: ${subject}
Topics: ${topics.join(", ")}
Number of Questions: ${numberOfQuestions}
Difficulty: ${difficulty}

Generate questions in JSON format:
{
  "questions": [
    {
      "question": "Question text",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "correctAnswer": 0,
      "topic": "Topic name",
      "difficulty": "easy" | "medium" | "hard"
    }
  ]
}

Response should be valid JSON only.`;

      const messages = [
        {
          role: "system",
          content:
            "You are an expert test creator. Provide responses in valid JSON format only.",
        },
        {
          role: "user",
          content: prompt,
        },
      ];

      const response = await this.makeAPICall(messages, 2000);

      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("Invalid JSON response from AI");
      }

      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      console.error("Error in generateMockTest:", error);
      throw error;
    }
  }
}

// Export singleton instance
const aiService = new AIService();
export default aiService;
