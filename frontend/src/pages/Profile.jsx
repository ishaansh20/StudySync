import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Settings, Save } from "lucide-react";
import { Card, Button, Input } from "@/components/UI";
import { useAuth } from "@/hooks/useAuth";
import { authAPI } from "@/utils/api";
import toast from "react-hot-toast";

export const Profile = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    preferences: {
      studyMode: user?.preferences?.studyMode || "visual",
      dailyStudyHours: user?.preferences?.dailyStudyHours || 4,
      focusTime: user?.preferences?.focusTime || 25,
      breakTime: user?.preferences?.breakTime || 5,
    },
  });

  const handleSave = async () => {
    setLoading(true);
    try {
      const response = await authAPI.updateProfile(formData);
      updateUser(response.data.data.user);
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Profile Settings</h1>

      <Card>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-3xl font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-2xl font-bold">{user?.name}</h2>
            <p className="text-gray-600">{user?.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          <Input
            label="Full Name"
            icon={User}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <div>
            <label className="label">Learning Style</label>
            <select
              className="input"
              value={formData.preferences.studyMode}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  preferences: {
                    ...formData.preferences,
                    studyMode: e.target.value,
                  },
                })
              }
            >
              <option value="visual">Visual</option>
              <option value="auditory">Auditory</option>
              <option value="reading">Reading/Writing</option>
              <option value="kinesthetic">Kinesthetic</option>
            </select>
          </div>

          <div>
            <label className="label">Daily Study Hours</label>
            <input
              type="number"
              className="input"
              min="1"
              max="12"
              value={formData.preferences.dailyStudyHours}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  preferences: {
                    ...formData.preferences,
                    dailyStudyHours: parseInt(e.target.value),
                  },
                })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Focus Time (minutes)</label>
              <input
                type="number"
                className="input"
                min="15"
                max="60"
                value={formData.preferences.focusTime}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    preferences: {
                      ...formData.preferences,
                      focusTime: parseInt(e.target.value),
                    },
                  })
                }
              />
            </div>
            <div>
              <label className="label">Break Time (minutes)</label>
              <input
                type="number"
                className="input"
                min="5"
                max="30"
                value={formData.preferences.breakTime}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    preferences: {
                      ...formData.preferences,
                      breakTime: parseInt(e.target.value),
                    },
                  })
                }
              />
            </div>
          </div>

          <Button
            variant="primary"
            className="w-full"
            icon={Save}
            onClick={handleSave}
            loading={loading}
          >
            Save Changes
          </Button>
        </div>
      </Card>
    </div>
  );
};
