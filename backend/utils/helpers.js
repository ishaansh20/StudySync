import jwt from "jsonwebtoken";

/**
 * Generate JWT token
 * @param {string} id - User ID
 * @returns {string} - JWT token
 */
export const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });
};

/**
 * Format user response (remove password)
 * @param {Object} user - User object
 * @returns {Object} - Formatted user
 */
export const formatUserResponse = (user) => {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    preferences: user.preferences,
    currentGoals: user.currentGoals,
    createdAt: user.createdAt,
  };
};
