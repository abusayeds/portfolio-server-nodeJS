import express from "express";
import { UserRoutes } from "../modules/basic_modules/user/user.route";
import { managementRoutes } from "../modules/basic_modules/management/management.route";
import { myProfileRoutes } from "../modules/profile/profile.route";
import { projectRoutes } from "../modules/myProjects/myProjects.route";
const router = express.Router();
router.use("/api/v1/user", UserRoutes);
router.use("/api/v1/management", managementRoutes);
router.use("/api/v1/my-profile", myProfileRoutes);
router.use("/api/v1/my-projects", projectRoutes);

export default router;
