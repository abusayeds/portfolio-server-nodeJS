import express from "express";
import { projectController } from "./myProjects.controller";


const router = express.Router();
router.post(
    "/create-project",
    projectController.createProject
);
router.put(
    "/update-project/:id",
    projectController.updateProject
);
router.delete(
    "/delete-project/:id",
    projectController.deleteProject
);
router.get(
    "/all-project",

    projectController.AllProject
);
router.get(
    "/single-project/:id",
    projectController.singleProject
);

export const projectRoutes = router;
