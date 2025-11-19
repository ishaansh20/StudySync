import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, Settings } from "lucide-react";
import { Card, Button, Modal, Input } from "@/components/UI";
import { usePomodoro } from "@/hooks/usePomodoro";

export const Pomodoro = () => {
  const {
    focusTime,
    breakTime,
    isActive,
    timeLeft,
    mode,
    sessionsCompleted,
    setFocusTime,
    setBreakTime,
    startTimer,
    pauseTimer,
    resetTimer,
    formatTime,
  } = usePomodoro();

  const [showSettings, setShowSettings] = useState(false);
  const [newFocusTime, setNewFocusTime] = useState(focusTime);
  const [newBreakTime, setNewBreakTime] = useState(breakTime);

  const saveSettings = () => {
    setFocusTime(newFocusTime);
    setBreakTime(newBreakTime);
    setShowSettings(false);
    resetTimer();
  };

  const progress =
    mode === "focus"
      ? ((focusTime * 60 - timeLeft) / (focusTime * 60)) * 100
      : ((breakTime * 60 - timeLeft) / (breakTime * 60)) * 100;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Pomodoro Timer</h1>
        <Button
          variant="ghost"
          icon={Settings}
          onClick={() => setShowSettings(true)}
        >
          Settings
        </Button>
      </div>

      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
        <Card className="text-center">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-medium">
              {mode === "focus" ? "🎯 Focus Time" : "☕ Break Time"}
            </span>
          </div>

          {/* Circular Progress */}
          <div className="relative w-64 h-64 mx-auto mb-8">
            <svg className="transform -rotate-90 w-64 h-64">
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke="#e5e7eb"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke="url(#gradient)"
                strokeWidth="8"
                fill="none"
                strokeDasharray={2 * Math.PI * 120}
                strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)}
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-6xl font-bold text-gradient">
                {formatTime(timeLeft)}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              icon={isActive ? Pause : Play}
              onClick={isActive ? pauseTimer : startTimer}
            >
              {isActive ? "Pause" : "Start"}
            </Button>
            <Button
              variant="secondary"
              size="lg"
              icon={RotateCcw}
              onClick={resetTimer}
            >
              Reset
            </Button>
          </div>

          <div className="mt-6 text-gray-600">
            <p>
              Sessions completed today:{" "}
              <span className="font-bold text-purple-600">
                {sessionsCompleted}
              </span>
            </p>
          </div>
        </Card>
      </motion.div>

      {/* Settings Modal */}
      <Modal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        title="Timer Settings"
      >
        <div className="space-y-4">
          <div>
            <label className="label">Focus Time (minutes)</label>
            <input
              type="number"
              className="input"
              value={newFocusTime}
              onChange={(e) => setNewFocusTime(parseInt(e.target.value))}
              min="1"
              max="60"
            />
          </div>
          <div>
            <label className="label">Break Time (minutes)</label>
            <input
              type="number"
              className="input"
              value={newBreakTime}
              onChange={(e) => setNewBreakTime(parseInt(e.target.value))}
              min="1"
              max="30"
            />
          </div>
          <Button variant="primary" className="w-full" onClick={saveSettings}>
            Save Settings
          </Button>
        </div>
      </Modal>
    </div>
  );
};
