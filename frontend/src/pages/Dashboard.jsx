import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Calendar,
  TrendingUp,
  Clock,
  Target,
  Zap,
  BookOpen,
  Award,
} from "lucide-react";
import { Card, Button, LoadingSpinner } from "@/components/UI";
import { useAuth } from "@/hooks/useAuth";
import { progressAPI, plannerAPI } from "@/utils/api";
import { getGreeting, formatDate, daysUntil } from "@/utils/helpers";
import { Link } from "react-router-dom";

export const Dashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [todayPlanner, setTodayPlanner] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch weekly stats
      const statsResponse = await progressAPI.getWeeklyStats();
      setStats(statsResponse.data.data);

      // Fetch today's planner
      const today = new Date().toISOString().split("T")[0];
      const plannerResponse = await plannerAPI.getPlanner(today);
      if (plannerResponse.data.data.length > 0) {
        setTodayPlanner(plannerResponse.data.data[0]);
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      // Don't set error for 401 - let the interceptor handle it
      if (error.response?.status !== 401) {
        setError("Failed to load dashboard data");
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const quickStats = [
    {
      title: "Study Time (Week)",
      value: stats?.summary?.totalMinutes
        ? `${Math.floor(stats.summary.totalMinutes / 60)}h`
        : "0h",
      icon: Clock,
      color: "from-purple-500 to-purple-700",
    },
    {
      title: "Tasks Completed",
      value: stats?.summary?.totalTasks || 0,
      icon: Target,
      color: "from-pink-500 to-rose-600",
    },
    {
      title: "Pomodoro Sessions",
      value: stats?.summary?.totalPomodoros || 0,
      icon: Zap,
      color: "from-blue-500 to-cyan-600",
    },
    {
      title: "Days Active",
      value: `${stats?.summary?.daysActive || 0}/7`,
      icon: Award,
      color: "from-green-500 to-emerald-600",
    },
  ];

  const todayTasks = todayPlanner?.tasks || [];
  const completedTasks = todayTasks.filter((t) => t.completed).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-2">
          {getGreeting()}, {user?.name?.split(" ")[0]}! 👋
        </h1>
        <p className="text-gray-600">
          {formatDate(new Date(), "full")} • Let's make today productive!
        </p>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card gradient={stat.color} className="text-white" hover={false}>
              <div className="flex items-center justify-between mb-2">
                <stat.icon size={24} className="opacity-80" />
              </div>
              <p className="text-3xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm opacity-90">{stat.title}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Today's Overview */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's Tasks */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="text-purple-600" size={24} />
                <h2 className="text-xl font-bold">Today's Schedule</h2>
              </div>
              <Link to="/planner">
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </Link>
            </div>

            {todayTasks.length > 0 ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <span>
                    {completedTasks} of {todayTasks.length} completed
                  </span>
                  <span>
                    {Math.round((completedTasks / todayTasks.length) * 100)}%
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full mb-4">
                  <div
                    className="h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full transition-all duration-500"
                    style={{
                      width: `${(completedTasks / todayTasks.length) * 100}%`,
                    }}
                  />
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
                  {todayTasks.map((task, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        task.completed
                          ? "bg-green-50 border-green-200"
                          : "bg-white border-gray-200"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            task.completed
                              ? "bg-green-500 border-green-500"
                              : "border-gray-300"
                          }`}
                        >
                          {task.completed && (
                            <svg
                              className="w-3 h-3 text-white"
                              fill="none"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path d="M5 13l4 4L19 7"></path>
                            </svg>
                          )}
                        </div>
                        <div className="flex-1">
                          <p
                            className={`font-medium ${
                              task.completed
                                ? "line-through text-gray-500"
                                : "text-gray-900"
                            }`}
                          >
                            {task.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-gray-500">
                              {task.subject}
                            </span>
                            {task.timeSlot && (
                              <>
                                <span className="text-xs text-gray-400">•</span>
                                <span className="text-xs text-gray-500">
                                  {task.timeSlot.start} - {task.timeSlot.end}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Calendar size={48} className="mx-auto mb-2 opacity-50" />
                <p>No tasks scheduled for today</p>
                <Link to="/planner">
                  <Button variant="primary" size="sm" className="mt-4">
                    Create Schedule
                  </Button>
                </Link>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Zap className="text-purple-600" size={24} />
              Quick Actions
            </h2>
            <div className="space-y-2">
              <Link to="/ai-flashcards">
                <Button variant="secondary" className="w-full justify-start">
                  <Brain size={18} />
                  Generate Flashcards
                </Button>
              </Link>
              <Link to="/mock-tests">
                <Button variant="secondary" className="w-full justify-start">
                  <BookOpen size={18} />
                  Take Mock Test
                </Button>
              </Link>
              <Link to="/pomodoro">
                <Button variant="secondary" className="w-full justify-start">
                  <Clock size={18} />
                  Start Pomodoro
                </Button>
              </Link>
              <Link to="/progress">
                <Button variant="secondary" className="w-full justify-start">
                  <TrendingUp size={18} />
                  View Progress
                </Button>
              </Link>
            </div>
          </Card>

          {/* Study Streak */}
          <Card className="mt-4">
            <h3 className="font-bold mb-3">🔥 Study Streak</h3>
            <p className="text-3xl font-bold text-gradient mb-2">
              {stats?.summary?.daysActive || 0} days
            </p>
            <p className="text-sm text-gray-600">
              Keep it up! You're doing great.
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
