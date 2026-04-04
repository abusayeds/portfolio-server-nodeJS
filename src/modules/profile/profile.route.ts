import express from "express";
import { myProfileController } from "./profile.controller";
const router = express.Router();
router.post("/create", myProfileController.updateMyProfile);
router.get("/", myProfileController.myProfile);
export const myProfileRoutes = router;
