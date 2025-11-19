import { useState, useEffect } from "react";
import { usePomodoroStore } from "../store";

/**
 * Custom hook for Pomodoro timer logic
 */
export const usePomodoro = () => {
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
    tick,
  } = usePomodoroStore();

  const [notification, setNotification] = useState(null);

  useEffect(() => {
    let interval = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        tick();
      }, 1000);
    } else if (timeLeft === 0) {
      // Timer completed
      const message =
        mode === "focus"
          ? "🎉 Focus session completed! Time for a break."
          : "✨ Break is over! Ready for another focus session?";

      setNotification(message);

      // Play sound notification (optional)
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("StudySync AI", { body: message });
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, tick, mode]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const requestNotificationPermission = async () => {
    if ("Notification" in window && Notification.permission === "default") {
      await Notification.requestPermission();
    }
  };

  return {
    focusTime,
    breakTime,
    isActive,
    timeLeft,
    mode,
    sessionsCompleted,
    notification,
    setFocusTime,
    setBreakTime,
    startTimer,
    pauseTimer,
    resetTimer,
    formatTime,
    requestNotificationPermission,
    clearNotification: () => setNotification(null),
  };
};
