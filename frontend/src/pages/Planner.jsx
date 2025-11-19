import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Calendar as CalendarIcon,
  Plus,
  Edit,
  Trash2,
  Check,
} from "lucide-react";
import {
  Card,
  Button,
  Modal,
  Input,
  LoadingSpinner,
  EmptyState,
} from "@/components/UI";
import { plannerAPI } from "@/utils/api";
import { formatDate } from "@/utils/helpers";
import toast from "react-hot-toast";

export const Planner = () => {
  const [planners, setPlanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    subject: "",
    duration: 30,
    priority: "medium",
    timeSlot: { start: "", end: "" },
  });

  useEffect(() => {
    fetchPlanner();
  }, [selectedDate]);

  const fetchPlanner = async () => {
    try {
      setLoading(true);
      const dateStr = selectedDate.toISOString().split("T")[0];
      const response = await plannerAPI.getPlanner(dateStr);
      setPlanners(response.data.data);
    } catch (error) {
      toast.error("Failed to fetch planner");
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async () => {
    try {
      const dateStr = selectedDate.toISOString().split("T")[0];

      if (planners.length > 0) {
        // Update existing planner
        const planner = planners[0];
        const updatedTasks = [
          ...planner.tasks,
          { ...newTask, completed: false },
        ];
        await plannerAPI.updatePlanner(planner._id, { tasks: updatedTasks });
      } else {
        // Create new planner
        await plannerAPI.createPlanner({
          date: dateStr,
          tasks: [{ ...newTask, completed: false }],
        });
      }

      toast.success("Task added successfully!");
      setShowModal(false);
      setNewTask({
        title: "",
        subject: "",
        duration: 30,
        priority: "medium",
        timeSlot: { start: "", end: "" },
      });
      fetchPlanner();
    } catch (error) {
      toast.error("Failed to add task");
    }
  };

  const toggleTaskComplete = async (taskIndex) => {
    try {
      const planner = planners[0];
      const updatedTasks = planner.tasks.map((task, idx) =>
        idx === taskIndex ? { ...task, completed: !task.completed } : task
      );
      await plannerAPI.updatePlanner(planner._id, { tasks: updatedTasks });
      fetchPlanner();
    } catch (error) {
      toast.error("Failed to update task");
    }
  };

  const currentPlanner = planners[0];
  const tasks = currentPlanner?.tasks || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Daily Planner</h1>
          <p className="text-gray-600">{formatDate(selectedDate, "full")}</p>
        </div>
        <Button
          variant="primary"
          icon={Plus}
          onClick={() => setShowModal(true)}
        >
          Add Task
        </Button>
      </div>

      {/* Date Selector */}
      <Card>
        <div className="flex items-center gap-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              const newDate = new Date(selectedDate);
              newDate.setDate(newDate.getDate() - 1);
              setSelectedDate(newDate);
            }}
          >
            ← Previous
          </Button>
          <input
            type="date"
            value={selectedDate.toISOString().split("T")[0]}
            onChange={(e) => setSelectedDate(new Date(e.target.value))}
            className="input"
          />
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              const newDate = new Date(selectedDate);
              newDate.setDate(newDate.getDate() + 1);
              setSelectedDate(newDate);
            }}
          >
            Next →
          </Button>
        </div>
      </Card>

      {/* Tasks List */}
      {loading ? (
        <LoadingSpinner />
      ) : tasks.length > 0 ? (
        <div className="grid gap-4">
          {tasks.map((task, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className={task.completed ? "bg-green-50" : ""}>
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => toggleTaskComplete(index)}
                    className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      task.completed
                        ? "bg-green-500 border-green-500"
                        : "border-gray-300 hover:border-purple-500"
                    }`}
                  >
                    {task.completed && (
                      <Check size={16} className="text-white" />
                    )}
                  </button>
                  <div className="flex-1">
                    <h3
                      className={`text-lg font-bold mb-1 ${
                        task.completed ? "line-through text-gray-500" : ""
                      }`}
                    >
                      {task.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                      <span className="badge badge-info">{task.subject}</span>
                      <span className="badge">{task.duration} min</span>
                      <span
                        className={`badge ${
                          task.priority === "high"
                            ? "badge-error"
                            : task.priority === "medium"
                            ? "badge-warning"
                            : "badge-success"
                        }`}
                      >
                        {task.priority}
                      </span>
                      {task.timeSlot?.start && (
                        <span className="badge">
                          {task.timeSlot.start} - {task.timeSlot.end}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={CalendarIcon}
          title="No tasks scheduled"
          description="Start planning your day by adding tasks"
          action={
            <Button
              variant="primary"
              icon={Plus}
              onClick={() => setShowModal(true)}
            >
              Add Your First Task
            </Button>
          }
        />
      )}

      {/* Add Task Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add New Task"
      >
        <div className="space-y-4">
          <Input
            label="Task Title"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            placeholder="e.g., Study Calculus"
          />
          <Input
            label="Subject"
            value={newTask.subject}
            onChange={(e) =>
              setNewTask({ ...newTask, subject: e.target.value })
            }
            placeholder="e.g., Mathematics"
          />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Duration (minutes)</label>
              <input
                type="number"
                className="input"
                value={newTask.duration}
                onChange={(e) =>
                  setNewTask({ ...newTask, duration: parseInt(e.target.value) })
                }
              />
            </div>
            <div>
              <label className="label">Priority</label>
              <select
                className="input"
                value={newTask.priority}
                onChange={(e) =>
                  setNewTask({ ...newTask, priority: e.target.value })
                }
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Start Time"
              type="time"
              value={newTask.timeSlot.start}
              onChange={(e) =>
                setNewTask({
                  ...newTask,
                  timeSlot: { ...newTask.timeSlot, start: e.target.value },
                })
              }
            />
            <Input
              label="End Time"
              type="time"
              value={newTask.timeSlot.end}
              onChange={(e) =>
                setNewTask({
                  ...newTask,
                  timeSlot: { ...newTask.timeSlot, end: e.target.value },
                })
              }
            />
          </div>
          <Button
            variant="primary"
            className="w-full"
            onClick={handleAddTask}
            disabled={!newTask.title || !newTask.subject}
          >
            Add Task
          </Button>
        </div>
      </Modal>
    </div>
  );
};
