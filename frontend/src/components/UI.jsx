import { motion } from "framer-motion";
import { memo } from "react";
import { cn } from "@/lib/utils";

/**
 * Reusable Button Component - Optimized
 */
export const Button = memo(
  ({
    children,
    variant = "primary",
    size = "md",
    className,
    disabled = false,
    loading = false,
    icon: Icon,
    ...props
  }) => {
    const variants = {
      primary: "btn-primary",
      secondary: "btn-secondary",
      ghost: "btn-ghost",
      danger: "bg-red-600 text-white hover:bg-red-700",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2",
      lg: "px-6 py-3 text-lg",
    };

    return (
      <motion.button
        whileHover={{ scale: disabled || loading ? 1 : 1.01 }}
        whileTap={{ scale: disabled || loading ? 1 : 0.99 }}
        transition={{ duration: 0.1 }}
        className={cn(
          "btn",
          variants[variant],
          sizes[size],
          disabled && "opacity-50 cursor-not-allowed",
          className
        )}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Loading...
          </>
        ) : (
          <>
            {Icon && <Icon size={18} />}
            {children}
          </>
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

/**
 * Reusable Card Component - Optimized
 */
export const Card = memo(
  ({ children, className, gradient, hover = true, ...props }) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        whileHover={hover ? { y: -2, transition: { duration: 0.15 } } : {}}
        className={cn(
          "card",
          gradient && `bg-gradient-to-br ${gradient} text-white`,
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";

/**
 * Reusable Input Component
 */
export const Input = ({
  label,
  error,
  icon: Icon,
  className,
  containerClassName,
  ...props
}) => {
  return (
    <div className={cn("mb-4", containerClassName)}>
      {label && <label className="label">{label}</label>}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon size={20} />
          </div>
        )}
        <input
          className={cn(
            "input",
            Icon && "pl-10",
            error && "border-red-500 focus:border-red-500 focus:ring-red-200",
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

/**
 * Reusable Textarea Component
 */
export const Textarea = ({
  label,
  error,
  className,
  containerClassName,
  ...props
}) => {
  return (
    <div className={cn("mb-4", containerClassName)}>
      {label && <label className="label">{label}</label>}
      <textarea
        className={cn(
          "input min-h-[100px] resize-y",
          error && "border-red-500 focus:border-red-500 focus:ring-red-200",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

/**
 * Reusable Badge Component
 */
export const Badge = ({
  children,
  variant = "default",
  className,
  ...props
}) => {
  const variants = {
    default: "bg-gray-100 text-gray-800",
    success: "badge-success",
    warning: "badge-warning",
    error: "badge-error",
    info: "badge-info",
  };

  return (
    <span className={cn("badge", variants[variant], className)} {...props}>
      {children}
    </span>
  );
};

/**
 * Reusable Modal Component
 */
export const Modal = ({ isOpen, onClose, title, children, size = "md" }) => {
  if (!isOpen) return null;

  const sizes = {
    sm: "max-w-md",
    md: "max-w-2xl",
    lg: "max-w-4xl",
    xl: "max-w-6xl",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "bg-white rounded-2xl shadow-2xl w-full p-6",
          sizes[size]
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="flex items-center justify-between mb-4 pb-4 border-b">
            <h2 className="text-2xl font-bold">{title}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              ✕
            </button>
          </div>
        )}
        <div className="max-h-[70vh] overflow-y-auto custom-scrollbar">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
};

/**
 * Loading Spinner Component
 */
export const LoadingSpinner = ({ size = "md", className }) => {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div className={cn("flex items-center justify-center", className)}>
      <div
        className={cn(
          "border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin",
          sizes[size]
        )}
      />
    </div>
  );
};

/**
 * Empty State Component
 */
export const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-12 px-4 text-center"
    >
      {Icon && (
        <div className="mb-4 p-4 bg-purple-100 rounded-full">
          <Icon size={48} className="text-purple-600" />
        </div>
      )}
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      {description && (
        <p className="text-gray-600 mb-6 max-w-md">{description}</p>
      )}
      {action}
    </motion.div>
  );
};
