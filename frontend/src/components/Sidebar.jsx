import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { memo, useMemo } from "react";
import {
  LayoutDashboard,
  Calendar,
  TrendingUp,
  FileText,
  CreditCard,
  Timer,
  Upload,
  User,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useUIStore } from "@/store";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Daily Planner", href: "/planner", icon: Calendar },
  { name: "Progress", href: "/progress", icon: TrendingUp },
  { name: "Mock Tests", href: "/mock-tests", icon: FileText },
  { name: "Flashcards", href: "/flashcards", icon: CreditCard },
  { name: "Pomodoro Timer", href: "/pomodoro", icon: Timer },
  { name: "AI Flashcard Generator", href: "/ai-flashcards", icon: Upload },
];

const NavigationItem = memo(({ item, isActive }) => (
  <Link
    to={item.href}
    className={cn(
      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-150",
      isActive
        ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
        : "text-gray-700 hover:bg-gray-100"
    )}
  >
    <item.icon size={20} />
    <span className="font-medium">{item.name}</span>
  </Link>
));

NavigationItem.displayName = "NavigationItem";

export const Sidebar = () => {
  const location = useLocation();
  const { isSidebarOpen, toggleSidebar } = useUIStore();
  const { user, logout } = useAuth();

  const userInitial = useMemo(
    () => user?.name?.charAt(0).toUpperCase() || "U",
    [user?.name]
  );

  return (
    <>
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isSidebarOpen ? 0 : -300,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        style={{ willChange: "transform" }}
        className={cn(
          "fixed left-0 top-0 h-full w-72 bg-white shadow-xl z-50",
          "flex flex-col",
          "lg:translate-x-0"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">StudySync AI</h1>
              <p className="text-xs text-gray-500">Study Companion</p>
            </div>
          </div>
          <button
            onClick={toggleSidebar}
            className="lg:hidden text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto custom-scrollbar p-4">
          <div className="space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <NavigationItem
                  key={item.name}
                  item={item}
                  isActive={isActive}
                />
              );
            })}
          </div>
        </nav>

        {/* User section */}
        <div className="p-4 border-t">
          <Link
            to="/profile"
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-colors",
              location.pathname === "/profile"
                ? "bg-purple-100 text-purple-700"
                : "hover:bg-gray-100"
            )}
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
              {userInitial}
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">{user?.name}</p>
              <p className="text-xs text-gray-500">View Profile</p>
            </div>
            <User size={18} />
          </Link>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Mobile menu button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-40 lg:hidden bg-white rounded-xl p-3 shadow-lg"
      >
        <Menu size={24} />
      </button>
    </>
  );
};
