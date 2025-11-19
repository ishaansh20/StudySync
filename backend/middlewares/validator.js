import { body, validationResult } from "express-validator";

/**
 * Validation middleware to check for errors
 */
export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }
  next();
};

/**
 * Registration validation rules
 */
export const registerValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ max: 50 })
    .withMessage("Name cannot exceed 50 characters"),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),
  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];

/**
 * Login validation rules
 */
export const loginValidation = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),
  body("password").trim().notEmpty().withMessage("Password is required"),
];

/**
 * Study plan validation rules
 */
export const studyPlanValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("syllabus").trim().notEmpty().withMessage("Syllabus is required"),
  body("examDate")
    .notEmpty()
    .withMessage("Exam date is required")
    .isISO8601()
    .withMessage("Invalid date format"),
  body("hoursPerDay")
    .isInt({ min: 1, max: 12 })
    .withMessage("Hours per day must be between 1 and 12"),
];
