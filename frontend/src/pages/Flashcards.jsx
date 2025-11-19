import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CreditCard, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Card,
  Button,
  Modal,
  Input,
  EmptyState,
  LoadingSpinner,
} from "@/components/UI";
import { flashcardsAPI } from "@/utils/api";
import toast from "react-hot-toast";

export const Flashcards = () => {
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSet, setCurrentSet] = useState(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    fetchFlashcards();
  }, []);

  const fetchFlashcards = async () => {
    try {
      const response = await flashcardsAPI.getFlashcards();
      setFlashcards(response.data.data);
    } catch (error) {
      toast.error("Failed to fetch flashcards");
    } finally {
      setLoading(false);
    }
  };

  const nextCard = () => {
    setFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % currentSet.cards.length);
  };

  const prevCard = () => {
    setFlipped(false);
    setCurrentCardIndex(
      (prev) => (prev - 1 + currentSet.cards.length) % currentSet.cards.length
    );
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Flashcards</h1>
        {currentSet && (
          <Button variant="secondary" onClick={() => setCurrentSet(null)}>
            Back to Sets
          </Button>
        )}
      </div>

      {!currentSet ? (
        flashcards.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {flashcards.map((set, idx) => (
              <motion.div
                key={set._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card
                  hover
                  className="cursor-pointer"
                  onClick={() => {
                    setCurrentSet(set);
                    setCurrentCardIndex(0);
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <CreditCard className="text-purple-600" size={24} />
                    {set.aiGenerated && (
                      <span className="badge badge-info">AI</span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{set.subject}</h3>
                  <p className="text-gray-600 mb-3">{set.topic}</p>
                  <p className="text-sm text-gray-500">
                    {set.cards.length} cards
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={CreditCard}
            title="No flashcards yet"
            description="Create flashcards manually or generate them with AI"
          />
        )
      ) : (
        <div className="max-w-2xl mx-auto">
          <Card>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold">{currentSet.subject}</h2>
              <p className="text-gray-600">{currentSet.topic}</p>
              <p className="text-sm text-gray-500 mt-2">
                Card {currentCardIndex + 1} of {currentSet.cards.length}
              </p>
            </div>

            <motion.div
              className="relative h-64 cursor-pointer"
              onClick={() => setFlipped(!flipped)}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.6 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                className={`absolute inset-0 p-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl text-white flex items-center justify-center text-center ${
                  flipped ? "invisible" : "visible"
                }`}
              >
                <p className="text-2xl font-bold">
                  {currentSet.cards[currentCardIndex]?.question}
                </p>
              </div>
              <div
                className={`absolute inset-0 p-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl text-white flex items-center justify-center text-center ${
                  flipped ? "visible" : "invisible"
                }`}
                style={{ transform: "rotateY(180deg)" }}
              >
                <p className="text-xl">
                  {currentSet.cards[currentCardIndex]?.answer}
                </p>
              </div>
            </motion.div>

            <p className="text-center text-gray-500 text-sm mt-4">
              Click card to flip
            </p>

            <div className="flex justify-center gap-4 mt-6">
              <Button variant="secondary" icon={ChevronLeft} onClick={prevCard}>
                Previous
              </Button>
              <Button
                variant="secondary"
                icon={ChevronRight}
                onClick={nextCard}
              >
                Next
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
