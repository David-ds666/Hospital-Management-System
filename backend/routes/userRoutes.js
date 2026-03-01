import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import {
  getUserProfile,
  updateUserProfile,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getDashboardStats
} from "../controllers/userController.js";

const router = express.Router();

// Admin Stats Route
router.get("/stats", protect, authorizeRoles("admin"), getDashboardStats);

// Public / Register & Login mapped in authRoutes.js

// Profile Routes (Any logged-in user)
router
  .route("/profile")
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

// Admin Only Routes
router
  .route("/")
  .get(protect, authorizeRoles("admin"), getUsers);

router
  .route("/:id")
  .get(protect, authorizeRoles("admin"), getUserById)
  .put(protect, authorizeRoles("admin"), updateUser)
  .delete(protect, authorizeRoles("admin"), deleteUser);

// Legacy role verification routes (Can keep them for testing)
router.get(
  "/admin",
  protect,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({ message: "Admin access granted ✅" });
  }
);

router.get(
  "/doctor",
  protect,
  authorizeRoles("doctor", "admin"),
  (req, res) => {
    res.json({ message: "Doctor access granted 🩺" });
  }
);

export default router;