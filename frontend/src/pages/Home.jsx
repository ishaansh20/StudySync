import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Brain,
  Calendar,
  TrendingUp,
  Zap,
  CheckCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/UI";

export const Home = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Insights",
      description:
        "Get personalized study recommendations based on your performance",
      color: "from-purple-500 to-purple-700",
    },
    {
      icon: Calendar,
      title: "Smart Planner",
      description:
        "AI generates optimized study schedules tailored to your goals",
      color: "from-pink-500 to-rose-600",
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description:
        "Visual charts and analytics to monitor your learning journey",
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: Zap,
      title: "Instant Flashcards",
      description: "Upload PDFs and generate flashcards automatically with AI",
      color: "from-orange-500 to-red-600",
    },
  ];

  const benefits = [
    "AI-powered weakness detection",
    "Personalized study plans",
    "Pomodoro timer for focus",
    "Mock tests with instant feedback",
    "Flashcard generation from PDFs",
    "Beautiful progress visualizations",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-soft mb-6"
            >
              <Sparkles className="text-purple-600" size={20} />
              <span className="text-sm font-medium text-gray-700">
                AI-Powered Study Companion
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-gradient">StudySync AI</span>
              <br />
              <span className="text-gray-800">
                Your Personal Study Companion
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Revolutionize your learning with AI-powered study plans, smart
              scheduling, and personalized insights that adapt to your needs.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/register">
                <Button variant="primary" size="lg" icon={ArrowRight}>
                  Get Started Free
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary" size="lg">
                  Sign In
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-10 w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-20 blur-2xl"
          />
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute bottom-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-20 blur-2xl"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-gray-600 text-lg">
              Everything you need to excel in your studies
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="card text-center"
              >
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center`}
                >
                  <feature.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              Why Choose StudySync AI?
            </h2>
            <p className="text-gray-600 text-lg">
              Unlock your full potential with cutting-edge technology
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-soft hover:shadow-lg transition-shadow"
              >
                <CheckCircle
                  className="text-green-500 flex-shrink-0"
                  size={24}
                />
                <span className="text-gray-700 font-medium">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto card bg-gradient-to-br from-purple-600 to-pink-600 text-white text-center"
        >
          <h2 className="text-4xl font-bold mb-4">
            Ready to Transform Your Studies?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of students who are already using AI to study
            smarter, not harder
          </p>
          <Link to="/register">
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-purple-700 hover:bg-gray-50"
            >
              Start Learning Today
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-white/50">
        <div className="max-w-6xl mx-auto text-center text-gray-600">
          <p>&copy; 2025 StudySync AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
