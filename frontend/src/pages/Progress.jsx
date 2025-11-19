import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Clock, Target, Zap } from "lucide-react";
import { Card, LoadingSpinner } from "@/components/UI";
import { progressAPI } from "@/utils/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { formatMinutes } from "@/utils/helpers";

export const Progress = () => {
  const [loading, setLoading] = useState(true);
  const [weeklyStats, setWeeklyStats] = useState(null);

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const response = await progressAPI.getWeeklyStats();
      setWeeklyStats(response.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  const chartData =
    weeklyStats?.dailyProgress?.map((p) => ({
      date: new Date(p.date).toLocaleDateString("en-US", { weekday: "short" }),
      minutes: p.studyStats.totalMinutes || 0,
      tasks: p.studyStats.tasksCompleted || 0,
    })) || [];

  const COLORS = ["#a855f7", "#ec4899", "#3b82f6", "#10b981"];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Progress Tracking</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            title: "Total Study Time",
            value: formatMinutes(weeklyStats?.summary?.totalMinutes || 0),
            icon: Clock,
            color: "from-purple-500 to-purple-700",
          },
          {
            title: "Tasks Completed",
            value: weeklyStats?.summary?.totalTasks || 0,
            icon: Target,
            color: "from-pink-500 to-rose-600",
          },
          {
            title: "Pomodoro Sessions",
            value: weeklyStats?.summary?.totalPomodoros || 0,
            icon: Zap,
            color: "from-blue-500 to-cyan-600",
          },
          {
            title: "Avg/Day",
            value: formatMinutes(
              weeklyStats?.summary?.averageMinutesPerDay || 0
            ),
            icon: TrendingUp,
            color: "from-green-500 to-emerald-600",
          },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card gradient={stat.color} className="text-white">
              <stat.icon size={24} className="mb-2" />
              <p className="text-3xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm opacity-90">{stat.title}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card>
        <h2 className="text-xl font-bold mb-4">Weekly Study Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="minutes" fill="#a855f7" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <h2 className="text-xl font-bold mb-4">Weekly Tasks Completed</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="tasks" fill="#ec4899" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};
