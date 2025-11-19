import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Plus, Play, Trash2, Edit } from "lucide-react";
import {
  Card,
  Button,
  EmptyState,
  LoadingSpinner,
  Input,
  Textarea,
  Modal,
} from "@/components/UI";
import { mockTestsAPI } from "@/utils/api";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

export const MockTests = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    duration: 30,
    questions: [],
  });
  const [currentQuestion, setCurrentQuestion] = useState({
    question: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    marks: 1,
  });

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    try {
      const response = await mockTestsAPI.getMockTests();
      setTests(response.data.data);
    } catch (error) {
      toast.error("Failed to fetch mock tests");
    } finally {
      setLoading(false);
    }
  };

  const handleAddQuestion = () => {
    if (!currentQuestion.question.trim()) {
      toast.error("Please enter a question");
      return;
    }
    if (currentQuestion.options.some((opt) => !opt.trim())) {
      toast.error("Please fill all options");
      return;
    }

    setFormData({
      ...formData,
      questions: [...formData.questions, { ...currentQuestion }],
    });

    // Reset question form
    setCurrentQuestion({
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      marks: 1,
    });

    toast.success("Question added!");
  };

  const handleRemoveQuestion = (index) => {
    setFormData({
      ...formData,
      questions: formData.questions.filter((_, i) => i !== index),
    });
  };

  const handleCreateTest = async () => {
    if (!formData.title || !formData.subject) {
      toast.error("Please fill title and subject");
      return;
    }
    if (formData.questions.length === 0) {
      toast.error("Please add at least one question");
      return;
    }

    try {
      const totalMarks = formData.questions.reduce(
        (sum, q) => sum + q.marks,
        0
      );
      await mockTestsAPI.createMockTest({
        ...formData,
        totalMarks,
      });

      toast.success("Mock test created successfully!");
      setShowCreateModal(false);
      setFormData({
        title: "",
        subject: "",
        duration: 30,
        questions: [],
      });
      fetchTests();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create test");
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Mock Tests</h1>
          <p className="text-gray-600">Practice and assess your knowledge</p>
        </div>
        <Button
          variant="primary"
          icon={Plus}
          onClick={() => setShowCreateModal(true)}
        >
          Create Test
        </Button>
      </div>

      {tests.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tests.map((test, idx) => (
            <motion.div
              key={test._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card>
                <div className="flex items-start justify-between mb-3">
                  <FileText className="text-purple-600" size={24} />
                  <span className="badge badge-info">{test.subject}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{test.title}</h3>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <p>Questions: {test.questions.length}</p>
                  <p>Duration: {test.duration} min</p>
                  <p>Total Marks: {test.totalMarks}</p>
                  <p>Attempts: {test.attempts.length}</p>
                </div>
                <Button variant="primary" className="w-full" icon={Play}>
                  Start Test
                </Button>
                {test.attempts.length > 0 && (
                  <div className="mt-3 p-3 bg-green-50 rounded-lg">
                    <p className="text-sm font-medium text-green-700">
                      Last Score:{" "}
                      {test.attempts[test.attempts.length - 1].percentage}%
                    </p>
                  </div>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={FileText}
          title="No mock tests available"
          description="Generate tests with AI or create them manually"
        />
      )}

      {/* Create Test Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create Mock Test"
      >
        <div className="space-y-4">
          <Input
            label="Test Title"
            placeholder="e.g., Biology Chapter 5 Test"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />

          <Input
            label="Subject"
            placeholder="e.g., Biology"
            value={formData.subject}
            onChange={(e) =>
              setFormData({ ...formData, subject: e.target.value })
            }
          />

          <Input
            label="Duration (minutes)"
            type="number"
            value={formData.duration}
            onChange={(e) =>
              setFormData({ ...formData, duration: parseInt(e.target.value) })
            }
          />

          <div className="border-t pt-4">
            <h3 className="font-bold mb-3">
              Add Questions ({formData.questions.length})
            </h3>

            <Textarea
              label="Question"
              placeholder="Enter your question"
              value={currentQuestion.question}
              onChange={(e) =>
                setCurrentQuestion({
                  ...currentQuestion,
                  question: e.target.value,
                })
              }
            />

            <div className="space-y-2 mt-3">
              {currentQuestion.options.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="correctAnswer"
                    checked={currentQuestion.correctAnswer === idx}
                    onChange={() =>
                      setCurrentQuestion({
                        ...currentQuestion,
                        correctAnswer: idx,
                      })
                    }
                    className="w-4 h-4 text-purple-600"
                  />
                  <Input
                    placeholder={`Option ${idx + 1}`}
                    value={opt}
                    onChange={(e) => {
                      const newOptions = [...currentQuestion.options];
                      newOptions[idx] = e.target.value;
                      setCurrentQuestion({
                        ...currentQuestion,
                        options: newOptions,
                      });
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-2 mt-3">
              <Input
                label="Marks"
                type="number"
                min="1"
                value={currentQuestion.marks}
                onChange={(e) =>
                  setCurrentQuestion({
                    ...currentQuestion,
                    marks: parseInt(e.target.value),
                  })
                }
                className="w-24"
              />
              <Button
                variant="secondary"
                onClick={handleAddQuestion}
                className="mt-6"
              >
                Add Question
              </Button>
            </div>
          </div>

          {/* Questions List */}
          {formData.questions.length > 0 && (
            <div className="border-t pt-4">
              <h4 className="font-bold mb-2">Added Questions:</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {formData.questions.map((q, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-sm">
                        Q{idx + 1}: {q.question}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        Correct: {q.options[q.correctAnswer]} | Marks: {q.marks}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRemoveQuestion(idx)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-2 pt-4">
            <Button
              variant="primary"
              onClick={handleCreateTest}
              disabled={formData.questions.length === 0}
              className="flex-1"
            >
              Create Test
            </Button>
            <Button
              variant="secondary"
              onClick={() => setShowCreateModal(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
