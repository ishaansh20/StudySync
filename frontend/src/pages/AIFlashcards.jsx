import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, Sparkles, FileText } from "lucide-react";
import { Card, Button, Input, LoadingSpinner } from "@/components/UI";
import { aiAPI } from "@/utils/api";
import toast from "react-hot-toast";

export const AIFlashcards = () => {
  const [file, setFile] = useState(null);
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [generatedCards, setGeneratedCards] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
    } else {
      toast.error("Please select a PDF file");
    }
  };

  const handleGenerate = async () => {
    if (!file || !subject || !topic) {
      toast.error("Please fill all fields and upload a PDF");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("subject", subject);
    formData.append("topic", topic);

    try {
      const response = await aiAPI.generateFlashcards(formData);
      setGeneratedCards(response.data.data.flashcard);
      toast.success(`Generated ${response.data.data.totalCards} flashcards!`);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to generate flashcards"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">AI Flashcard Generator</h1>
        <p className="text-gray-600">
          Upload a PDF and let AI create flashcards for you
        </p>
      </div>

      <Card>
        <div className="space-y-4">
          <Input
            label="Subject"
            placeholder="e.g., Biology"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
          <Input
            label="Topic"
            placeholder="e.g., Cell Structure"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <div>
            <label className="label">Upload PDF</label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-purple-500 transition-colors cursor-pointer">
              <input
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="hidden"
                id="pdf-upload"
              />
              <label htmlFor="pdf-upload" className="cursor-pointer">
                <Upload size={48} className="mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 mb-2">
                  {file ? file.name : "Click to upload PDF"}
                </p>
                <p className="text-sm text-gray-500">Maximum file size: 10MB</p>
              </label>
            </div>
          </div>

          <Button
            variant="primary"
            className="w-full"
            icon={Sparkles}
            onClick={handleGenerate}
            loading={loading}
            disabled={!file || !subject || !topic}
          >
            Generate Flashcards with AI
          </Button>
        </div>
      </Card>

      {generatedCards && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <h2 className="text-xl font-bold mb-4">Generated Flashcards</h2>
            <p className="text-gray-600 mb-4">
              {generatedCards.cards.length} cards created for{" "}
              {generatedCards.subject} - {generatedCards.topic}
            </p>
            <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
              {generatedCards.cards.map((card, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-xl">
                  <p className="font-bold text-purple-700 mb-2">
                    Q: {card.question}
                  </p>
                  <p className="text-gray-700">A: {card.answer}</p>
                  <span
                    className={`badge mt-2 ${
                      card.difficulty === "easy"
                        ? "badge-success"
                        : card.difficulty === "hard"
                        ? "badge-error"
                        : "badge-warning"
                    }`}
                  >
                    {card.difficulty}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
};
